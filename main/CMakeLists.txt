idf_build_get_property(python PYTHON)
set(web_ui_dir "${CMAKE_CURRENT_SOURCE_DIR}/../web_ui")
set(web_ui_gz_dir "${CMAKE_CURRENT_BINARY_DIR}/web_ui_gz")
set(web_ui_sources
    "${web_ui_dir}/index.html"
    "${web_ui_dir}/style.css"
    "${web_ui_dir}/app.js"
)
set_property(DIRECTORY APPEND PROPERTY CMAKE_CONFIGURE_DEPENDS ${web_ui_sources})
execute_process(
    COMMAND "${python}" "${CMAKE_CURRENT_SOURCE_DIR}/../tools/compress_web_ui.py" "${web_ui_dir}" "${web_ui_gz_dir}"
    RESULT_VARIABLE web_ui_gz_result
)
if(NOT web_ui_gz_result EQUAL 0)
    message(FATAL_ERROR "Failed to compress web UI assets")
endif()

idf_component_register(
    SRCS
        "main.cpp"
        "wifi_manager.cpp"
        "web_server.cpp"
        "storage.cpp"
        "system_monitor.cpp"
        "rgb_led.cpp"
    INCLUDE_DIRS "."
    REQUIRES
        nvs_flash
        esp_wifi
        esp_http_server
        esp_http_client
        mbedtls
        esp_netif
        lwip
        littlefs
        led_strip
        esp_driver_tsens
    EMBED_FILES
        "../web_ui/index.html"
        "../web_ui/style.css"
        "../web_ui/app.js"
        "${web_ui_gz_dir}/index.html.gz"
        "${web_ui_gz_dir}/style.css.gz"
        "${web_ui_gz_dir}/app.js.gz"
)
