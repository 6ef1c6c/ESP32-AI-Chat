(function () {
    'use strict';

    const translations = {
        zh: {
            'nav.chat': '聊天', 'nav.logs': '日志', 'nav.settings': '设置', 'nav.about': '关于',
            'chat.sidebar_title': '会话', 'chat.input_placeholder': '输入消息...',
            'chat.new_title': '聊天',
            'chat.rename_title': '重命名会话', 'chat.rename_placeholder': '输入新名称', 'logs.chat_renamed': '会话已重命名',
            'logs.boot': '系统启动完成', 'logs.ui_loaded': 'Web UI 已加载',
            'logs.send_msg': '消息已发送', 'logs.new_chat': '新会话已创建', 'logs.chat_deleted': '会话已删除',
            'logs.delete_confirm': '确定删除这个会话吗？',
            'logs.wifi_saved': 'WiFi 已保存', 'logs.wifi_deleted': 'WiFi 已删除',
            'logs.connecting_wifi': '正在连接 WiFi', 'logs.connect_started': '已开始连接', 'logs.connect_failed': '连接失败',
            'logs.ap_saved': 'AP 设置已保存', 'logs.ap_save_failed': '保存 AP 设置失败',
            'logs.lang_switched': '语言已切换', 'logs.ai_saved': 'AI 配置已保存', 'logs.ai_save_failed': '保存 AI 配置失败',
            'logs.log_level_saved': '日志等级已切换', 'logs.log_level_failed': '切换日志等级失败',
            'logs.rgb_saved': 'RGB 设置已保存', 'logs.rgb_save_failed': '保存 RGB 设置失败',
            'logs.load_chat_list_failed': '加载会话列表失败', 'logs.load_chat_failed': '加载聊天记录失败',
            'logs.load_wifi_failed': '加载 WiFi 列表失败', 'logs.save_wifi_failed': '保存 WiFi 失败',
            'logs.status_failed': '获取状态失败', 'logs.system_status_failed': '获取系统状态失败',
            'logs.load_ai_failed': '加载 AI 配置失败', 'logs.load_log_level_failed': '加载日志等级失败', 'logs.load_rgb_failed': '加载 RGB 设置失败',
            'settings.language.title': '语言 / Language',
            'settings.status.title': '系统状态', 'settings.status.cpu': 'CPU 占用', 'settings.status.mem': '内存占用', 'settings.status.flash': 'Flash 剩余', 'settings.status.temp': 'CPU 温度',
            'settings.rgb.title': 'RGB 灯', 'settings.rgb.red': '红', 'settings.rgb.green': '绿', 'settings.rgb.blue': '蓝', 'settings.rgb.gradient': '渐变', 'settings.rgb.off': '关闭', 'settings.rgb.pin': '数据引脚', 'settings.rgb.save_btn': '保存 RGB 设置',
            'settings.ai.title': 'AI 配置', 'settings.ai.api_url': 'API 地址', 'settings.ai.api_url_placeholder': 'https://api.example.com/v1/chat/completions',
            'settings.ai.api_key': 'API Key', 'settings.ai.api_key_placeholder': '输入 API Key',
            'settings.ai.model': '模型', 'settings.ai.model_placeholder': '输入模型名称',
            'settings.ai.name': '名称', 'settings.ai.name_placeholder': '例如 OpenAI',
            'settings.ai.personality': '人格设置', 'settings.ai.personality_placeholder': '输入系统提示词 / 人格设定',
            'settings.ai.save_btn': '添加模型', 'settings.ai.update_btn': '保存修改', 'settings.ai.cancel': '取消编辑',
            'settings.ai.use': '使用', 'settings.ai.edit': '编辑', 'settings.ai.add_title': '添加模型', 'settings.ai.edit_title': '编辑模型',
            'settings.ai.empty_profiles': '暂无模型配置', 'settings.ai.fill_all': '请填写名称、API 地址、API Key 和模型',
            'settings.ai.delete_confirm': '确定删除这个模型配置吗？',
            'chat.no_model': '没有可用的 AI 模型，请先在设置中添加模型。',
            'chat.empty_reply': 'AI 未返回内容。', 'chat.request_failed': 'AI 请求失败，请检查 API 配置。',
            'settings.system.title': '系统', 'settings.system.reboot': '重启设备', 'settings.system.factory_reset': '恢复出厂设置',
            'logs.reboot': '设备重启中...', 'logs.factory_reset': '恢复出厂设置中...', 'logs.reboot_confirm': '确定要重启设备吗？', 'logs.factory_reset_confirm': '确定要恢复出厂设置吗？所有数据将被清除。',
            'settings.log.title': '日志等级', 'settings.log.off': '关闭', 'settings.log.error': 'Error', 'settings.log.info': 'Info', 'settings.log.debug': 'Debug',
            'settings.wifi.title': 'WiFi 连接', 'settings.wifi.connection': 'WiFi 状态', 'settings.wifi.connected': '已连接', 'settings.wifi.disconnected': '未连接',
            'settings.wifi.baidu': '百度连通性', 'settings.wifi.google': 'Google 连通性',
            'settings.wifi.ssid': 'WiFi 名称', 'settings.wifi.ssid_placeholder': '输入 WiFi SSID',
            'settings.wifi.password': '密码', 'settings.wifi.password_placeholder': '输入密码',
            'settings.wifi.add_btn': '添加并保存', 'settings.wifi.saved_title': '已保存的网络', 'settings.wifi.empty_ssid': '请输入 WiFi 名称',
            'settings.wifi.scan_title': '附近网络', 'settings.wifi.scan_btn': '扫描', 'settings.wifi.scan_empty': '未发现网络', 'settings.wifi.scan_failed': '扫描失败',
            'settings.ap.title': 'AP 热点', 'settings.ap.ssid': '热点名称', 'settings.ap.password': '热点密码', 'settings.ap.save_btn': '保存并重启 AP',
            'settings.ap.empty_ssid': '请输入热点名称', 'settings.ap.short_password': '密码至少需要 8 位',
            'about.version': '固件版本 v0.1.0',
            'about.desc': '基于 ESP32-C6 的轻量级 AI API 调用固件。通过 AP 热点提供 Web 交互界面，支持多 WiFi 自动连接与网络共享。',
            'about.chip': '芯片', 'about.ui': 'UI 风格', 'about.flash': 'Flash',
            'wifi.connect': '连接', 'wifi.delete': '删除', 'wifi.delete_confirm': '确定删除 WiFi "{0}" 吗？'
        },
        en: {
            'nav.chat': 'Chat', 'nav.logs': 'Logs', 'nav.settings': 'Settings', 'nav.about': 'About',
            'chat.sidebar_title': 'Chats', 'chat.input_placeholder': 'Type a message...',
            'chat.new_title': 'Chat',
            'chat.rename_title': 'Rename chat', 'chat.rename_placeholder': 'Enter new name', 'logs.chat_renamed': 'Chat renamed',
            'logs.boot': 'System boot complete', 'logs.ui_loaded': 'Web UI loaded',
            'logs.send_msg': 'Message sent', 'logs.new_chat': 'New chat created', 'logs.chat_deleted': 'Chat deleted',
            'logs.delete_confirm': 'Delete this chat?',
            'logs.wifi_saved': 'WiFi saved', 'logs.wifi_deleted': 'WiFi deleted',
            'logs.connecting_wifi': 'Connecting to WiFi', 'logs.connect_started': 'Connection started', 'logs.connect_failed': 'Connection failed',
            'logs.ap_saved': 'AP settings saved', 'logs.ap_save_failed': 'Failed to save AP settings',
            'logs.lang_switched': 'Language switched', 'logs.ai_saved': 'AI config saved', 'logs.ai_save_failed': 'Failed to save AI config',
            'logs.log_level_saved': 'Log level switched', 'logs.log_level_failed': 'Failed to switch log level',
            'logs.rgb_saved': 'RGB settings saved', 'logs.rgb_save_failed': 'Failed to save RGB settings',
            'logs.load_chat_list_failed': 'Failed to load chat list', 'logs.load_chat_failed': 'Failed to load chat history',
            'logs.load_wifi_failed': 'Failed to load WiFi list', 'logs.save_wifi_failed': 'Failed to save WiFi',
            'logs.status_failed': 'Failed to get status', 'logs.system_status_failed': 'Failed to get system status',
            'logs.load_ai_failed': 'Failed to load AI config', 'logs.load_log_level_failed': 'Failed to load log level', 'logs.load_rgb_failed': 'Failed to load RGB settings',
            'settings.language.title': 'Language / 语言',
            'settings.status.title': 'System Status', 'settings.status.cpu': 'CPU Usage', 'settings.status.mem': 'Memory Usage', 'settings.status.flash': 'Flash Free', 'settings.status.temp': 'CPU Temp',
            'settings.rgb.title': 'RGB LED', 'settings.rgb.red': 'Red', 'settings.rgb.green': 'Green', 'settings.rgb.blue': 'Blue', 'settings.rgb.gradient': 'Gradient', 'settings.rgb.off': 'Off', 'settings.rgb.pin': 'Data Pin', 'settings.rgb.save_btn': 'Save RGB Settings',
            'settings.ai.title': 'AI Config', 'settings.ai.api_url': 'API URL', 'settings.ai.api_url_placeholder': 'https://api.example.com/v1/chat/completions',
            'settings.ai.api_key': 'API Key', 'settings.ai.api_key_placeholder': 'Enter API Key',
            'settings.ai.model': 'Model', 'settings.ai.model_placeholder': 'Enter model name',
            'settings.ai.name': 'Name', 'settings.ai.name_placeholder': 'e.g. OpenAI',
            'settings.ai.personality': 'Personality', 'settings.ai.personality_placeholder': 'Enter system prompt / personality',
            'settings.ai.save_btn': 'Add Model', 'settings.ai.update_btn': 'Save Changes', 'settings.ai.cancel': 'Cancel Edit',
            'settings.ai.use': 'Use', 'settings.ai.edit': 'Edit', 'settings.ai.add_title': 'Add Model', 'settings.ai.edit_title': 'Edit Model',
            'settings.ai.empty_profiles': 'No models configured', 'settings.ai.fill_all': 'Please fill name, API URL, API Key and model',
            'settings.ai.delete_confirm': 'Delete this model config?',
            'chat.no_model': 'No AI model available. Please add one in settings.',
            'chat.empty_reply': 'AI returned an empty response.', 'chat.request_failed': 'AI request failed. Check the API configuration.',
            'settings.system.title': 'System', 'settings.system.reboot': 'Reboot Device', 'settings.system.factory_reset': 'Factory Reset',
            'logs.reboot': 'Rebooting...', 'logs.factory_reset': 'Factory resetting...', 'logs.reboot_confirm': 'Reboot device?', 'logs.factory_reset_confirm': 'Factory reset? All data will be lost.',
            'settings.log.title': 'Log Level', 'settings.log.off': 'Off', 'settings.log.error': 'Error', 'settings.log.info': 'Info', 'settings.log.debug': 'Debug',
            'settings.wifi.title': 'WiFi Connection', 'settings.wifi.connection': 'WiFi Status', 'settings.wifi.connected': 'Connected', 'settings.wifi.disconnected': 'Disconnected',
            'settings.wifi.baidu': 'Baidu Connectivity', 'settings.wifi.google': 'Google Connectivity',
            'settings.wifi.ssid': 'WiFi Name', 'settings.wifi.ssid_placeholder': 'Enter WiFi SSID',
            'settings.wifi.password': 'Password', 'settings.wifi.password_placeholder': 'Enter password',
            'settings.wifi.add_btn': 'Add & Save', 'settings.wifi.saved_title': 'Saved Networks', 'settings.wifi.empty_ssid': 'Please enter WiFi name',
            'settings.wifi.scan_title': 'Nearby Networks', 'settings.wifi.scan_btn': 'Scan', 'settings.wifi.scan_empty': 'No networks found', 'settings.wifi.scan_failed': 'Scan failed',
            'settings.ap.title': 'AP Hotspot', 'settings.ap.ssid': 'Hotspot Name', 'settings.ap.password': 'Hotspot Password', 'settings.ap.save_btn': 'Save & Restart AP',
            'settings.ap.empty_ssid': 'Please enter hotspot name', 'settings.ap.short_password': 'Password must be at least 8 characters',
            'about.version': 'Firmware v0.1.0',
            'about.desc': 'A lightweight AI API calling firmware based on ESP32-C6. Provides a Web UI via AP hotspot, supporting multi-WiFi auto-connection and network sharing.',
            'about.chip': 'Chip', 'about.ui': 'UI Style', 'about.flash': 'Flash',
            'wifi.connect': 'Connect', 'wifi.delete': 'Delete', 'wifi.delete_confirm': 'Delete WiFi "{0}"?'
        }
    };

    let currentLang = 'zh';

    function t(key, ...args) {
        let text = translations[currentLang]?.[key] || translations.zh[key] || key;
        args.forEach((arg, i) => { text = text.replace(`{${i}}`, arg); });
        return text;
    }

    function applyLanguage() {
        document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
        document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.getAttribute('data-i18n')));
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.placeholder = t(el.getAttribute('data-i18n-placeholder')));
        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === currentLang));
        updateProfileFormLabels();
    }

    function refreshLocalizedLists() {
        updateChatTitle();
        renderChatList();
        renderAiProfiles();
        loadWifiList();
        updateWifiStatus();
    }

    async function setLanguage(lang) {
        if (lang !== 'zh' && lang !== 'en') return;
        currentLang = lang;
        applyLanguage();
        refreshLocalizedLists();
        try {
            await apiPost('/api/lang/set', { language: lang });
            addLog(t('logs.lang_switched') + ': ' + lang);
        } catch (e) {
            addLog('Failed to save language', 'error');
        }
    }

    async function apiGet(path) {
        const res = await fetch(path);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    }

    async function apiPost(path, body) {
        const res = await fetch(path, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    }

    async function saveConfig(path, body, successKey, errorKey, type = 'success') {
        try {
            const res = await apiPost(path, body);
            addLog(t(res.success ? successKey : errorKey), res.success ? type : 'error');
            return res.success;
        } catch (e) {
            addLog(t(errorKey) + (e.message ? `: ${e.message}` : ''), 'error');
            return false;
        }
    }

    async function loadConfig(path, setter, errorKey) {
        try {
            setter(await apiGet(path));
        } catch (e) {
            addLog(t(errorKey) + (e.message ? `: ${e.message}` : ''), 'error');
        }
    }

    const appRoot = document.getElementById('app');
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    function switchPage(pageId) {
        pages.forEach(page => page.classList.toggle('active', page.id === pageId));
        navItems.forEach(item => item.classList.toggle('active', item.dataset.page === pageId));
        if (appRoot) appRoot.classList.toggle('chat-active', pageId === 'page-chat');
    }

    navItems.forEach(item => item.addEventListener('click', () => switchPage(item.dataset.page)));

    function getTimeString() {
        return new Date().toLocaleTimeString(currentLang === 'zh' ? 'zh-CN' : 'en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    }

    function formatBytes(bytes) {
        if (typeof bytes !== 'number' || !isFinite(bytes)) return '-';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    }

    const logList = document.getElementById('log-list');

    function addLog(text, type = 'info') {
        const item = document.createElement('div');
        item.className = `log-item ${type}`;
        item.innerHTML = `<span class="log-time">${getTimeString()}</span><span class="log-text">${escapeHtml(text)}</span>`;
        logList.appendChild(item);
        while (logList.children.length > 200) logList.removeChild(logList.firstChild);
        logList.scrollTop = logList.scrollHeight;
    }

    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');
    const chatListEl = document.getElementById('chat-list');
    const btnNewChat = document.getElementById('btn-new-chat');
    const btnChatMenu = document.getElementById('btn-chat-menu');
    const chatDrawer = document.getElementById('chat-drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');
    const chatTitle = document.getElementById('chat-title');

    let chats = {};
    let currentChatId = null;

    function openDrawer() {
        chatDrawer.classList.add('open');
        drawerOverlay.classList.add('open');
    }

    function closeDrawer() {
        chatDrawer.classList.remove('open');
        drawerOverlay.classList.remove('open');
    }

    function updateChatTitle() {
        chatTitle.textContent = (currentChatId && chats[currentChatId]?.title) || t('chat.sidebar_title');
    }

    function renderChatList() {
        chatListEl.innerHTML = '';
        Object.keys(chats).forEach(id => {
            const item = document.createElement('div');
            item.className = `chat-item ${id === currentChatId ? 'active' : ''}`;
            item.innerHTML = `<span class="chat-name">${escapeHtml(chats[id].title || '')}</span><div class="chat-actions"><button class="btn-rename" title="${t('chat.rename_title')}">✎</button><button class="btn-delete" title="${t('wifi.delete')}">✕</button></div>`;
            item.querySelector('.chat-name').addEventListener('click', () => { loadChat(id); closeDrawer(); });
            item.querySelector('.btn-rename').addEventListener('click', (e) => { e.stopPropagation(); renameChat(id); });
            item.querySelector('.btn-delete').addEventListener('click', (e) => { e.stopPropagation(); deleteChat(id); });
            chatListEl.appendChild(item);
        });
    }

    function renderMessages() {
        chatMessages.innerHTML = '';
        if (!currentChatId || !chats[currentChatId] || !Array.isArray(chats[currentChatId].messages)) return;
        chats[currentChatId].messages.forEach(msg => addMessageToDOM(msg.text, msg.sender, msg.time, false));
    }

    function addMessageToDOM(text, sender, time, record = true) {
        const stamp = time || getTimeString();
        const msg = document.createElement('div');
        msg.className = `message ${sender}`;
        msg.innerHTML = `<div class="message-bubble">${escapeHtml(text)}</div><div class="message-time">${escapeHtml(stamp)}</div>`;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        if (record && currentChatId && chats[currentChatId]) {
            chats[currentChatId].messages.push({ text, sender, time: stamp });
        }
    }

    async function saveChat(id) {
        if (!id || !chats[id] || !Array.isArray(chats[id].messages)) return;
        try {
            await apiPost('/api/chat/save', { id, title: chats[id].title, messages: chats[id].messages });
        } catch (e) {
            addLog(t('logs.load_chat_failed'), 'error');
        }
    }

    async function saveCurrentChat() {
        if (currentChatId) await saveChat(currentChatId);
    }

    async function createChat() {
        const id = generateId();
        const title = `${t('chat.new_title')} ${Object.keys(chats).length + 1}`;
        chats[id] = { title, messages: [] };
        await loadChat(id);
        await saveCurrentChat();
        closeDrawer();
        addLog(t('logs.new_chat') + ': ' + title);
    }

    async function loadChat(id) {
        if (!chats[id]) {
            chats[id] = { title: `${t('chat.new_title')} ${id.slice(0, 4)}`, messages: [] };
        }
        currentChatId = id;
        try {
            const data = await apiGet(`/api/chat/get?id=${encodeURIComponent(id)}`);
            if (data && Array.isArray(data.messages)) {
                chats[id].title = data.title || chats[id].title;
                chats[id].messages = data.messages;
            } else if (Array.isArray(data) && data.length > 0) {
                chats[id].messages = data;
            } else {
                chats[id].messages = [];
            }
        } catch (e) {
            addLog(t('logs.load_chat_failed'), 'error');
        }
        if (currentChatId !== id) return;
        updateChatTitle();
        renderChatList();
        renderMessages();
    }

    async function deleteChat(id) {
        if (!confirm(t('logs.delete_confirm'))) return;
        try {
            const res = await apiPost('/api/chat/delete', { id });
            if (!res.success) return;
            delete chats[id];
            if (currentChatId === id) {
                const ids = Object.keys(chats);
                currentChatId = ids.length > 0 ? ids[0] : null;
                if (currentChatId) await loadChat(currentChatId);
                else {
                    updateChatTitle();
                    renderChatList();
                    renderMessages();
                }
            } else {
                renderChatList();
            }
            addLog(t('logs.chat_deleted'));
        } catch (e) {
            addLog(t('logs.load_chat_failed'), 'error');
        }
    }

    async function renameChat(id) {
        if (!chats[id]) return;
        const newName = prompt(t('chat.rename_placeholder'), chats[id].title || '');
        if (newName === null) return;
        const trimmed = newName.trim();
        if (!trimmed) return;
        chats[id].title = trimmed;
        if (currentChatId === id) {
            updateChatTitle();
            await saveCurrentChat();
        } else {
            try {
                const data = await apiGet(`/api/chat/get?id=${encodeURIComponent(id)}`);
                const messages = Array.isArray(data) ? data : (data.messages || []);
                await apiPost('/api/chat/save', { id, title: trimmed, messages });
            } catch (e) {
                addLog(t('logs.load_chat_failed'), 'error');
            }
        }
        renderChatList();
        addLog(t('logs.chat_renamed') + ': ' + trimmed);
    }

    async function loadChatList() {
        try {
            const list = await apiGet('/api/chat/list');
            chats = {};
            list.forEach(c => { chats[c.id] = { title: c.title || `${t('chat.new_title')} ${c.id.slice(0, 4)}`, messages: [] }; });
            if (!currentChatId || !chats[currentChatId]) {
                const ids = Object.keys(chats);
                currentChatId = ids.length > 0 ? ids[0] : null;
            }
            renderChatList();
            updateChatTitle();
            if (currentChatId) await loadChat(currentChatId);
        } catch (e) {
            addLog(t('logs.load_chat_list_failed'), 'error');
        }
    }

    function addStreamingMessageToDOM() {
        const msg = document.createElement('div');
        msg.className = 'message bot streaming';
        msg.innerHTML = `<div class="message-bubble"></div><div class="message-time">${getTimeString()}</div>`;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return msg.querySelector('.message-bubble');
    }

    function updateStreamingMessage(bubble, text) {
        bubble.textContent = text;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function buildMessagesForAPI(chatId) {
        const messages = [];
        const active = aiProfiles.find(p => p.id === aiActiveId);
        const personality = active ? active.personality : '';
        if (personality) messages.push({ role: 'system', content: personality });
        if (chats[chatId] && Array.isArray(chats[chatId].messages)) {
            chats[chatId].messages.forEach(m => {
                if (m.sender === 'user') messages.push({ role: 'user', content: m.text });
                else if (m.sender === 'bot') messages.push({ role: 'assistant', content: m.text });
            });
        }
        return messages;
    }

    async function sendChat() {
        if (chatSend.disabled) return;
        const text = chatInput.value.trim();
        if (!text) return;
        chatSend.disabled = true;
        if (!currentChatId) await createChat();
        if (!currentChatId) {
            chatSend.disabled = false;
            return;
        }
        const chatId = currentChatId;
        addMessageToDOM(text, 'user');
        chatInput.value = '';
        addLog(t('logs.send_msg'));

        if (aiProfiles.length === 0 || !aiActiveId) {
            addMessageToDOM(t('chat.no_model'), 'bot');
            await saveChat(chatId);
            chatSend.disabled = false;
            return;
        }

        const bubble = addStreamingMessageToDOM();
        await saveChat(chatId);

        try {
            const response = await fetch('/api/chat/stream', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: chatId, messages: buildMessagesForAPI(chatId) })
            });
            if (!response.ok) {
                const detail = (await response.text()).trim();
                throw new Error(detail || `HTTP ${response.status}`);
            }
            if (!response.body) throw new Error('Empty stream response');

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';
            let fullReply = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const events = buffer.split('\n\n');
                buffer = events.pop();
                for (const event of events) {
                    const lines = event.split('\n');
                    for (const line of lines) {
                        if (!line.startsWith('data: ')) continue;
                        const data = line.slice(6);
                        if (data === '[DONE]') continue;
                        try {
                            fullReply += JSON.parse(data).t || '';
                        } catch (e) {
                            fullReply += data;
                        }
                        updateStreamingMessage(bubble, fullReply);
                    }
                }
            }

            if (bubble.parentElement) bubble.parentElement.classList.remove('streaming');
            const reply = fullReply || t('chat.empty_reply');
            bubble.textContent = reply;
            if (chats[chatId]) {
                chats[chatId].messages.push({ text: reply, sender: 'bot', time: getTimeString() });
                await saveChat(chatId);
                if (currentChatId === chatId) renderMessages();
            }
        } catch (e) {
            const detail = e && e.message ? e.message : '';
            const errorText = detail ? `${t('chat.request_failed')}\n${detail}` : t('chat.request_failed');
            if (bubble.parentElement) bubble.parentElement.classList.remove('streaming');
            bubble.textContent = errorText;
            if (chats[chatId]) {
                chats[chatId].messages.push({ text: errorText, sender: 'bot', time: getTimeString() });
                await saveChat(chatId);
                if (currentChatId === chatId) renderMessages();
            }
            addLog('AI stream failed: ' + detail, 'error');
        } finally {
            chatSend.disabled = false;
        }
    }

    chatSend.addEventListener('click', sendChat);
    chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendChat(); });
    btnNewChat.addEventListener('click', createChat);
    if (btnChatMenu) btnChatMenu.addEventListener('click', openDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

    const wifiSsid = document.getElementById('wifi-ssid');
    const wifiPassword = document.getElementById('wifi-password');
    const btnAddWifi = document.getElementById('btn-add-wifi');
    const btnScanWifi = document.getElementById('btn-scan-wifi');
    const wifiListEl = document.getElementById('wifi-list');
    const wifiScanListEl = document.getElementById('wifi-scan-list');

    async function loadWifiList() {
        try {
            const list = await apiGet('/api/wifi/list');
            wifiListEl.innerHTML = '';
            list.forEach(w => {
                const item = document.createElement('div');
                item.className = 'wifi-item';
                item.innerHTML = `<span class="wifi-name" title="${t('wifi.connect')}">${escapeHtml(w.ssid)}</span><div class="wifi-actions"><button class="btn-connect" title="${t('wifi.connect')}">▶</button><button class="btn-delete" title="${t('wifi.delete')}">✕</button></div>`;
                item.querySelector('.wifi-name').addEventListener('click', () => connectWifi(w.ssid, w.password));
                item.querySelector('.btn-connect').addEventListener('click', () => connectWifi(w.ssid, w.password));
                item.querySelector('.btn-delete').addEventListener('click', () => removeWifi(w.ssid));
                wifiListEl.appendChild(item);
            });
        } catch (e) {
            addLog(t('logs.load_wifi_failed'), 'error');
        }
    }

    async function addWifi() {
        const ssid = wifiSsid.value.trim();
        if (!ssid) return alert(t('settings.wifi.empty_ssid'));
        if (await saveConfig('/api/wifi/add', { ssid, password: wifiPassword.value }, 'logs.wifi_saved', 'logs.save_wifi_failed')) {
            wifiSsid.value = '';
            wifiPassword.value = '';
            loadWifiList();
        }
    }

    async function removeWifi(ssid) {
        if (!confirm(t('wifi.delete_confirm', ssid))) return;
        if (await saveConfig('/api/wifi/delete', { ssid }, 'logs.wifi_deleted', 'logs.save_wifi_failed')) loadWifiList();
    }

    async function connectWifi(ssid, password, saveAfter = false) {
        addLog(`${t('logs.connecting_wifi')}: ${ssid}`);
        const ok = await saveConfig('/api/wifi/connect', { ssid, password }, 'logs.connect_started', 'logs.connect_failed');
        if (ok && saveAfter) {
            await saveConfig('/api/wifi/add', { ssid, password }, 'logs.wifi_saved', 'logs.save_wifi_failed');
            loadWifiList();
        }
    }

    async function scanWifi() {
        btnScanWifi.disabled = true;
        btnScanWifi.textContent = '...';
        try {
            const list = await apiGet('/api/wifi/scan');
            wifiScanListEl.innerHTML = '';
            if (!list.length) {
                wifiScanListEl.innerHTML = `<div class="wifi-empty">${t('settings.wifi.scan_empty')}</div>`;
                return;
            }
            list.forEach(ap => {
                const item = document.createElement('div');
                item.className = 'wifi-item';
                const rssiClass = ap.rssi >= -60 ? 'good' : (ap.rssi >= -75 ? 'ok' : 'weak');
                item.innerHTML = `<span class="wifi-name" title="${t('wifi.connect')}">${escapeHtml(ap.ssid)} <small>(${ap.auth})</small></span><div class="wifi-actions"><span class="wifi-rssi ${rssiClass}">${ap.rssi}dBm</span><button class="btn-connect" title="${t('wifi.connect')}">▶</button></div>`;
                item.querySelector('.wifi-name').addEventListener('click', () => promptConnectScanned(ap.ssid, ap.auth));
                item.querySelector('.btn-connect').addEventListener('click', () => promptConnectScanned(ap.ssid, ap.auth));
                wifiScanListEl.appendChild(item);
            });
        } catch (e) {
            addLog(t('settings.wifi.scan_failed'), 'error');
        } finally {
            btnScanWifi.disabled = false;
            btnScanWifi.textContent = t('settings.wifi.scan_btn');
        }
    }

    function promptConnectScanned(ssid, auth) {
        if (auth === 'OPEN') {
            connectWifi(ssid, '', true);
        } else {
            const password = prompt(`${t('settings.wifi.password')} (${ssid})`, '');
            if (password === null) return;
            connectWifi(ssid, password, true);
        }
    }

    btnAddWifi.addEventListener('click', addWifi);
    btnScanWifi.addEventListener('click', scanWifi);

    const aiName = document.getElementById('ai-name');
    const aiApiUrl = document.getElementById('ai-api-url');
    const aiApiKey = document.getElementById('ai-api-key');
    const aiModel = document.getElementById('ai-model');
    const aiPersonality = document.getElementById('ai-personality');
    const aiProfilesEl = document.getElementById('ai-profiles');
    const btnSaveAi = document.getElementById('btn-save-ai');
    const btnCancelAi = document.getElementById('btn-cancel-ai');
    const aiFormTitle = document.getElementById('ai-form-title');

    let aiProfiles = [];
    let aiActiveId = '';
    let editingProfileId = '';

    async function loadAiProfiles() {
        await loadConfig('/api/ai/profiles', data => {
            aiProfiles = Array.isArray(data.profiles) ? data.profiles : [];
            aiActiveId = data.active || (aiProfiles[0]?.id || '');
            if (!aiProfiles.some(p => p.id === aiActiveId)) aiActiveId = aiProfiles[0]?.id || '';
            renderAiProfiles();
        }, 'logs.load_ai_failed');
    }

    async function saveAiProfiles(profiles) {
        return await saveConfig('/api/ai/profiles', { profiles }, 'logs.ai_saved', 'logs.ai_save_failed');
    }

    async function setActiveProfile(id) {
        if (await saveConfig('/api/ai/active', { id }, 'logs.ai_saved', 'logs.ai_save_failed')) {
            aiActiveId = id;
            renderAiProfiles();
        }
    }

    function updateProfileFormLabels() {
        btnSaveAi.textContent = editingProfileId ? t('settings.ai.update_btn') : t('settings.ai.save_btn');
        aiFormTitle.textContent = editingProfileId ? t('settings.ai.edit_title') : t('settings.ai.add_title');
    }

    function resetProfileForm() {
        editingProfileId = '';
        aiName.value = '';
        aiApiUrl.value = '';
        aiApiKey.value = '';
        aiModel.value = '';
        aiPersonality.value = '';
        btnCancelAi.style.display = 'none';
        updateProfileFormLabels();
    }

    function editProfile(id) {
        const profile = aiProfiles.find(p => p.id === id);
        if (!profile) return;
        editingProfileId = id;
        aiName.value = profile.name;
        aiApiUrl.value = profile.api_url;
        aiApiKey.value = profile.api_key;
        aiModel.value = profile.model;
        aiPersonality.value = profile.personality;
        btnCancelAi.style.display = 'block';
        updateProfileFormLabels();
        aiName.focus();
    }

    function renderAiProfiles() {
        aiProfilesEl.innerHTML = '';
        if (!Array.isArray(aiProfiles)) aiProfiles = [];
        if (aiProfiles.length === 0) {
            aiProfilesEl.innerHTML = `<div class="wifi-empty">${t('settings.ai.empty_profiles')}</div>`;
            return;
        }
        aiProfiles.forEach(p => {
            const active = p.id === aiActiveId;
            const item = document.createElement('div');
            item.className = `ai-profile-item${active ? ' active' : ''}`;
            const useButton = active ? '' : `<button class="btn-active">${t('settings.ai.use')}</button>`;
            item.innerHTML = `<div class="ai-profile-info"><span class="ai-profile-name">${escapeHtml(p.name)} ${active ? '✓' : ''}</span><span class="ai-profile-meta">${escapeHtml(p.model)} @ ${escapeHtml(p.api_url)}</span></div><div class="ai-profile-actions">${useButton}<button class="btn-edit">${t('settings.ai.edit')}</button><button class="btn-delete">${t('wifi.delete')}</button></div>`;
            const useBtn = item.querySelector('.btn-active');
            if (useBtn) useBtn.addEventListener('click', () => setActiveProfile(p.id));
            item.querySelector('.btn-edit').addEventListener('click', () => editProfile(p.id));
            item.querySelector('.btn-delete').addEventListener('click', () => deleteProfile(p.id));
            aiProfilesEl.appendChild(item);
        });
    }

    async function deleteProfile(id) {
        if (!confirm(t('settings.ai.delete_confirm'))) return;
        try {
            const res = await apiPost('/api/ai/profiles/delete', { id });
            if (!res.success) return;
            aiProfiles = aiProfiles.filter(p => p.id !== id);
            if (editingProfileId === id) resetProfileForm();
            if (aiActiveId === id) aiActiveId = aiProfiles[0]?.id || '';
            renderAiProfiles();
        } catch (e) {
            addLog(t('logs.ai_save_failed'), 'error');
        }
    }

    async function saveProfile() {
        const name = aiName.value.trim();
        const url = aiApiUrl.value.trim();
        const key = aiApiKey.value.trim();
        const model = aiModel.value.trim();
        const personality = aiPersonality.value.trim();
        if (!name || !url || !key || !model) return alert(t('settings.ai.fill_all'));

        if (editingProfileId) {
            const idx = aiProfiles.findIndex(p => p.id === editingProfileId);
            if (idx < 0) {
                resetProfileForm();
                return;
            }
            const previous = aiProfiles[idx];
            aiProfiles[idx] = { ...previous, name, api_url: url, api_key: key, model, personality };
            if (await saveAiProfiles(aiProfiles)) {
                resetProfileForm();
                renderAiProfiles();
            } else {
                aiProfiles[idx] = previous;
            }
            return;
        }

        const newProfile = { id: generateId(), name, api_url: url, api_key: key, model, personality };
        aiProfiles.push(newProfile);
        if (await saveAiProfiles(aiProfiles)) {
            if (!aiActiveId) await setActiveProfile(newProfile.id);
            resetProfileForm();
            renderAiProfiles();
        } else {
            aiProfiles.pop();
        }
    }

    btnSaveAi.addEventListener('click', saveProfile);
    btnCancelAi.addEventListener('click', resetProfileForm);

    const rgbModeButtons = document.querySelectorAll('.rgb-btn');
    const rgbPinInput = document.getElementById('rgb-pin');
    const btnSaveRgb = document.getElementById('btn-save-rgb');
    let currentRgbMode = 0;

    function updateRgbButtons(mode) {
        currentRgbMode = mode;
        rgbModeButtons.forEach(btn => btn.classList.toggle('active', parseInt(btn.dataset.mode) === mode));
    }

    async function loadRgbConfig() {
        await loadConfig('/api/rgb', cfg => {
            updateRgbButtons(cfg.mode ?? 0);
            rgbPinInput.value = cfg.pin ?? 8;
        }, 'logs.load_rgb_failed');
    }

    async function saveRgbConfig() {
        const pin = parseInt(rgbPinInput.value);
        if (isNaN(pin) || pin < 0 || pin > 48) return alert('Pin must be 0-48');
        await saveConfig('/api/rgb', { mode: currentRgbMode, pin }, 'logs.rgb_saved', 'logs.rgb_save_failed');
    }

    rgbModeButtons.forEach(btn => btn.addEventListener('click', () => updateRgbButtons(parseInt(btn.dataset.mode))));
    btnSaveRgb.addEventListener('click', saveRgbConfig);

    const logLevelRadios = document.querySelectorAll('input[name="log_level"]');

    async function loadLogLevel() {
        await loadConfig('/api/log_level', data => {
            const level = data.level ?? 2;
            logLevelRadios.forEach(r => r.checked = parseInt(r.value) === level);
        }, 'logs.load_log_level_failed');
    }

    logLevelRadios.forEach(r => r.addEventListener('change', () => {
        if (r.checked) saveConfig('/api/log_level', { level: parseInt(r.value) }, 'logs.log_level_saved', 'logs.log_level_failed');
    }));

    const metricTempValue = document.getElementById('metric-temp-value');
    const metricTempBar = document.getElementById('metric-temp-bar');
    const metricCpuValue = document.getElementById('metric-cpu-value');
    const metricCpuBar = document.getElementById('metric-cpu-bar');
    const metricMemValue = document.getElementById('metric-mem-value');
    const metricMemBar = document.getElementById('metric-mem-bar');
    const metricFlashValue = document.getElementById('metric-flash-value');
    const metricFlashBar = document.getElementById('metric-flash-bar');

    function updateProgressBar(bar, percent) {
        if (!bar || typeof percent !== 'number') return;
        bar.style.width = Math.min(100, Math.max(0, percent)) + '%';
        bar.classList.remove('warning', 'danger');
        if (percent >= 90) bar.classList.add('danger');
        else if (percent >= 70) bar.classList.add('warning');
    }

    function updateTempBar(bar, celsius) {
        if (!bar || typeof celsius !== 'number') return;
        const pct = Math.min(100, Math.max(0, celsius));
        bar.style.width = pct + '%';
        bar.classList.remove('warning', 'danger');
        if (celsius >= 80) bar.classList.add('danger');
        else if (celsius >= 60) bar.classList.add('warning');
    }

    function updateFreeBar(bar, percent) {
        if (!bar || typeof percent !== 'number') return;
        bar.style.width = Math.min(100, Math.max(0, percent)) + '%';
        bar.classList.remove('warning', 'danger');
        if (percent <= 10) bar.classList.add('danger');
        else if (percent <= 30) bar.classList.add('warning');
    }

    function fmtPercent(v) {
        return typeof v === 'number' ? v.toFixed(1) + '%' : '-';
    }

    function fmtTemp(v) {
        return (typeof v === 'number' ? v.toFixed(1) : '-') + '°C';
    }

    async function loadSystemStatus() {
        try {
            const status = await apiGet('/api/system_status');

            metricTempValue.textContent = fmtTemp(status.temp);
            updateTempBar(metricTempBar, status.temp);

            metricCpuValue.textContent = fmtPercent(status.cpu);
            updateProgressBar(metricCpuBar, status.cpu);

            metricMemValue.textContent = fmtPercent(status.mem.percent) + ' (' + formatBytes(status.mem.free) + ' / ' + formatBytes(status.mem.total) + ')';
            updateProgressBar(metricMemBar, status.mem.percent);

            const flashFree = (status.flash.total && typeof status.flash.used === 'number') ? (status.flash.total - status.flash.used) : null;
            const flashFreePercent = (typeof flashFree === 'number' && status.flash.total) ? (flashFree * 100 / status.flash.total) : null;
            metricFlashValue.textContent = fmtPercent(flashFreePercent) + ' (' + formatBytes(flashFree) + ' / ' + formatBytes(status.flash.total) + ')';
            updateFreeBar(metricFlashBar, flashFreePercent);
        } catch (e) {
            addLog(t('logs.system_status_failed'), 'error');
        }
    }

    const apSsid = document.getElementById('ap-ssid');
    const apPassword = document.getElementById('ap-password');
    const btnSaveAp = document.getElementById('btn-save-ap');
    const btnToggleAp = document.getElementById('btn-toggle-ap');
    const btnReboot = document.getElementById('btn-reboot');
    const btnFactoryReset = document.getElementById('btn-factory-reset');
    const wifiConnectionState = document.getElementById('wifi-connection-state');
    const baiduPingState = document.getElementById('baidu-ping-state');
    const googlePingState = document.getElementById('google-ping-state');
    const statusDot = document.querySelector('.status-dot');

    let lastStatus = {};
    let apLoaded = false;

    function setPingState(el, value) {
        if (!el) return;
        el.classList.remove('connectivity-ok', 'connectivity-fail', 'connectivity-pending');
        if (value === 1) {
            el.textContent = '✓';
            el.classList.add('connectivity-ok');
        } else if (value === 0) {
            el.textContent = '✗';
            el.classList.add('connectivity-fail');
        } else {
            el.textContent = '…';
            el.classList.add('connectivity-pending');
        }
    }

    function updateWifiStatus() {
        const connected = !!lastStatus.sta_connected;
        if (wifiConnectionState) {
            wifiConnectionState.textContent = connected ? t('settings.wifi.connected') : t('settings.wifi.disconnected');
            wifiConnectionState.classList.remove('connectivity-ok', 'connectivity-fail');
            wifiConnectionState.classList.add(connected ? 'connectivity-ok' : 'connectivity-fail');
        }
        setPingState(baiduPingState, connected ? lastStatus.baidu_ping : 0);
        setPingState(googlePingState, connected ? lastStatus.google_ping : 0);
        if (statusDot) statusDot.classList.toggle('offline', !connected);
    }

    async function loadStatus() {
        try {
            lastStatus = await apiGet('/api/status');
            const lang = lastStatus.language;
            if ((lang === 'zh' || lang === 'en') && lang !== currentLang) {
                currentLang = lang;
                applyLanguage();
                refreshLocalizedLists();
            } else {
                updateWifiStatus();
            }
            if (!apLoaded) {
                apSsid.value = lastStatus.ap?.ssid || '';
                apPassword.value = lastStatus.ap?.password || '';
                apLoaded = true;
            }
        } catch (e) {
            addLog(t('logs.status_failed'), 'error');
        }
    }

    async function saveAp() {
        const ssid = apSsid.value.trim();
        const password = apPassword.value;
        if (!ssid) return alert(t('settings.ap.empty_ssid'));
        if (password && password.length < 8) return alert(t('settings.ap.short_password'));
        await saveConfig('/api/ap/set', { ssid, password }, 'logs.ap_saved', 'logs.ap_save_failed');
    }

    btnSaveAp.addEventListener('click', saveAp);

    if (btnReboot) {
        btnReboot.addEventListener('click', async () => {
            if (!confirm(t('logs.reboot_confirm'))) return;
            addLog(t('logs.reboot'));
            try { await apiPost('/api/reboot', {}); } catch (e) {}
        });
    }

    if (btnFactoryReset) {
        btnFactoryReset.addEventListener('click', async () => {
            if (!confirm(t('logs.factory_reset_confirm'))) return;
            addLog(t('logs.factory_reset'));
            try { await apiPost('/api/factory_reset', {}); } catch (e) {}
        });
    }

    if (btnToggleAp) {
        btnToggleAp.addEventListener('click', () => {
            const isHidden = apPassword.type === 'password';
            apPassword.type = isHidden ? 'text' : 'password';
            btnToggleAp.querySelector('.eye-open').style.display = isHidden ? 'inline' : 'none';
            btnToggleAp.querySelector('.eye-closed').style.display = isHidden ? 'none' : 'inline';
        });
    }

    document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));

    async function pollStatus() {
        await loadStatus();
        setTimeout(pollStatus, 5000);
    }

    async function pollSystemStatus() {
        await loadSystemStatus();
        setTimeout(pollSystemStatus, 3000);
    }

    async function init() {
        await loadStatus();
        addLog(t('logs.ui_loaded'));
        await Promise.all([
            loadSystemStatus(),
            loadAiProfiles(),
            loadLogLevel(),
            loadRgbConfig(),
            loadWifiList(),
            loadChatList()
        ]);
        setTimeout(pollStatus, 5000);
        setTimeout(pollSystemStatus, 3000);
    }

    init();

})();
