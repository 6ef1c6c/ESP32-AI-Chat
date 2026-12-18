#include "system_monitor.h"
#include "esp_heap_caps.h"
#include "esp_littlefs.h"
#include "esp_timer.h"
#include "driver/temperature_sensor.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#if CONFIG_FREERTOS_GENERATE_RUN_TIME_STATS
#include "freertos/idf_additions.h"
#endif

static temperature_sensor_handle_t s_temp_sensor = nullptr;
static size_t s_flash_total = 0;
static size_t s_flash_used = 0;
static int64_t s_last_flash_us = 0;

#if CONFIG_FREERTOS_GENERATE_RUN_TIME_STATS
static uint32_t s_last_idle_ticks = 0;
static int64_t s_last_cpu_us = 0;
static float s_cpu_percent = 0.0f;
static bool s_cpu_seeded = false;

static float read_cpu_percent(int64_t now_us) {
    uint32_t idle_ticks = static_cast<uint32_t>(ulTaskGetIdleRunTimeCounterForCore(0));
    if (!s_cpu_seeded) {
        s_last_idle_ticks = idle_ticks;
        s_last_cpu_us = now_us;
        s_cpu_seeded = true;
        return 0.0f;
    }

    int64_t elapsed_us = now_us - s_last_cpu_us;
    if (elapsed_us <= 0) return s_cpu_percent;

    uint32_t idle_delta = idle_ticks - s_last_idle_ticks;
    s_last_idle_ticks = idle_ticks;
    s_last_cpu_us = now_us;

    float idle_percent = (static_cast<float>(idle_delta) * 100.0f) / static_cast<float>(elapsed_us);
    if (idle_percent < 0.0f) idle_percent = 0.0f;
    if (idle_percent > 100.0f) idle_percent = 100.0f;
    s_cpu_percent = 100.0f - idle_percent;
    return s_cpu_percent;
}
#else
static float read_cpu_percent(int64_t now_us) {
    (void)now_us;
    return 0.0f;
}
#endif

namespace monitor {

void init() {
    read_cpu_percent(esp_timer_get_time());

    temperature_sensor_config_t cfg = TEMPERATURE_SENSOR_CONFIG_DEFAULT(-10, 80);
    if (temperature_sensor_install(&cfg, &s_temp_sensor) != ESP_OK) {
        s_temp_sensor = nullptr;
        return;
    }
    if (temperature_sensor_enable(s_temp_sensor) != ESP_OK) {
        temperature_sensor_uninstall(s_temp_sensor);
        s_temp_sensor = nullptr;
    }
}

SystemStatus get_status() {
    SystemStatus status = {};
    int64_t now = esp_timer_get_time();

    status.cpu_percent = read_cpu_percent(now);

    status.mem_total = heap_caps_get_total_size(MALLOC_CAP_INTERNAL);
    status.mem_free = heap_caps_get_free_size(MALLOC_CAP_INTERNAL);
    if (status.mem_total > 0) {
        status.mem_percent = ((float)(status.mem_total - status.mem_free) * 100.0f) / (float)status.mem_total;
        if (status.mem_percent > 100.0f) status.mem_percent = 100.0f;
    }

    if (s_temp_sensor) {
        float temp = 0.0f;
        if (temperature_sensor_get_celsius(s_temp_sensor, &temp) == ESP_OK) {
            status.temp_celsius = temp;
        }
    }

    if (s_last_flash_us == 0 || (now - s_last_flash_us) >= 180000000LL) {
        if (esp_littlefs_info("littlefs", &s_flash_total, &s_flash_used) != ESP_OK) {
            s_flash_total = 0;
            s_flash_used = 0;
        }
        s_last_flash_us = now;
    }

    status.flash_total = s_flash_total;
    status.flash_used = s_flash_used;
    if (s_flash_total > 0) {
        status.flash_percent = ((float)s_flash_used * 100.0f) / (float)s_flash_total;
        if (status.flash_percent > 100.0f) status.flash_percent = 100.0f;
    }

    return status;
}

}
