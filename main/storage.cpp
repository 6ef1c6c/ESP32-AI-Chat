#include "storage.h"
#include "esp_log.h"
#include "nvs_flash.h"
#include "nvs.h"
#include "esp_littlefs.h"
#include "cJSON.h"
#include <cstring>
#include <cctype>
#include <cstdio>
#include <dirent.h>
#include <algorithm>

static const char* TAG = "storage";
static const char* NVS_NS = "esp_c6_ai";
static const char* KEY_WIFI_CREDS = "wifi_creds";
static const char* KEY_AP_CONFIG = "ap_config";
static const char* KEY_LANGUAGE = "language";
static const char* KEY_AI_CONFIG = "ai_config";
static const char* KEY_AI_PROFILES = "ai_profiles";
static const char* KEY_AI_ACTIVE = "ai_active";
static const char* KEY_LOG_LEVEL = "log_level";
static const char* KEY_RGB_CONFIG = "rgb_config";

namespace storage {

bool init() {
    esp_err_t ret = nvs_flash_init();
    if (ret == ESP_ERR_NVS_NO_FREE_PAGES || ret == ESP_ERR_NVS_NEW_VERSION_FOUND) {
        ESP_ERROR_CHECK(nvs_flash_erase());
        ret = nvs_flash_init();
    }
    ESP_ERROR_CHECK(ret);

    esp_vfs_littlefs_conf_t conf = {};
    conf.base_path = "/littlefs";
    conf.partition_label = "littlefs";
    conf.format_if_mount_failed = true;

    ret = esp_vfs_littlefs_register(&conf);
    if (ret != ESP_OK) {
        ESP_LOGE(TAG, "LittleFS mount failed: %s", esp_err_to_name(ret));
        return false;
    }

    size_t total = 0, used = 0;
    if (esp_littlefs_info("littlefs", &total, &used) == ESP_OK) {
        ESP_LOGI(TAG, "LittleFS: total=%u, used=%u", (unsigned)total, (unsigned)used);
    }
    return true;
}

static nvs_handle_t open_nvs() {
    nvs_handle_t handle;
    if (nvs_open(NVS_NS, NVS_READWRITE, &handle) != ESP_OK) return 0;
    return handle;
}

static bool nvs_save_str(const char* key, const char* value) {
    nvs_handle_t h = open_nvs();
    if (!h) return false;
    esp_err_t ret = nvs_set_str(h, key, value);
    if (ret == ESP_OK) ret = nvs_commit(h);
    nvs_close(h);
    return ret == ESP_OK;
}

static std::string nvs_load_str(const char* key) {
    nvs_handle_t h = open_nvs();
    if (!h) return "";

    size_t len = 0;
    esp_err_t ret = nvs_get_str(h, key, nullptr, &len);
    if (ret != ESP_OK || len == 0) {
        nvs_close(h);
        return "";
    }

    std::string result(len, '\0');
    ret = nvs_get_str(h, key, &result[0], &len);
    nvs_close(h);
    if (ret != ESP_OK) return "";
    result.resize(strlen(result.c_str()));
    return result;
}

static bool save_json(const char* key, cJSON* obj) {
    char* str = cJSON_PrintUnformatted(obj);
    if (!str) return false;
    bool ok = nvs_save_str(key, str);
    free(str);
    return ok;
}

static cJSON* load_json(const char* key) {
    std::string data = nvs_load_str(key);
    if (data.empty()) return nullptr;
    return cJSON_Parse(data.c_str());
}

bool save_wifi_creds(const std::vector<WiFiCredential>& creds) {
    cJSON* arr = cJSON_CreateArray();
    for (const auto& c : creds) {
        cJSON* obj = cJSON_CreateObject();
        cJSON_AddStringToObject(obj, "ssid", c.ssid.c_str());
        cJSON_AddStringToObject(obj, "password", c.password.c_str());
        cJSON_AddItemToArray(arr, obj);
    }
    bool ok = save_json(KEY_WIFI_CREDS, arr);
    cJSON_Delete(arr);
    return ok;
}

std::vector<WiFiCredential> load_wifi_creds() {
    std::vector<WiFiCredential> result;
    cJSON* arr = load_json(KEY_WIFI_CREDS);
    if (!arr) return result;

    int n = cJSON_GetArraySize(arr);
    for (int i = 0; i < n; i++) {
        cJSON* obj = cJSON_GetArrayItem(arr, i);
        cJSON* ssid = cJSON_GetObjectItem(obj, "ssid");
        cJSON* pass = cJSON_GetObjectItem(obj, "password");
        if (cJSON_IsString(ssid) && cJSON_IsString(pass) && ssid->valuestring[0]) {
            result.push_back({ssid->valuestring, pass->valuestring});
        }
    }
    cJSON_Delete(arr);
    return result;
}

bool add_wifi_cred(const std::string& ssid, const std::string& password) {
    auto creds = load_wifi_creds();
    creds.erase(std::remove_if(creds.begin(), creds.end(),
        [&](const WiFiCredential& c){ return c.ssid == ssid; }), creds.end());
    creds.push_back({ssid, password});
    return save_wifi_creds(creds);
}

bool remove_wifi_cred(const std::string& ssid) {
    auto creds = load_wifi_creds();
    creds.erase(std::remove_if(creds.begin(), creds.end(),
        [&](const WiFiCredential& c){ return c.ssid == ssid; }), creds.end());
    return save_wifi_creds(creds);
}

bool save_ap_config(const APConfig& cfg) {
    cJSON* obj = cJSON_CreateObject();
    cJSON_AddStringToObject(obj, "ssid", cfg.ssid.c_str());
    cJSON_AddStringToObject(obj, "password", cfg.password.c_str());
    bool ok = save_json(KEY_AP_CONFIG, obj);
    cJSON_Delete(obj);
    return ok;
}

APConfig load_ap_config() {
    APConfig cfg;
    cJSON* obj = load_json(KEY_AP_CONFIG);
    if (obj) {
        cJSON* ssid = cJSON_GetObjectItem(obj, "ssid");
        cJSON* pass = cJSON_GetObjectItem(obj, "password");
        if (cJSON_IsString(ssid)) cfg.ssid = ssid->valuestring;
        if (cJSON_IsString(pass)) cfg.password = pass->valuestring;
        cJSON_Delete(obj);
    }
    return cfg;
}

bool save_language(const std::string& lang) {
    return nvs_save_str(KEY_LANGUAGE, lang.c_str());
}

std::string load_language() {
    std::string lang = nvs_load_str(KEY_LANGUAGE);
    return lang.empty() ? "zh" : lang;
}

AIConfig load_ai_config() {
    AIConfig cfg;
    cJSON* obj = load_json(KEY_AI_CONFIG);
    if (obj) {
        cJSON* url = cJSON_GetObjectItem(obj, "api_url");
        cJSON* key = cJSON_GetObjectItem(obj, "api_key");
        cJSON* model = cJSON_GetObjectItem(obj, "model");
        cJSON* per = cJSON_GetObjectItem(obj, "personality");
        if (cJSON_IsString(url)) cfg.api_url = url->valuestring;
        if (cJSON_IsString(key)) cfg.api_key = key->valuestring;
        if (cJSON_IsString(model)) cfg.model = model->valuestring;
        if (cJSON_IsString(per)) cfg.personality = per->valuestring;
        cJSON_Delete(obj);
    }
    return cfg;
}

bool save_ai_profiles(const std::vector<AIProfile>& profiles) {
    cJSON* arr = cJSON_CreateArray();
    for (const auto& p : profiles) {
        cJSON* obj = cJSON_CreateObject();
        cJSON_AddStringToObject(obj, "id", p.id.c_str());
        cJSON_AddStringToObject(obj, "name", p.name.c_str());
        cJSON_AddStringToObject(obj, "api_url", p.api_url.c_str());
        cJSON_AddStringToObject(obj, "api_key", p.api_key.c_str());
        cJSON_AddStringToObject(obj, "model", p.model.c_str());
        cJSON_AddStringToObject(obj, "personality", p.personality.c_str());
        cJSON_AddItemToArray(arr, obj);
    }
    bool ok = save_json(KEY_AI_PROFILES, arr);
    cJSON_Delete(arr);
    return ok;
}

std::vector<AIProfile> load_ai_profiles() {
    std::vector<AIProfile> result;
    cJSON* arr = load_json(KEY_AI_PROFILES);
    if (!arr) {
        auto old = load_ai_config();
        if (!old.api_url.empty() && !old.api_key.empty()) {
            AIProfile p;
            p.id = "default";
            p.name = "Default";
            p.api_url = old.api_url;
            p.api_key = old.api_key;
            p.model = old.model;
            p.personality = old.personality;
            result.push_back(p);
            save_ai_profiles(result);
            save_ai_active("default");
        }
        return result;
    }
    int n = cJSON_GetArraySize(arr);
    for (int i = 0; i < n; i++) {
        cJSON* obj = cJSON_GetArrayItem(arr, i);
        AIProfile p;
        cJSON* id = cJSON_GetObjectItem(obj, "id");
        cJSON* name = cJSON_GetObjectItem(obj, "name");
        cJSON* url = cJSON_GetObjectItem(obj, "api_url");
        cJSON* key = cJSON_GetObjectItem(obj, "api_key");
        cJSON* model = cJSON_GetObjectItem(obj, "model");
        cJSON* per = cJSON_GetObjectItem(obj, "personality");
        if (cJSON_IsString(id)) p.id = id->valuestring;
        if (cJSON_IsString(name)) p.name = name->valuestring;
        if (cJSON_IsString(url)) p.api_url = url->valuestring;
        if (cJSON_IsString(key)) p.api_key = key->valuestring;
        if (cJSON_IsString(model)) p.model = model->valuestring;
        if (cJSON_IsString(per)) p.personality = per->valuestring;
        result.push_back(p);
    }
    cJSON_Delete(arr);
    return result;
}

bool save_ai_active(const std::string& id) {
    return nvs_save_str(KEY_AI_ACTIVE, id.c_str());
}

std::string load_ai_active() {
    return nvs_load_str(KEY_AI_ACTIVE);
}

bool save_log_level(LogLevel level) {
    nvs_handle_t h = open_nvs();
    if (!h) return false;
    esp_err_t ret = nvs_set_i8(h, KEY_LOG_LEVEL, static_cast<int8_t>(level));
    if (ret == ESP_OK) ret = nvs_commit(h);
    nvs_close(h);
    return ret == ESP_OK;
}

LogLevel load_log_level() {
    nvs_handle_t h = open_nvs();
    if (!h) return LogLevel::INFO;

    int8_t value = 2;
    esp_err_t ret = nvs_get_i8(h, KEY_LOG_LEVEL, &value);
    nvs_close(h);

    if (ret != ESP_OK || value < 0 || value > 3) return LogLevel::INFO;
    return static_cast<LogLevel>(value);
}

bool save_rgb_config(const RGBConfig& cfg) {
    cJSON* obj = cJSON_CreateObject();
    cJSON_AddNumberToObject(obj, "mode", cfg.mode);
    cJSON_AddNumberToObject(obj, "pin", cfg.pin);
    bool ok = save_json(KEY_RGB_CONFIG, obj);
    cJSON_Delete(obj);
    return ok;
}

RGBConfig load_rgb_config() {
    RGBConfig cfg;
    cJSON* obj = load_json(KEY_RGB_CONFIG);
    if (obj) {
        cJSON* mode = cJSON_GetObjectItem(obj, "mode");
        cJSON* pin = cJSON_GetObjectItem(obj, "pin");
        if (mode && cJSON_IsNumber(mode)) cfg.mode = mode->valueint;
        if (pin && cJSON_IsNumber(pin)) cfg.pin = pin->valueint;
        cJSON_Delete(obj);
    }
    if (cfg.mode < 0 || cfg.mode > 4) cfg.mode = 0;
    if (cfg.pin < 0 || cfg.pin > 48) cfg.pin = 8;
    return cfg;
}

static bool valid_chat_id(const std::string& chat_id) {
    if (chat_id.empty() || chat_id.size() > 64) return false;
    for (char c : chat_id) {
        if (!std::isalnum((unsigned char)c) && c != '-' && c != '_') return false;
    }
    return true;
}

static std::string chat_path(const std::string& chat_id) {
    return "/littlefs/chat_" + chat_id + ".json";
}

bool chat_save(const std::string& chat_id, const std::string& json_data) {
    if (!valid_chat_id(chat_id)) return false;
    std::string path = chat_path(chat_id);
    std::string tmp = path + ".tmp";
    FILE* f = fopen(tmp.c_str(), "w");
    if (!f) return false;
    bool ok = fwrite(json_data.data(), 1, json_data.size(), f) == json_data.size();
    if (fclose(f) != 0) ok = false;
    if (!ok || rename(tmp.c_str(), path.c_str()) != 0) {
        remove(tmp.c_str());
        return false;
    }
    return true;
}

std::string chat_load(const std::string& chat_id) {
    if (!valid_chat_id(chat_id)) return "[]";
    FILE* f = fopen(chat_path(chat_id).c_str(), "r");
    if (!f) return "[]";

    fseek(f, 0, SEEK_END);
    long size = ftell(f);
    fseek(f, 0, SEEK_SET);
    if (size <= 0) {
        fclose(f);
        return "[]";
    }

    std::string data((size_t)size, '\0');
    size_t read = fread(data.data(), 1, data.size(), f);
    fclose(f);
    data.resize(read);
    return data.empty() ? "[]" : data;
}

std::vector<ChatInfo> chat_list() {
    std::vector<ChatInfo> result;
    DIR* dir = opendir("/littlefs");
    if (!dir) return result;

    struct dirent* entry;
    while ((entry = readdir(dir)) != nullptr) {
        std::string name = entry->d_name;
        if (name.rfind("chat_", 0) == 0 && name.size() > 10 && name.compare(name.size() - 5, 5, ".json") == 0) {
            std::string id = name.substr(5, name.size() - 10);
            std::string title = "Chat " + id;
            std::string data = chat_load(id);
            cJSON* root = cJSON_Parse(data.c_str());
            if (root) {
                cJSON* t = cJSON_GetObjectItem(root, "title");
                if (t && cJSON_IsString(t) && strlen(t->valuestring) > 0) {
                    title = t->valuestring;
                }
                cJSON_Delete(root);
            }
            result.push_back({id, title});
        }
    }
    closedir(dir);
    return result;
}

bool chat_delete(const std::string& chat_id) {
    if (!valid_chat_id(chat_id)) return false;
    std::string path = chat_path(chat_id);
    remove((path + ".tmp").c_str());
    return remove(path.c_str()) == 0;
}

bool factory_reset() {
    esp_err_t ret = nvs_flash_erase();
    if (ret != ESP_OK) {
        ESP_LOGE(TAG, "NVS erase failed: %s", esp_err_to_name(ret));
        return false;
    }

    esp_vfs_littlefs_unregister("littlefs");
    ret = esp_littlefs_format("littlefs");
    if (ret != ESP_OK) {
        ESP_LOGE(TAG, "LittleFS format failed: %s", esp_err_to_name(ret));
        esp_vfs_littlefs_conf_t conf = {};
        conf.base_path = "/littlefs";
        conf.partition_label = "littlefs";
        esp_vfs_littlefs_register(&conf);
        return false;
    }
    return true;
}

}
