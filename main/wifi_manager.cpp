#include "wifi_manager.h"
#include "storage.h"
#include "esp_log.h"
#include "esp_wifi.h"
#include "esp_event.h"
#include "esp_netif.h"
#include "esp_random.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "freertos/semphr.h"
#include "ping/ping_sock.h"
#include "lwip/inet.h"
#include "lwip/ip_addr.h"
#include "lwip/ip4_addr.h"
#include "lwip/ip6_addr.h"
#include "lwip/netdb.h"
#include "lwip/sockets.h"
#include "lwip/dns.h"
#include "lwip/lwip_napt.h"
#include <cstring>
#include <vector>
#include <string>
#include <algorithm>

static const char* TAG = "wifi_mgr";

static esp_netif_t* s_sta_netif = nullptr;
static esp_netif_t* s_ap_netif = nullptr;
static wifi::OnStatusChange s_status_cb = nullptr;
static volatile bool s_sta_connected = false;
static volatile TickType_t s_last_connect_attempt = 0;
static volatile int s_baidu_ping = -1;
static volatile int s_google_ping = -1;
static SemaphoreHandle_t s_scan_lock = nullptr;

struct ScanLock {
    bool locked;
    ScanLock() : locked(s_scan_lock && xSemaphoreTake(s_scan_lock, portMAX_DELAY) == pdTRUE) {}
    ~ScanLock() {
        if (locked) xSemaphoreGive(s_scan_lock);
    }
};

static void notify_status(const std::string& status) {
    ESP_LOGI(TAG, "%s", status.c_str());
    if (s_status_cb) s_status_cb(status);
}

static void event_handler(void* arg, esp_event_base_t event_base, int32_t event_id, void* event_data) {
    if (event_base == WIFI_EVENT && event_id == WIFI_EVENT_STA_START) {
        notify_status("STA started");
    } else if (event_base == WIFI_EVENT && event_id == WIFI_EVENT_STA_DISCONNECTED) {
        s_sta_connected = false;
        s_baidu_ping = -1;
        s_google_ping = -1;
        auto* event = (wifi_event_sta_disconnected_t*)event_data;
        notify_status("STA disconnected, reason=" + std::to_string(event ? event->reason : 0));
    } else if (event_base == WIFI_EVENT && event_id == WIFI_EVENT_AP_STACONNECTED) {
        notify_status("AP client connected: " + std::to_string(((wifi_event_ap_staconnected_t*)event_data)->aid));
    } else if (event_base == WIFI_EVENT && event_id == WIFI_EVENT_AP_STADISCONNECTED) {
        notify_status("AP client disconnected: " + std::to_string(((wifi_event_ap_stadisconnected_t*)event_data)->aid));
    } else if (event_base == IP_EVENT && event_id == IP_EVENT_STA_GOT_IP) {
        char ip_str[16];
        esp_ip4addr_ntoa(&((ip_event_got_ip_t*)event_data)->ip_info.ip, ip_str, sizeof(ip_str));
        s_sta_connected = true;
        notify_status("STA connected, IP: " + std::string(ip_str));
        wifi::apply_dns();
        wifi::enable_nat();
        wifi::run_connectivity_test();
    }
}

static void setup_random_mac_and_hostname() {
    uint8_t sta_mac[6];
    esp_fill_random(sta_mac, sizeof(sta_mac));
    sta_mac[0] = (sta_mac[0] & ~0x01) | 0x02; // locally administered, unicast
    ESP_ERROR_CHECK(esp_wifi_set_mac(WIFI_IF_STA, sta_mac));

    uint8_t ap_mac[6];
    esp_fill_random(ap_mac, sizeof(ap_mac));
    ap_mac[0] = (ap_mac[0] & ~0x01) | 0x02;
    if (memcmp(ap_mac, sta_mac, sizeof(ap_mac)) == 0) {
        ap_mac[5] ^= 0x01;
    }
    ESP_ERROR_CHECK(esp_wifi_set_mac(WIFI_IF_AP, ap_mac));
}

namespace wifi {

static void reconnect_task(void* arg);

bool init() {
    ESP_ERROR_CHECK(esp_netif_init());
    ESP_ERROR_CHECK(esp_event_loop_create_default());

    s_sta_netif = esp_netif_create_default_wifi_sta();
    s_ap_netif = esp_netif_create_default_wifi_ap();
    if (!s_sta_netif || !s_ap_netif) {
        notify_status("Network interface create failed");
        return false;
    }

    wifi_init_config_t cfg = WIFI_INIT_CONFIG_DEFAULT();
    ESP_ERROR_CHECK(esp_wifi_init(&cfg));
    ESP_ERROR_CHECK(esp_wifi_set_mode(WIFI_MODE_APSTA));
    setup_random_mac_and_hostname();
    ESP_ERROR_CHECK(esp_netif_set_hostname(s_sta_netif, "ESP32-AI-Chat"));
    ESP_ERROR_CHECK(esp_netif_set_hostname(s_ap_netif, "ESP32-AI-Chat"));

    ESP_ERROR_CHECK(esp_event_handler_register(WIFI_EVENT, ESP_EVENT_ANY_ID, &event_handler, nullptr));
    ESP_ERROR_CHECK(esp_event_handler_register(IP_EVENT, IP_EVENT_STA_GOT_IP, &event_handler, nullptr));
    ESP_ERROR_CHECK(esp_wifi_set_storage(WIFI_STORAGE_RAM));
    ESP_ERROR_CHECK(esp_wifi_start());

    s_scan_lock = xSemaphoreCreateMutex();
    if (!s_scan_lock) notify_status("Scan lock create failed");
    if (xTaskCreate(reconnect_task, "wifi_reconnect", 4096, nullptr, 5, nullptr) != pdPASS) {
        notify_status("Reconnect task create failed");
    }
    notify_status("WiFi initialized");
    return true;
}

void register_callbacks(OnStatusChange status_cb) {
    s_status_cb = status_cb;
}

bool start_ap(const storage::APConfig& cfg) {
    esp_netif_ip_info_t ip_info;
    IP4_ADDR(&ip_info.ip, 192, 168, 4, 1);
    IP4_ADDR(&ip_info.gw, 192, 168, 4, 1);
    IP4_ADDR(&ip_info.netmask, 255, 255, 255, 0);
    esp_netif_dhcps_stop(s_ap_netif);
    esp_netif_set_ip_info(s_ap_netif, &ip_info);

    esp_netif_dns_info_t ap_dns_main = { .ip = ESP_IP4ADDR_INIT(223, 5, 5, 5) };
    esp_netif_dns_info_t ap_dns_backup = { .ip = ESP_IP4ADDR_INIT(8, 8, 8, 8) };
    esp_netif_set_dns_info(s_ap_netif, ESP_NETIF_DNS_MAIN, &ap_dns_main);
    esp_netif_set_dns_info(s_ap_netif, ESP_NETIF_DNS_BACKUP, &ap_dns_backup);
    esp_netif_dhcps_start(s_ap_netif);

    wifi_config_t ap_config = {};
    std::string ssid = cfg.ssid.empty() ? "ESP32 AI Chat" : cfg.ssid;
    std::string pass = cfg.password.empty() ? "ESP123456" : cfg.password;
    strncpy((char*)ap_config.ap.ssid, ssid.c_str(), sizeof(ap_config.ap.ssid) - 1);
    strncpy((char*)ap_config.ap.password, pass.c_str(), sizeof(ap_config.ap.password) - 1);
    ap_config.ap.ssid_len = std::min(ssid.size(), sizeof(ap_config.ap.ssid) - 1);
    ap_config.ap.channel = 6;
    ap_config.ap.authmode = pass.length() < 8 ? WIFI_AUTH_OPEN : WIFI_AUTH_WPA2_PSK;
    ap_config.ap.max_connection = 4;

    esp_err_t err = esp_wifi_set_config(WIFI_IF_AP, &ap_config);
    if (err != ESP_OK) {
        notify_status("AP config failed: " + std::string(esp_err_to_name(err)));
        return false;
    }
    notify_status("AP started: " + ssid);
    return true;
}

static bool connect_sta_internal(const std::string& ssid, const std::string& password, bool announce) {
    if (ssid.empty()) return false;
    esp_wifi_disconnect();

    wifi_config_t sta_config = {};
    strncpy((char*)sta_config.sta.ssid, ssid.c_str(), sizeof(sta_config.sta.ssid) - 1);
    strncpy((char*)sta_config.sta.password, password.c_str(), sizeof(sta_config.sta.password) - 1);
    sta_config.sta.threshold.authmode = password.empty() ? WIFI_AUTH_OPEN : WIFI_AUTH_WPA2_PSK;

    esp_err_t err = esp_wifi_set_config(WIFI_IF_STA, &sta_config);
    if (err != ESP_OK) {
        notify_status("STA config failed: " + ssid + " (" + esp_err_to_name(err) + ")");
        return false;
    }
    err = esp_wifi_connect();
    if (err != ESP_OK) {
        notify_status("STA connect failed: " + ssid + " (" + esp_err_to_name(err) + ")");
        return false;
    }
    s_last_connect_attempt = xTaskGetTickCount();
    if (announce) notify_status("Connecting: " + ssid);
    return true;
}

bool connect_sta(const std::string& ssid, const std::string& password) {
    return connect_sta_internal(ssid, password, true);
}

static std::string auth_mode_to_str(wifi_auth_mode_t auth) {
    switch (auth) {
        case WIFI_AUTH_OPEN: return "OPEN";
        case WIFI_AUTH_WEP: return "WEP";
        case WIFI_AUTH_WPA_PSK: return "WPA";
        case WIFI_AUTH_WPA2_PSK: return "WPA2";
        case WIFI_AUTH_WPA_WPA2_PSK: return "WPA/WPA2";
        case WIFI_AUTH_ENTERPRISE: return "Enterprise";
        case WIFI_AUTH_WPA3_PSK: return "WPA3";
        case WIFI_AUTH_WPA2_WPA3_PSK: return "WPA2/WPA3";
        case WIFI_AUTH_WAPI_PSK: return "WAPI";
        case WIFI_AUTH_OWE: return "OWE";
        default: return "Unknown";
    }
}

static std::vector<wifi_ap_record_t> do_scan(bool announce = true) {
    ScanLock lock;
    wifi_scan_config_t scan_conf = {};
    scan_conf.scan_type = WIFI_SCAN_TYPE_ACTIVE;
    scan_conf.scan_time.active.min = 100;
    scan_conf.scan_time.active.max = 300;

    if (esp_wifi_scan_start(&scan_conf, true) != ESP_OK) {
        if (announce) notify_status("WiFi scan failed");
        return {};
    }

    uint16_t num = 0;
    esp_wifi_scan_get_ap_num(&num);
    if (num == 0) {
        esp_wifi_clear_ap_list();
        return {};
    }

    std::vector<wifi_ap_record_t> records(num);
    if (esp_wifi_scan_get_ap_records(&num, records.data()) != ESP_OK) {
        esp_wifi_clear_ap_list();
        return {};
    }
    return records;
}

std::vector<ScannedAP> scan_networks() {
    std::vector<ScannedAP> result;
    auto records = do_scan();

    for (const auto& r : records) {
        std::string ssid((const char*)r.ssid);
        if (ssid.empty()) continue;
        auto it = std::find_if(result.begin(), result.end(), [&](const ScannedAP& ap) { return ap.ssid == ssid; });
        if (it == result.end()) {
            result.push_back({ssid, r.rssi, auth_mode_to_str(r.authmode)});
        } else if (r.rssi > it->rssi) {
            it->rssi = r.rssi;
            it->auth = auth_mode_to_str(r.authmode);
        }
    }
    std::sort(result.begin(), result.end(), [](const ScannedAP& a, const ScannedAP& b) { return a.rssi > b.rssi; });
    notify_status("WiFi scan found " + std::to_string(result.size()) + " networks");
    return result;
}

static bool try_connect_saved(const std::vector<storage::WiFiCredential>& saved) {
    auto records = do_scan(false);
    if (records.empty()) return false;
    std::sort(records.begin(), records.end(), [](const wifi_ap_record_t& a, const wifi_ap_record_t& b) {
        return a.rssi > b.rssi;
    });

    // Do not override a connection attempt that is still in progress.
    if (s_last_connect_attempt != 0 &&
        (xTaskGetTickCount() - s_last_connect_attempt) < pdMS_TO_TICKS(15000)) {
        return false;
    }

    for (const auto& ap : records) {
        std::string found_ssid((char*)ap.ssid);
        for (const auto& cred : saved) {
            if (cred.ssid == found_ssid) {
                ESP_LOGI(TAG, "Trying saved WiFi: %s, RSSI: %d", found_ssid.c_str(), ap.rssi);
                return connect_sta_internal(cred.ssid, cred.password, false);
            }
        }
    }
    return false;
}

static void reconnect_task(void* arg) {
    bool searching = false;
    vTaskDelay(pdMS_TO_TICKS(3000));

    while (true) {
        if (s_sta_connected) {
            searching = false;
            vTaskDelay(pdMS_TO_TICKS(2000));
            continue;
        }

        if (!searching) {
            notify_status("Searching for saved WiFi...");
            searching = true;
        }

        auto saved = storage::load_wifi_creds();
        if (saved.empty()) {
            vTaskDelay(pdMS_TO_TICKS(5000));
            continue;
        }

        TickType_t since_attempt = xTaskGetTickCount() - s_last_connect_attempt;
        if (s_last_connect_attempt != 0 && since_attempt < pdMS_TO_TICKS(15000)) {
            vTaskDelay(pdMS_TO_TICKS(2000));
            continue;
        }

        if (try_connect_saved(saved)) {
            for (int i = 0; i < 10 && !s_sta_connected; ++i) {
                vTaskDelay(pdMS_TO_TICKS(1000));
            }
        }

        if (!s_sta_connected) {
            vTaskDelay(pdMS_TO_TICKS(5000));
        }
    }
}

bool is_sta_connected() {
    return s_sta_connected;
}

int get_baidu_ping() {
    return s_baidu_ping;
}

int get_google_ping() {
    return s_google_ping;
}

std::string get_sta_ip() {
    if (!s_sta_connected || !s_sta_netif) return "";
    esp_netif_ip_info_t info;
    if (esp_netif_get_ip_info(s_sta_netif, &info) != ESP_OK) return "";
    char ip_str[16];
    esp_ip4addr_ntoa(&info.ip, ip_str, sizeof(ip_str));
    return ip_str;
}

void apply_dns() {
    ip_addr_t dns = {};
    IP_ADDR4(&dns, 223, 5, 5, 5);
    dns_setserver(0, &dns);
    IP_ADDR4(&dns, 8, 8, 8, 8);
    dns_setserver(1, &dns);
    IP_ADDR6_HOST(&dns, 0x24003200, 0, 0, 1);
    dns_setserver(2, &dns);
    IP_ADDR6_HOST(&dns, 0x20014860, 0x48600000, 0, 0x00008888);
    dns_setserver(3, &dns);

    notify_status("DNS: 223.5.5.5, 8.8.8.8, 2400:3200::1, "
                  "2001:4860:4860::8888");
}

void enable_nat() {
    if (!s_sta_netif || !s_ap_netif) return;
    esp_netif_ip_info_t ap_ip;
    if (esp_netif_get_ip_info(s_ap_netif, &ap_ip) != ESP_OK) return;
    ip_napt_enable(ap_ip.ip.addr, 1);
    notify_status("AP clients share STA internet");
}

static void set_ping_status(bool is_baidu, int status) {
    if (is_baidu) s_baidu_ping = status;
    else s_google_ping = status;
}

struct PingCtx {
    bool is_baidu;
    esp_ping_handle_t handle;
    bool success;
};

static void ping_success(esp_ping_handle_t hdl, void* args) {
    PingCtx* ctx = (PingCtx*)args;
    ctx->success = true;
    set_ping_status(ctx->is_baidu, 1);

    uint32_t elapsed, seq;
    ip_addr_t target_addr;
    esp_ping_get_profile(hdl, ESP_PING_PROF_SEQNO, &seq, sizeof(seq));
    esp_ping_get_profile(hdl, ESP_PING_PROF_TIMEGAP, &elapsed, sizeof(elapsed));
    esp_ping_get_profile(hdl, ESP_PING_PROF_IPADDR, &target_addr, sizeof(target_addr));

    std::string result = std::string(ipaddr_ntoa(&target_addr)) + " seq=" + std::to_string(seq) + " time=" + std::to_string(elapsed) + "ms";
    notify_status(std::string(ctx->is_baidu ? "Baidu" : "Google") + ": " + result);
}

static void ping_timeout(esp_ping_handle_t hdl, void* args) {
    PingCtx* ctx = (PingCtx*)args;
    if (!ctx->success) set_ping_status(ctx->is_baidu, 0);
}

static void ping_end(esp_ping_handle_t hdl, void* args) {
    PingCtx* ctx = (PingCtx*)args;
    if (!ctx->success) set_ping_status(ctx->is_baidu, 0);
    esp_ping_delete_session(ctx->handle);
    delete ctx;
}

static bool resolve_host_prefer_ipv4(const char* host, ip_addr_t* target) {
    struct addrinfo hints = {};
    struct addrinfo* res = nullptr;
    hints.ai_family = AF_INET;
    hints.ai_socktype = SOCK_STREAM;

    if (getaddrinfo(host, nullptr, &hints, &res) == 0 && res) {
        struct sockaddr_in* sin = (struct sockaddr_in*)res->ai_addr;
        inet_addr_to_ip4addr(&target->u_addr.ip4, &sin->sin_addr);
        IP_SET_TYPE(target, IPADDR_TYPE_V4);
        freeaddrinfo(res);
        return true;
    }

    hints.ai_family = AF_INET6;
    if (getaddrinfo(host, nullptr, &hints, &res) == 0 && res) {
        struct sockaddr_in6* sin6 = (struct sockaddr_in6*)res->ai_addr;
        memcpy(target->u_addr.ip6.addr, &sin6->sin6_addr, sizeof(target->u_addr.ip6.addr));
        IP_SET_TYPE(target, IPADDR_TYPE_V6);
        ip6_addr_clear_zone(&target->u_addr.ip6);
        freeaddrinfo(res);
        return true;
    }
    return false;
}

static void run_ping(const char* host, bool is_baidu) {
    ip_addr_t target_addr;
    if (!resolve_host_prefer_ipv4(host, &target_addr)) {
        set_ping_status(is_baidu, 0);
        notify_status(std::string(host) + " resolve failed");
        return;
    }

    ESP_LOGI(TAG, "Pinging %s (%s)", host, ipaddr_ntoa(&target_addr));
    PingCtx* ctx = new PingCtx{is_baidu, nullptr, false};
    esp_ping_config_t config = ESP_PING_DEFAULT_CONFIG();
    config.target_addr = target_addr;
    config.count = 3;
    config.interval_ms = 1000;
    config.timeout_ms = 3000;

    esp_ping_callbacks_t cbs = {
        .cb_args = ctx,
        .on_ping_success = ping_success,
        .on_ping_timeout = ping_timeout,
        .on_ping_end = ping_end,
    };

    if (esp_ping_new_session(&config, &cbs, &ctx->handle) != ESP_OK) {
        set_ping_status(is_baidu, 0);
        delete ctx;
        notify_status(std::string(host) + " ping init failed");
        return;
    }
    if (esp_ping_start(ctx->handle) != ESP_OK) {
        set_ping_status(is_baidu, 0);
        esp_ping_delete_session(ctx->handle);
        delete ctx;
    }
}

void run_connectivity_test() {
    s_baidu_ping = -1;
    s_google_ping = -1;
    notify_status("Running connectivity test...");
    run_ping("www.baidu.com", true);
    run_ping("www.google.com", false);
}

}
