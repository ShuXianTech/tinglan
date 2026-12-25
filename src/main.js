const { app, BrowserWindow, Menu, dialog, session, shell, ipcMain, clipboard, screen, net: electronNet } = require('electron');
const path = require('path');
const fs = require('fs');
const net = require('net');
const os = require('os');
const { pathToFileURL } = require('url');

// 便携模式：所有可写数据都放在 exe 同级的 data / downloads 目录，
// 不写 %APPDATA%、%LOCALAPPDATA% 或系统缓存目录。
const portableRoot = path.dirname(app.getPath('exe'));

// 放在系统盘不再硬性拒绝：只有 C 盘的单分区电脑很常见，拦住等于软件直接不可用。
// 启动后弹一次风险确认（选择记在 settings.json 的 cDriveAck），选「仍然继续」就以包内 data 目录运行。
const systemDriveRoot = (function () {
    const drive = String(process.env.SystemDrive || 'C:').toUpperCase().replace(/[\\/]+$/, '');
    return drive + path.sep;
})();
const onSystemDrive = process.platform === 'win32' &&
    path.parse(portableRoot).root.toUpperCase() === systemDriveRoot.toUpperCase();

// 包目录不可写（解在 Program Files、只读盘、被安全软件拦截）时回落到用户目录，
// 同样不拒绝启动——单分区电脑没有第二个盘可挪。
let storageRoot = portableRoot;
let storageFallback = false;
(function chooseStorageRoot() {
    try {
        const probe = path.join(portableRoot, 'data');
        fs.mkdirSync(probe, { recursive: true });
        fs.accessSync(probe, fs.constants.W_OK);
        // Windows 的 ACL 判定有时和实际写入不一致，直接写一个探针文件更准。
        const probeFile = path.join(probe, '.write-probe');
        fs.writeFileSync(probeFile, '1', 'utf8');
        fs.unlinkSync(probeFile);
        return;
    } catch (e) {}
    try {
        const base = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
        const fallback = path.join(base, '听澜');
        const probe = path.join(fallback, 'data');
        fs.mkdirSync(probe, { recursive: true });
        fs.accessSync(probe, fs.constants.W_OK);
        const probeFile = path.join(probe, '.write-probe');
        fs.writeFileSync(probeFile, '1', 'utf8');
        fs.unlinkSync(probeFile);
        storageRoot = fallback;
        storageFallback = true;
    } catch (e) {}
})();

const dataDir = path.join(storageRoot, 'data');
const tempDir = path.join(dataDir, 'temp');
const cacheDir = path.join(dataDir, 'cache');
const crashDir = path.join(dataDir, 'crash');
// Upgrade from versions that loaded audio without CORS can leave a cached
// response that Web Audio treats as cross-origin-tainted. Clear it once.
const spatialCacheFlag = path.join(dataDir, '.spatial-cache-cleared-v126');
const settingsFile = path.join(dataDir, 'settings.json');

// 界面语言：渲染层切换语言时通过 IPC 写回 settings.json 的 lang 字段，
// 主进程的系统对话框（报错框、选文件夹窗口）跟着换语言；旧版设置文件没有 lang 时按系统语言判断。
let uiLang = 'zh';
function T(zh, en) { return uiLang === 'en' ? en : zh; }
function initLang() {
    const saved = String(readSettings().lang || '').toLowerCase();
    if (saved === 'en' || saved === 'zh') { uiLang = saved; return; }
    let locale = '';
    try { locale = String(app.getLocale() || '').toLowerCase(); } catch (e) {}
    uiLang = locale.indexOf('zh') === 0 ? 'zh' : 'en';
}
function saveLang(next) {
    uiLang = next === 'en' ? 'en' : 'zh';
    try {
        const previous = readSettings();
        previous.lang = uiLang;
        const tmp = settingsFile + '.tmp';
        fs.writeFileSync(tmp, JSON.stringify(previous, null, 2), 'utf8');
        try { fs.renameSync(tmp, settingsFile); }
        catch (e) { fs.copyFileSync(tmp, settingsFile); try { fs.unlinkSync(tmp); } catch (_) {} }
    } catch (e) { try { appendCrashLog('settings/lang', e); } catch (_) {} }
    return uiLang;
}
const defaultDownloadDir = path.join(storageRoot, 'downloads');
// 第三方接口从 data/sources.json 读，不再写死在包里。
// 文件缺失时生成一份空模板，对应功能自动降级为"未配置"。
const sourcesFile = path.join(dataDir, 'sources.json');
const SOURCES_TEMPLATE = {
    version: 2,
    note: '填你自己的音源接口。endpoints 留空则对应功能不可用；servers 是该接口协议要求的来源标识；labels 是界面上显示的名字。改完重启程序生效。',
    endpoints: {
        searchA: '',
        searchB: '',
        meting: '',
        metingAlt: '',
        extraA: '',
        extraB: '',
        outer: '',
        feeApi: ''
    },
    servers: { a: '', b: '', c: '' },
    labels: { all: '全网', a: '音源 A', b: '音源 B', c: '音源 C' }
};
function readSources() {
    try {
        if (!fs.existsSync(sourcesFile)) {
            try {
                fs.mkdirSync(dataDir, { recursive: true });
                fs.writeFileSync(sourcesFile, JSON.stringify(SOURCES_TEMPLATE, null, 2), 'utf8');
            } catch (e) {}
            return SOURCES_TEMPLATE;
        }
        const raw = JSON.parse(fs.readFileSync(sourcesFile, 'utf8'));
        const out = JSON.parse(JSON.stringify(SOURCES_TEMPLATE));
        if (raw && typeof raw === 'object') {
            if (raw.endpoints && typeof raw.endpoints === 'object') {
                Object.keys(out.endpoints).forEach(k => {
                    const v = raw.endpoints[k];
                    if (typeof v === 'string') out.endpoints[k] = v.trim();
                });
            }
            if (raw.labels && typeof raw.labels === 'object') {
                Object.keys(out.labels).forEach(k => {
                    const v = raw.labels[k];
                    if (typeof v === 'string' && v.trim()) out.labels[k] = v.trim().slice(0, 12);
                });
            }
            if (raw.servers && typeof raw.servers === 'object') {
                Object.keys(out.servers).forEach(k => {
                    const v = raw.servers[k];
                    if (typeof v === 'string') out.servers[k] = v.trim();
                });
            }
        }
        return out;
    } catch (e) {
        return SOURCES_TEMPLATE;
    }
}

// 渲染层在 preload 阶段同步取一次配置。必须在这里注册：
// 窗口 loadFile 发生得比后面那段 ipcMain.handle 更早，晚注册会取不到。
ipcMain.on('sources:get', event => { event.returnValue = readSources(); });

// 系统能力检测：不再按系统降级，Win7/8 与 Win10/11 使用同一套完整特效。
function detectSystemTier() {
    const forced = String(process.env.TL_FORCE_OS || '').toLowerCase();
    if (forced === 'win7') return { platform: 'win32', tier: 'win7', label: 'Windows 7', lite: false };
    if (forced === 'win10') return { platform: 'win32', tier: 'win10', label: 'Windows 10', lite: false };
    if (process.platform !== 'win32') return { platform: process.platform, tier: 'other', label: uiLang === 'en' ? 'Not Windows' : '非 Windows', lite: false };
    const rel = os.release() || '';
    const parts = rel.split('.');
    const major = parseInt(parts[0], 10);
    const minor = parseInt(parts[1], 10);
    if (major === 6 && minor === 1) return { platform: 'win32', tier: 'win7', label: 'Windows 7', lite: false };
    if (major === 6 && minor >= 2) return { platform: 'win32', tier: 'win8', label: 'Windows 8', lite: false };
    if (major >= 10) {
        const build = parseInt(parts[2], 10) || 0;
        return { platform: 'win32', tier: build >= 22000 ? 'win11' : 'win10', label: build >= 22000 ? 'Windows 11' : 'Windows 10', lite: false };
    }
    return { platform: 'win32', tier: 'legacy', label: 'Windows ' + rel, lite: false };
}
const systemInfo = detectSystemTier();

// 播放诊断日志：只写在程序目录 data/logs 下，超 2 MB 自动滚成 .1，避免撑爆便携文件夹。
const logDir = path.join(dataDir, 'logs');
const playLogFile = path.join(logDir, 'play-diagnose.log');
let downloadDir = defaultDownloadDir;

for (const dir of [dataDir, tempDir, cacheDir, crashDir, logDir, defaultDownloadDir]) {
    try { fs.mkdirSync(dir, { recursive: true }); } catch (e) {}
}

// 可写性已在上面的 chooseStorageRoot 阶段处理（包目录不可写时数据已转到 %LOCALAPPDATA%\听澜）。
// 这里只复核一次，失败也只记日志，不再拦启动。
try {
    fs.accessSync(dataDir, fs.constants.W_OK);
    fs.accessSync(downloadDir, fs.constants.W_OK);
} catch (e) {
    try { console.error('[听澜] 数据目录不可写：' + (e && e.message)); } catch (_) {}
}
if (storageFallback) {
    try { console.error('[听澜] 包目录不可写，数据目录回落到 ' + dataDir); } catch (_) {}
}

function appendCrashLog(label, detail) {
    try {
        const text = `[${new Date().toISOString()}] ${label}\n${String((detail && detail.stack) || detail || '')}\n\n`;
        const file = path.join(crashDir, 'main.log');
        try {
            if (fs.statSync(file).size > 1024 * 1024) fs.renameSync(file, file + '.1');
        } catch (e) {}
        fs.appendFileSync(file, text, 'utf8');
    } catch (e) {}
}

process.on('uncaughtException', (err) => appendCrashLog('uncaughtException', err));
process.on('unhandledRejection', (reason) => appendCrashLog('unhandledRejection', reason));

function readSettings() {
    try {
        if (fs.statSync(settingsFile).size > 16 * 1024) return {};
        const parsed = JSON.parse(fs.readFileSync(settingsFile, 'utf8'));
        return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) { return {}; }
}

// 外观偏好：预设 + 单项覆盖，全部由渲染层传上来，这里只做白名单清洗。
const APPEARANCE_PRESETS = ['frost', 'paper', 'sand', 'vinyl', 'midnight'];
const APPEARANCE_DEFAULT = { preset: 'frost', accent: '', zoom: 100, glass: 'on', ambient: 100, radius: 1, motion: 'on', lyricScale: 100, lyricTrans: 'on', lyricIdle: 'off', lyricOffset: 0, desktopLyric: 'off', pinTop: 'off' };

function clampNumber(value, min, max, fallback) {
    const n = Number(value);
    if (!isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
}

function sanitizeAccent(value) {
    const text = String(value == null ? '' : value).trim();
    return /^#[0-9a-fA-F]{6}$/.test(text) ? text.toLowerCase() : '';
}

function sanitizeAppearance(input) {
    const out = Object.assign({}, APPEARANCE_DEFAULT);
    if (!input || typeof input !== 'object' || Array.isArray(input)) return out;
    if (APPEARANCE_PRESETS.indexOf(input.preset) >= 0) out.preset = input.preset;
    out.accent = sanitizeAccent(input.accent);
    out.zoom = clampNumber(input.zoom, 85, 115, 100);
    out.glass = input.glass === 'off' ? 'off' : 'on';
    out.ambient = clampNumber(input.ambient, 0, 100, 100);
    out.radius = clampNumber(input.radius, 0.5, 1.4, 1);
    out.motion = input.motion === 'off' ? 'off' : 'on';
    out.lyricScale = clampNumber(input.lyricScale, 80, 140, 100);
    out.lyricTrans = input.lyricTrans === 'off' ? 'off' : 'on';
    out.lyricIdle = input.lyricIdle === 'on' ? 'on' : 'off';
    out.lyricOffset = Math.round(clampNumber(input.lyricOffset, -5, 5, 0) * 10) / 10;
    out.desktopLyric = input.desktopLyric === 'on' ? 'on' : 'off';
    out.pinTop = input.pinTop === 'on' ? 'on' : 'off';
    return out;
}

let appearance = sanitizeAppearance(readSettings().appearance);

// 深色预设（深夜黑胶 / 午夜蓝）用黑底白标，浅色预设用白底黑标，保证任务栏里始终能和系统底色分开。
const DARK_PRESETS = ['vinyl', 'midnight'];
function windowIconPath(preset) {
    // Windows 用多尺寸 ico（任务栏/Alt-Tab 各档都清晰）；其它平台优先 256 png。
    // 仓库只保留 ico 时，不能让非 Windows 分支拿到不存在的 png，按候选顺序回落到实际存在的文件。
    const base = DARK_PRESETS.indexOf(preset) >= 0 ? 'icon-dark' : 'icon-light';
    const order = process.platform === 'win32' ? ['.ico', '.png'] : ['.png', '.ico'];
    for (let i = 0; i < order.length; i++) {
        const candidate = path.join(__dirname, base + order[i]);
        try { if (fs.existsSync(candidate)) return candidate; } catch (e) {}
    }
    return path.join(__dirname, base + order[0]);
}
function applyWindowIcon(win) {
    if (!win || win.isDestroyed()) return;
    try {
        win.setIcon(windowIconPath(appearance.preset));
    } catch (e) {
        appendCrashLog('window/setIcon', e);
    }
}

function writeSettings(nextDownloadDir, nextAppearance, overrides) {
    const tmp = settingsFile + '.tmp';
    const previous = readSettings();
    const ack = (overrides && Object.prototype.hasOwnProperty.call(overrides, 'cDriveAck'))
        ? overrides.cDriveAck === true
        : previous.cDriveAck === true;
    const payload = JSON.stringify({
        version: 1,
        downloadDir: nextDownloadDir,
        appearance: sanitizeAppearance(nextAppearance || appearance),
        cDriveAck: ack
    }, null, 2);
    fs.writeFileSync(tmp, payload, 'utf8');
    try {
        fs.renameSync(tmp, settingsFile);
    } catch (e) {
        // Windows 上目标已存在时 rename 可能返回 EPERM，退化为覆盖写入。
        fs.copyFileSync(tmp, settingsFile);
        try { fs.unlinkSync(tmp); } catch (_) {}
    }
}


function isSystemDrivePath(value) {
    if (process.platform !== 'win32') return false;
    const root = path.parse(value).root.toUpperCase();
    const systemDrive = String(process.env.SystemDrive || 'C:').toUpperCase().replace(/[\\/]+$/, '');
    return root === systemDrive + '\\' || value.toUpperCase() === systemDrive || value.toUpperCase().startsWith(systemDrive + '\\');
}

// 自定义下载目录必须：存在、可写、不是系统盘、不是程序 data 目录。
// 用 realpath 解析软链接，防止表面选 D 盘、实际指向 C 盘。
function normalizeDownloadDir(value) {
    const raw = String(value == null ? '' : value).trim();
    if (!raw) return '';
    let resolved;
    try { resolved = fs.realpathSync(path.resolve(raw)); } catch (e) { return ''; }
    if (resolved.length > 240) return '';
    // 程序本身就在系统盘（单分区电脑）时，不能再要求下载目录避开系统盘。
    if (isSystemDrivePath(resolved) && !onSystemDrive) return '';
    const protectedData = path.resolve(dataDir);
    if (resolved === path.resolve(portableRoot) || resolved === protectedData || resolved.startsWith(protectedData + path.sep)) return '';
    try {
        if (!fs.statSync(resolved).isDirectory()) return '';
        fs.accessSync(resolved, fs.constants.W_OK);
    } catch (e) { return ''; }
    return resolved;
}

function settingsPayload() {
    return {
        downloadDir,
        defaultDownloadDir,
        isDefault: path.resolve(downloadDir) === path.resolve(defaultDownloadDir),
        appearance: Object.assign({}, appearance)
    };
}

function commitDownloadDir(next) {
    const valid = normalizeDownloadDir(next);
    if (!valid) return false;
    const previous = downloadDir;
    try {
        fs.mkdirSync(valid, { recursive: true });
        writeSettings(valid);
        downloadDir = valid;
        try { app.setPath('downloads', valid); } catch (e) {}
        return true;
    } catch (e) {
        downloadDir = previous;
        appendCrashLog('settings/downloadDir', e);
        return false;
    }
}

function loadSavedDownloadDir() {
    const saved = String(readSettings().downloadDir || '').trim();
    if (!saved) return;
    const valid = normalizeDownloadDir(saved);
    if (valid) {
        downloadDir = valid;
        try { app.setPath('downloads', valid); } catch (e) {}
        return;
    }
    // 旧目录已被删除/移到 C 盘时，悄悄回落到默认目录，并修正设置文件。
    try { writeSettings(defaultDownloadDir); } catch (e) {}
}

loadSavedDownloadDir();

// 先改 TEMP/TMP，尽量让 Chromium 子进程也不往系统临时目录写。
process.env.TEMP = tempDir;
process.env.TMP = tempDir;

app.setName('听澜');
app.commandLine.appendSwitch('user-data-dir', dataDir);
app.commandLine.appendSwitch('disk-cache-dir', cacheDir);
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

try { app.setPath('userData', dataDir); } catch (e) {}
try { app.setPath('temp', tempDir); } catch (e) {}
try { app.setPath('crashDumps', crashDir); } catch (e) {}
try { app.setPath('downloads', downloadDir); } catch (e) {}

function isPrivateIpv4(host) {
    const parts = String(host).split('.').map(Number);
    if (parts.length !== 4 || parts.some(n => !Number.isInteger(n) || n < 0 || n > 255)) return false;
    return parts[0] === 10 ||
        parts[0] === 127 ||
        parts[0] === 0 ||
        (parts[0] === 169 && parts[1] === 254) ||
        (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
        (parts[0] === 192 && parts[1] === 168) ||
        (parts[0] === 100 && parts[1] >= 64 && parts[1] <= 127) ||
        parts[0] >= 224;
}

function isPrivateHost(hostname) {
    const host = String(hostname || '').toLowerCase().replace(/^\[|\]$/g, '');
    if (!host) return true;
    if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) return true;
    if (host === '::' || host === '::1' || host === '0.0.0.0') return true;

    const ipVersion = net.isIP(host);
    if (ipVersion === 4) return isPrivateIpv4(host);
    if (ipVersion === 6) {
        if (/^f[cd][0-9a-f]{0,2}:/i.test(host)) return true;       // fc00::/7 unique local
        if (/^fe[89ab][0-9a-f]?:/i.test(host)) return true;        // fe80::/10 link local
        if (/^ff[0-9a-f]{0,2}:/i.test(host)) return true;          // multicast
        if (host.startsWith('::ffff:')) return true;
    }
    return false;
}

// 只允许 https，拒绝 file/data/javascript 以及内网/本机地址。
// 下载和 window.open 都只接受这种 URL，避免被第三方接口或 XSS 利用成本地文件读取/SSRF。
function safeRemoteUrl(value) {
    let u;
    try {
        u = new URL(String(value == null ? '' : value));
    } catch (e) { return null; }
    if (u.protocol !== 'https:') return null;
    if (!u.hostname || u.username || u.password) return null;
    if (u.href.length > 4096) return null;
    if (isPrivateHost(u.hostname)) return null;
    return u.href;
}

function sanitizeFilename(name) {
    let base = String(name == null ? '' : name)
        .normalize('NFKC')
        .replace(/[\u0000-\u001f\u007f<>:"/\\|?*]/g, '_')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/[. ]+$/g, '');
    if (!base) base = 'music.mp3';
    if (!path.extname(base)) base += '.mp3';
    if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i.test(base)) base = '_' + base;
    const ext = path.extname(base).slice(0, 10);
    const stem = base.slice(0, Math.max(1, base.length - ext.length)).slice(0, Math.max(1, 160 - ext.length));
    return (stem + ext) || 'music.mp3';
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
    app.quit();
} else {
    let mainWindow = null;
    const pendingDownloads = new Map();
    const activeDownloads = new Map();
    const failedDownloads = new Map();
    let downloadSeq = 0;
    let rendererReloadCount = 0;
    let rendererReloadWindowStart = 0;
    let lyricWindow = null;
    let lastLyricPayload = null;
    let lyricBounds = null;

    function isFromMainWindow(event) {
        return !!(mainWindow && !mainWindow.isDestroyed() && event && event.sender === mainWindow.webContents);
    }

    // 兜底：个别机器上 event.sender 与 mainWindow.webContents 比对会失配
    // （窗口重建、页面重载、渲染进程切换的瞬间），这里再按“是不是我方页面”
    // 放宽一次，避免设置面板直接掉进“读取失败”。
    function isFromAppPage(event) {
        try {
            if (!event || !event.sender || event.sender.isDestroyed()) return false;
            if (typeof event.sender.getType === 'function' && event.sender.getType() !== 'window') return false;
            const pageUrl = pathToFileURL(path.join(__dirname, 'index.html')).href;
            const url = String(event.sender.getURL() || '');
            return url === pageUrl || url === pageUrl + '#' || url.indexOf(pageUrl) === 0;
        } catch (e) { return false; }
    }

    function canReadSettings(event) {
        return isFromMainWindow(event) || isFromAppPage(event);
    }

    function describeSender(event) {
        try {
            const wc = event && event.sender;
            if (!wc) return 'no-sender';
            return 'id=' + wc.id + ' url=' + String(wc.getURL()).slice(0, 120) + ' mainId=' + (mainWindow && !mainWindow.isDestroyed() ? mainWindow.webContents.id : 'none');
        } catch (e) { return 'describe-failed'; }
    }

    function nextDownloadId() {
        downloadSeq += 1;
        return 'dl-' + Date.now().toString(36) + '-' + downloadSeq;
    }

    function normalizeDownloadId(value) {
        const id = String(value == null ? '' : value);
        return /^dl-[a-z0-9-]{4,80}$/.test(id) ? id : '';
    }

    function rememberDownload(url, filename, id) {
        pendingDownloads.set(url, { filename, id, ts: Date.now() });
        while (pendingDownloads.size > 30) {
            const oldest = pendingDownloads.keys().next().value;
            pendingDownloads.delete(oldest);
        }
    }

    function uniqueDownloadPath(root, filename) {
        const ext = path.extname(filename);
        const stem = filename.slice(0, filename.length - ext.length);
        let target = path.join(root, filename);
        for (let i = 1; i < 100 && fs.existsSync(target); i += 1) {
            target = path.join(root, `${stem} (${i})${ext}`);
        }
        return target;
    }

    function takeDownloadEntry(item) {
        const chain = (typeof item.getURLChain === 'function' && item.getURLChain().length)
            ? item.getURLChain()
            : [item.getURL()];
        for (const url of chain) {
            const entry = pendingDownloads.get(url);
            if (entry) {
                pendingDownloads.delete(url);
                return entry;
            }
        }
        return { filename: sanitizeFilename(item.getFilename()), id: nextDownloadId() };
    }

    function sendDownloadProgress(id, filename, item, force) {
        if (!mainWindow || mainWindow.isDestroyed()) return;
        const now = Date.now();
        if (!force && now - (sendDownloadProgress.lastAt || 0) < 220) return;
        sendDownloadProgress.lastAt = now;
        const total = Math.max(0, Number(item.getTotalBytes ? item.getTotalBytes() : 0) || 0);
        const received = Math.max(0, Number(item.getReceivedBytes ? item.getReceivedBytes() : 0) || 0);
        const speed = Number(item.getCurrentBytesPerSecond ? item.getCurrentBytesPerSecond() : 0) || 0;
        mainWindow.webContents.send('download:progress', {
            id,
            filename,
            receivedBytes: received,
            totalBytes: total,
            percent: total > 0 ? Math.min(100, Math.round((received / total) * 100)) : 0,
            bytesPerSecond: Math.max(0, speed)
        });
    }

    // 桌面歌词：独立的置顶小窗，由主窗口推送当前歌词行。
    // 不写 C 盘，也不参与主窗口的单实例逻辑；关掉小窗不会退出应用。
    function createLyricWindow() {
        if (lyricWindow && !lyricWindow.isDestroyed()) {
            if (!lyricWindow.isVisible()) lyricWindow.showInactive();
            return lyricWindow;
        }
        const workArea = screen.getPrimaryDisplay().workArea;
        const width = Math.min(920, Math.max(420, workArea.width - 80));
        const height = 132;
        let x = Math.round(workArea.x + (workArea.width - width) / 2);
        let y = Math.round(workArea.y + workArea.height - height - 28);
        if (lyricBounds && Number.isFinite(lyricBounds.x) && Number.isFinite(lyricBounds.y)) {
            x = Math.max(workArea.x - 40, Math.min(workArea.x + workArea.width - 80, Math.round(lyricBounds.x)));
            y = Math.max(workArea.y, Math.min(workArea.y + workArea.height - 60, Math.round(lyricBounds.y)));
        }
        lyricWindow = new BrowserWindow({
            width: width,
            height: height,
            x: x,
            y: y,
            show: false,
            frame: false,
            thickFrame: false,
            hasShadow: true,
            resizable: false,
            maximizable: false,
            minimizable: false,
            fullscreenable: false,
            skipTaskbar: true,
            alwaysOnTop: true,
            backgroundColor: '#171814',
            title: T('听澜 · 桌面歌词', 'TingLan · Desktop lyrics'),
            webPreferences: {
                contextIsolation: true,
                nodeIntegration: false,
                sandbox: true,
                webSecurity: true,
                allowRunningInsecureContent: false,
                webviewTag: false,
                preload: path.join(__dirname, 'preload.js'),
                backgroundThrottling: false,
                spellcheck: false
            }
        });
        lyricWindow.setAlwaysOnTop(true, 'floating');
        lyricWindow.loadFile(path.join(__dirname, 'desktop-lyric.html'), { query: { lang: uiLang } });
        lyricWindow.once('ready-to-show', () => {
            if (!lyricWindow || lyricWindow.isDestroyed()) return;
            lyricWindow.showInactive();
            if (lastLyricPayload) {
                lyricWindow.webContents.send('desktop-lyric:update', lastLyricPayload);
            }
        });
        lyricWindow.on('move', () => {
            if (!lyricWindow || lyricWindow.isDestroyed()) return;
            try { lyricBounds = lyricWindow.getBounds(); } catch (e) {}
        });
        lyricWindow.on('closed', () => {
            lyricWindow = null;
            if (mainWindow && !mainWindow.isDestroyed()) {
                mainWindow.webContents.send('desktop-lyric:closed');
            }
        });
        return lyricWindow;
    }

    function setLyricWindowEnabled(on) {
        if (on) {
            createLyricWindow();
            return { ok: true, visible: true };
        }
        if (lyricWindow && !lyricWindow.isDestroyed()) {
            lyricWindow.destroy();
        }
        lyricWindow = null;
        return { ok: true, visible: false };
    }

    function createWindow() {
        mainWindow = new BrowserWindow({
            width: 1280,
            height: 800,
            useContentSize: true,   // 宽高按"内容区"算，避免无边框窗口底部露出一条 backgroundColor 灰边
            minWidth: 1000,
            minHeight: 640,
            show: false,
            frame: false,
            thickFrame: true,
            hasShadow: true,
            backgroundColor: '#f4f4f1',
            title: T('听澜', 'TingLan'),
            icon: windowIconPath(appearance.preset),
            webPreferences: {
                contextIsolation: true,
                nodeIntegration: false,
                sandbox: true,
                webSecurity: true,
                allowRunningInsecureContent: false,
                webviewTag: false,
                preload: path.join(__dirname, 'preload.js'),
                backgroundThrottling: false,
                spellcheck: false
            }
        });

        const appIndexUrl = pathToFileURL(path.join(__dirname, 'index.html')).href;

        Menu.setApplicationMenu(null);
        mainWindow.loadFile(path.join(__dirname, 'index.html'));

        mainWindow.once('ready-to-show', () => {
            mainWindow.show();
        });

        mainWindow.on('closed', () => {
            mainWindow = null;
        });

        const notifyMaximized = () => {
            if (mainWindow && !mainWindow.isDestroyed()) {
                mainWindow.webContents.send('window:maximized', mainWindow.isMaximized());
            }
        };
        mainWindow.on('maximize', notifyMaximized);
        mainWindow.on('unmaximize', notifyMaximized);

        mainWindow.webContents.setWindowOpenHandler(({ url }) => {
            const safe = safeRemoteUrl(url);
            // 外部浏览器只打开 https，避免 http 页面被中间人篡改后冒充下载页。
            if (safe && safe.startsWith('https://')) shell.openExternal(safe);
            return { action: 'deny' };
        });

        // 只允许加载应用自己的 index.html；不把任意 file:// 或外部页面放进应用窗口。
        mainWindow.webContents.on('will-navigate', (event, url) => {
            if (url !== appIndexUrl && !url.startsWith(appIndexUrl + '#')) event.preventDefault();
        });
        mainWindow.webContents.on('will-redirect', (event, url) => {
            if (url !== appIndexUrl && !url.startsWith(appIndexUrl + '#')) event.preventDefault();
        });
        mainWindow.webContents.on('will-attach-webview', (event) => event.preventDefault());

        mainWindow.webContents.on('did-fail-load', (event, code, desc, validatedUrl, isMainFrame) => {
            if (isMainFrame === false || code === -3) return;
            appendCrashLog('did-fail-load', `${code} ${desc} ${validatedUrl || ''}`);
            dialog.showErrorBox(T('页面加载失败', 'Page failed to load'), T(`错误 ${code}: ${desc}\n\n请确认 index.html、app.js、api.js 与 main.js 在同一个目录。`,
                `Error ${code}: ${desc}\n\nMake sure index.html, app.js, api.js and main.js sit in the same folder.`));
        });

        // 渲染进程崩溃时最多自动恢复两次，避免无限重载循环。
        mainWindow.webContents.on('render-process-gone', (event, details) => {
            appendCrashLog('render-process-gone', JSON.stringify(details));
            if (!mainWindow || mainWindow.isDestroyed() || details.reason === 'clean-exit') return;
            const now = Date.now();
            if (now - rendererReloadWindowStart > 60 * 1000) {
                rendererReloadWindowStart = now;
                rendererReloadCount = 0;
            }
            if (rendererReloadCount >= 2) {
                dialog.showErrorBox(T('界面进程反复崩溃', 'The interface keeps crashing'),
                    T('程序已记录崩溃日志到 data\\crash\\main.log。请重启播放器；如果仍然崩溃，请把该日志发给开发者。',
                      'A crash log was written to data\\crash\\main.log. Please restart the player; if it keeps crashing, send that log to the developer.'));
                return;
            }
            rendererReloadCount += 1;
            setTimeout(() => {
                if (mainWindow && !mainWindow.isDestroyed()) mainWindow.reload();
            }, 400);
        });

        mainWindow.webContents.on('child-process-gone', (event, details) => {
            appendCrashLog('child-process-gone', JSON.stringify(details));
        });
    }

    app.on('second-instance', () => {
        if (mainWindow) {
            if (mainWindow.isMinimized()) mainWindow.restore();
            mainWindow.focus();
        }
    });

    async function clearLegacyAudioCacheOnce() {
        if (fs.existsSync(spatialCacheFlag)) return;
        try {
            await session.defaultSession.clearCache();
            fs.writeFileSync(spatialCacheFlag, new Date().toISOString(), 'utf8');
        } catch (e) {
            appendCrashLog('cache/spatial-clear', e);
        }
    }

    app.whenReady().then(async () => {
        initLang();
        // 系统盘启动：弹一次风险确认，不硬拦。选择记进 settings.json，之后不再打扰。
        if (onSystemDrive && readSettings().cDriveAck !== true) {
            let choice = 0;
            try {
                choice = dialog.showMessageBoxSync({
                    type: 'warning',
                    title: T('听澜正在系统盘运行', 'TingLan is running from the system drive'),
                    message: T('听澜现在放在系统盘（' + String(process.env.SystemDrive || 'C:').replace(/[\\/]+$/, '') + '）里。',
                        'TingLan now lives on the system drive (' + String(process.env.SystemDrive || 'C:').replace(/[\\/]+$/, '') + ').'),
                    detail: T('便携版推荐放在 D 盘或 E 盘；只有 C 盘的电脑也可以直接用，但要注意：\n\n'
                        + '· 收藏、设置、缓存、下载都会写在这个文件夹里，重装系统或格式化会一起删掉；\n'
                        + '· 系统盘空间紧张时，缓存和下载会占它的空间。\n\n'
                        + '想保住数据的话，偶尔把整个「听澜」文件夹拷到 U 盘或网盘备份一份即可。',
                        'The portable build prefers a D: or E: drive. A single-partition machine works too, just keep in mind:\n\n'
                        + '· Favorites, settings, cache and downloads are written into this folder, so reinstalling Windows or formatting wipes them;\n'
                        + '· When the system drive gets tight, cache and downloads eat into that space.\n\n'
                        + 'To keep your data, occasionally copy the whole TingLan folder to a USB stick or cloud drive.'),
                    buttons: [T('退出，我先挪一下', 'Quit, I will move it first'), T('仍然继续', 'Continue anyway')],
                    defaultId: 1,
                    cancelId: 0,
                    noLink: true
                });
            } catch (e) {
                appendCrashLog('storage/cDriveDialog', e);
                choice = 1;
            }
            if (choice !== 1) {
                app.quit();
                return;
            }
            try { writeSettings(downloadDir, appearance, { cDriveAck: true }); } catch (e) { appendCrashLog('storage/cDriveAck', e); }
        }

        app.setAppUserModelId('com.portable.musicplayer');
        // Must finish before the window can start playing audio, otherwise a
        // stale non-CORS cache entry can keep the 3D graph silent for one run.
        await clearLegacyAudioCacheOnce();

        // 播放器不需要摄像头、麦克风、定位、通知、剪贴板等系统权限。
        session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => callback(false));
        session.defaultSession.setPermissionCheckHandler(() => false);

        // 部分音频 CDN 不回 CORS 头，MediaElementSource 会被判定为跨域污染，
        // 结果是 3D 频谱画出来但没声音。这里由主进程统一补上响应头。
        // 域名不再写死：本程序只加载自己的页面，统一注入即可，也避免
        // 包里出现任何具体接口域名。
        session.defaultSession.webRequest.onHeadersReceived(
            { urls: ['*://*/*'] },
            (details, callback) => {
                const headers = details.responseHeaders || {};
                headers['Access-Control-Allow-Origin'] = ['*'];
                headers['Access-Control-Allow-Methods'] = ['GET, HEAD, OPTIONS'];
                headers['Access-Control-Allow-Headers'] = ['Range, Content-Type'];
                headers['Access-Control-Expose-Headers'] = ['Content-Length, Content-Range, Accept-Ranges'];
                callback({ responseHeaders: headers });
            }
        );

        ipcMain.on('window:minimize', (event) => {
            if (!isFromMainWindow(event)) return;
            if (mainWindow) mainWindow.minimize();
        });
        ipcMain.on('window:toggle-maximize', (event) => {
            if (!isFromMainWindow(event)) return;
            if (!mainWindow) return;
            if (mainWindow.isMaximized()) mainWindow.unmaximize();
            else mainWindow.maximize();
        });
        ipcMain.on('window:close', (event) => {
            if (!isFromMainWindow(event)) return;
            if (mainWindow) mainWindow.close();
        });
        ipcMain.on('window:is-maximized', (event) => {
            event.returnValue = !!(isFromMainWindow(event) && mainWindow && mainWindow.isMaximized());
        });

        ipcMain.handle('window:set-always-on-top', async (event, on) => {
            if (!isFromMainWindow(event) || !mainWindow) return { ok: false };
            mainWindow.setAlwaysOnTop(!!on);
            return { ok: true, on: mainWindow.isAlwaysOnTop() };
        });

        ipcMain.handle('desktop-lyric:set-enabled', async (event, on) => {
            if (!isFromMainWindow(event)) return { ok: false };
            return setLyricWindowEnabled(!!on);
        });

        ipcMain.on('desktop-lyric:update', (event, payload) => {
            if (!isFromMainWindow(event)) return;
            if (!payload || typeof payload !== 'object') return;
            const clean = {
                title: String(payload.title == null ? '' : payload.title).slice(0, 120),
                artist: String(payload.artist == null ? '' : payload.artist).slice(0, 120),
                text: String(payload.text == null ? '' : payload.text).slice(0, 300),
                trans: String(payload.trans == null ? '' : payload.trans).slice(0, 300),
                next: String(payload.next == null ? '' : payload.next).slice(0, 300),
                playing: !!payload.playing,
                hasSong: !!payload.hasSong,
                hasLyric: !!payload.hasLyric
            };
            lastLyricPayload = clean;
            if (lyricWindow && !lyricWindow.isDestroyed()) {
                lyricWindow.webContents.send('desktop-lyric:update', clean);
            }
        });

        ipcMain.on('desktop-lyric:close', (event) => {
            if (!lyricWindow || lyricWindow.isDestroyed()) return;
            if (!event.sender || event.sender !== lyricWindow.webContents) return;
            lyricWindow.close();
        });

        ipcMain.handle('system:info', async () => systemInfo);
    ipcMain.handle('settings:get', async (event) => {
            if (!canReadSettings(event)) {
                appendCrashLog('settings/get', 'sender rejected ' + describeSender(event));
                return null;
            }
            try {
                return settingsPayload();
            } catch (e) {
                appendCrashLog('settings/get', e);
                return {
                    downloadDir: defaultDownloadDir,
                    defaultDownloadDir: defaultDownloadDir,
                    isDefault: true,
                    degraded: true
                };
            }
        });

        ipcMain.handle('settings:choose-download-dir', async (event) => {
            if (!canReadSettings(event) || !mainWindow) return { error: '无权访问设置' };
            try {
                const result = await dialog.showOpenDialog(mainWindow, {
                    title: T('选择下载文件夹', 'Choose a download folder'),
                    defaultPath: downloadDir,
                    buttonLabel: T('选择这个文件夹', 'Use this folder'),
                    properties: ['openDirectory', 'createDirectory']
                });
                if (result.canceled || !result.filePaths || !result.filePaths.length) {
                    return { cancelled: true, settings: settingsPayload() };
                }
                if (!commitDownloadDir(result.filePaths[0])) {
                    return { error: '这个文件夹不能用作下载目录（不可写，或与程序数据目录重叠）', settings: settingsPayload() };
                }
                return { cancelled: false, settings: settingsPayload() };
            } catch (e) {
                appendCrashLog('settings/chooseDownloadDir', e);
                return { error: '打开文件夹选择器失败', settings: settingsPayload() };
            }
        });

        ipcMain.handle('settings:set-appearance', async (event, patch) => {
            if (!canReadSettings(event)) return { error: '无权访问设置' };
            try {
                appearance = sanitizeAppearance(patch);
                writeSettings(downloadDir, appearance);
                applyWindowIcon(mainWindow);
                return { ok: true, appearance: Object.assign({}, appearance) };
            } catch (e) {
                appendCrashLog('settings/setAppearance', e);
                return { error: '外观设置保存失败' };
            }
        });

        ipcMain.handle('settings:reset-download-dir', async (event) => {
            if (!canReadSettings(event)) return { error: '无权访问设置' };
            if (!commitDownloadDir(defaultDownloadDir)) {
                return { error: '无法恢复默认下载位置', settings: settingsPayload() };
            }
            return { cancelled: false, settings: settingsPayload() };
        });


        // 会员曲判断：搜索接口给的 fee 字段不可靠，这里由主进程
        // 直连一个详情接口（绕开渲染层跨域限制）批量补齐。
        ipcMain.handle('music:fee-flags', async (event, ids) => {
            const clean = Array.from(new Set((Array.isArray(ids) ? ids : [])
                .map(v => String(v == null ? '' : v).trim())
                .filter(v => /^\d{1,20}$/.test(v)))).slice(0, 50);
            if (!clean.length) return {};
            // 会员标记要单独请求一个详情接口，同样走 data/sources.json 配置；
            // 没配就直接返回空，列表照常显示，只是不带会员标记。
            const feeApi = readSources().endpoints.feeApi;
            if (!feeApi) return {};
            const feeUrl = feeApi.indexOf('{ids}') >= 0
                ? feeApi.replace('{ids}', clean.join(','))
                : feeApi + (feeApi.indexOf('?') >= 0 ? '&' : '?') + 'ids=' + clean.join(',');
            return await new Promise(resolve => {
                let done = false;
                const finish = value => { if (!done) { done = true; resolve(value); } };
                let req;
                try {
                    req = electronNet.request({ method: 'GET', url: feeUrl });
                } catch (e) { finish({}); return; }
                const timer = setTimeout(() => { try { req.abort(); } catch (e) {} finish({}); }, 6000);
                req.on('response', response => {
                    const chunks = [];
                    let size = 0;
                    response.on('data', chunk => {
                        size += chunk.length;
                        if (size > 2 * 1024 * 1024) { try { req.abort(); } catch (e) {} finish({}); return; }
                        chunks.push(chunk);
                    });
                    response.on('end', () => {
                        clearTimeout(timer);
                        try {
                            const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
                            const out = {};
                            (data && data.songs || []).forEach(item => {
                                if (!item || item.id == null) return;
                                const fee = Number(item.fee);
                                out[String(item.id)] = fee === 1 || fee === 4 ? fee : 0;
                            });
                            finish(out);
                        } catch (e) { finish({}); }
                    });
                    response.on('error', () => { clearTimeout(timer); finish({}); });
                });
                req.on('error', () => { clearTimeout(timer); finish({}); });
                req.end();
            });
        });

        // 播放诊断日志：只落盘到 data/logs/play-diagnose.log，方便用户把实机
        // 的失败原因整段复制/回传。不记录完整带签名的地址，只留域名和路径头。
        ipcMain.handle('diag:play-log', async (event, payload) => {
            try {
                const p = payload && typeof payload === 'object' ? payload : {};
                const clip = (v, n) => String(v == null ? '' : v).slice(0, n);
                const record = {
                    time: new Date().toLocaleString('zh-CN', { hour12: false }),
                    result: clip(p.result, 12),
                    song: clip(p.song, 80),
                    songId: clip(p.songId, 30),
                    quality: clip(p.quality, 20),
                    source: clip(p.source, 40),
                    elapsedMs: Math.max(0, Number(p.elapsedMs) || 0),
                    reasons: Array.isArray(p.reasons) ? p.reasons.slice(0, 8).map(v => clip(v, 160)) : [],
                    hosts: Array.isArray(p.hosts) ? p.hosts.slice(0, 8).map(v => clip(v, 120)) : []
                };
                fs.mkdirSync(logDir, { recursive: true });
                try {
                    if (fs.statSync(playLogFile).size > 2 * 1024 * 1024) {
                        fs.renameSync(playLogFile, playLogFile + '.1');
                    }
                } catch (e) {}
                fs.appendFileSync(playLogFile, JSON.stringify(record) + '\n', 'utf8');
                return { ok: true, path: playLogFile };
            } catch (e) {
                return { ok: false, error: String((e && e.message) || e) };
            }
        });

        ipcMain.handle('diag:copy-text', async (event, text) => {
            try {
                clipboard.writeText(String(text == null ? '' : text).slice(0, 8000));
                return { ok: true };
            } catch (e) {
                return { ok: false, error: String((e && e.message) || e) };
            }
        });

        ipcMain.handle('diag:log-info', async (event) => {
            if (!canReadSettings(event)) return { error: '无权访问日志' };
            try {
                let size = 0;
                try { size = fs.statSync(playLogFile).size; } catch (_) {}
                return { ok: true, path: playLogFile, size, dir: logDir };
            } catch (e) {
                return { error: '读取日志信息失败' };
            }
        });

        ipcMain.handle('diag:open-folder', async (event) => {
            if (!canReadSettings(event)) return { error: '无权访问日志' };
            try {
                fs.mkdirSync(logDir, { recursive: true });
                const message = await shell.openPath(logDir);
                return message ? { error: message } : { ok: true };
            } catch (e) {
                appendCrashLog('diag/openFolder', e);
                return { error: '打开日志文件夹失败' };
            }
        });

        // 首启引导用：把 data/sources.json 所在位置直接摊开给用户看
        ipcMain.handle('sources:open-folder', async () => {
            try {
                readSources();
                fs.mkdirSync(dataDir, { recursive: true });
                const message = await shell.openPath(dataDir);
                return message ? { error: message } : { ok: true };
            } catch (e) {
                appendCrashLog('sources/openFolder', e);
                return { error: '打开配置文件夹失败' };
            }
        });

        ipcMain.handle('diag:clear-log', async (event) => {
            if (!canReadSettings(event)) return { error: '无权访问日志' };
            try {
                for (const f of [playLogFile, playLogFile + '.1']) {
                    try { fs.unlinkSync(f); } catch (_) {}
                }
                return { ok: true };
            } catch (e) {
                appendCrashLog('diag/clearLog', e);
                return { error: '清空日志失败，可能被其他程序占用' };
            }
        });

        // 数据备份：只写便携目录 downloads，不碰系统盘；导入走系统选文件对话框。
        function backupStamp() {
            const d = new Date();
            const p = n => String(n).padStart(2, '0');
            return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
        }

        ipcMain.handle('backup:export', async (event, payload) => {
            if (!canReadSettings(event)) return { error: '无权导出备份' };
            if (!payload || typeof payload !== 'object') return { error: '备份内容无效' };
            let text;
            try { text = JSON.stringify(payload, null, 2); } catch (e) { return { error: '备份内容无法序列化' }; }
            if (!text || text.length > 8 * 1024 * 1024) return { error: '备份内容过大（上限 8 MB）' };
            try {
                fs.mkdirSync(downloadDir, { recursive: true });
                const name = `听澜备份-${backupStamp()}.json`;
                const file = path.join(downloadDir, name);
                if (fs.existsSync(file)) return { error: '同名备份已存在，请稍后再试' };
                fs.writeFileSync(file, text, 'utf8');
                return { ok: true, path: file, name };
            } catch (e) {
                appendCrashLog('backup/export', e);
                return { error: '写入备份失败，请检查 downloads 目录权限' };
            }
        });

        ipcMain.handle('backup:import', async (event) => {
            if (!canReadSettings(event)) return { error: '无权导入备份' };
            try {
                const result = await dialog.showOpenDialog(mainWindow, {
                    title: T('选择听澜备份文件', 'Choose a TingLan backup'),
                    defaultPath: downloadDir,
                    filters: [{ name: T('听澜备份', 'TingLan backup'), extensions: ['json'] }],
                    properties: ['openFile']
                });
                if (result.canceled || !result.filePaths.length) return { canceled: true };
                const file = result.filePaths[0];
                const size = fs.statSync(file).size;
                if (size > 8 * 1024 * 1024) return { error: '备份文件超过 8 MB，可能不是听澜备份' };
                const text = fs.readFileSync(file, 'utf8');
                const parsed = JSON.parse(text);
                if (!parsed || typeof parsed !== 'object') return { error: '备份文件格式不对' };
                return { ok: true, name: path.basename(file), data: parsed };
            } catch (e) {
                appendCrashLog('backup/import', e);
                return { error: '读取备份失败，请确认文件是听澜导出的 JSON' };
            }
        });

        ipcMain.handle('download:open-folder', async (event) => {
            if (!canReadSettings(event)) return { error: '无权访问下载目录' };
            try {
                if (!fs.existsSync(downloadDir) || !fs.statSync(downloadDir).isDirectory()) {
                    return { error: '下载目录不存在，请重新选择' };
                }
                fs.mkdirSync(downloadDir, { recursive: true });
                const message = await shell.openPath(downloadDir);
                return message ? { error: message } : { ok: true };
            } catch (e) {
                appendCrashLog('download/openFolder', e);
                return { error: '打开下载目录失败' };
            }
        });

        ipcMain.handle('download-file', async (event, payload) => {
            if (!isFromMainWindow(event)) return { ok: false, error: '无权访问下载' };
            if (!payload || typeof payload !== 'object') return { ok: false, error: '下载参数无效' };

            const url = safeRemoteUrl(payload.url);
            if (!url || !mainWindow) return { ok: false, error: '只允许 HTTPS 公网音频地址' };
            const filename = sanitizeFilename(payload.filename);
            const id = nextDownloadId();

            rememberDownload(url, filename, id);
            try {
                mainWindow.webContents.downloadURL(url);
                return { ok: true, id, filename };
            } catch (e) {
                pendingDownloads.delete(url);
                appendCrashLog('downloadURL', e);
                return { ok: false, error: '下载请求启动失败' };
            }
        });

        ipcMain.handle('download:save-buffer', async (event, payload) => {
            if (!isFromMainWindow(event)) return { ok: false, error: '无权访问下载' };
            if (!payload || typeof payload !== 'object') return { ok: false, error: '保存参数无效' };
            const filename = sanitizeFilename(payload.filename);
            if (!/\.wav$/i.test(filename)) return { ok: false, error: '只允许保存 WAV 文件' };
            const bytes = Buffer.from(payload.buffer || []);
            if (bytes.length < 44 || bytes.length > 300 * 1024 * 1024) {
                return { ok: false, error: '音频数据无效或过大' };
            }
            try {
                fs.mkdirSync(downloadDir, { recursive: true });
                let target = path.join(downloadDir, filename);
                if (fs.existsSync(target)) {
                    const stem = filename.replace(/\.wav$/i, '');
                    let n = 2;
                    while (fs.existsSync(target)) target = path.join(downloadDir, `${stem} (${n++}).wav`);
                }
                fs.writeFileSync(target, bytes);
                return { ok: true, filename: path.basename(target), path: target };
            } catch (e) {
                appendCrashLog('download/saveBuffer', e);
                return { ok: false, error: '写入 3D 音频失败' };
            }
        });

        ipcMain.handle('download:cancel', async (event, id) => {
            if (!isFromMainWindow(event)) return { ok: false, error: '无权访问下载' };
            const taskId = normalizeDownloadId(id);
            const task = taskId && activeDownloads.get(taskId);
            if (!task) return { ok: false, error: '下载任务不存在或已结束' };
            try {
                task.item.cancel();
                return { ok: true };
            } catch (e) {
                appendCrashLog('download/cancel', e);
                return { ok: false, error: '取消下载失败' };
            }
        });

        ipcMain.handle('download:retry', async (event, id) => {
            if (!isFromMainWindow(event) || !mainWindow) return { ok: false, error: '无权访问下载' };
            const taskId = normalizeDownloadId(id);
            const failed = taskId && failedDownloads.get(taskId);
            if (!failed) return { ok: false, error: '没有可重试的下载任务' };
            const url = safeRemoteUrl(failed.url);
            if (!url) {
                failedDownloads.delete(taskId);
                return { ok: false, error: '原下载地址已失效，请重新下载' };
            }
            failedDownloads.delete(taskId);
            const filename = sanitizeFilename(failed.filename);
            const newId = nextDownloadId();
            rememberDownload(url, filename, newId);
            try {
                mainWindow.webContents.downloadURL(url);
                return { ok: true, id: newId, filename };
            } catch (e) {
                pendingDownloads.delete(url);
                appendCrashLog('download/retry', e);
                return { ok: false, error: '重试启动失败' };
            }
        });

        ipcMain.handle('app:set-lang', async (event, lang) => {
            if (!canReadSettings(event)) return uiLang;
            return saveLang(lang);
        });

        createWindow();

        // 下载统一落到便携包里的 downloads 目录，不写系统下载目录。
        session.defaultSession.on('will-download', (event, item) => {
            try {
                const chain = (typeof item.getURLChain === 'function' && item.getURLChain().length)
                    ? item.getURLChain()
                    : [item.getURL()];
                // 重定向后的最终地址也要校验，防止公网 URL 302 到内网或 file://。
                if (!chain.length || chain.some(url => !safeRemoteUrl(url))) {
                    item.cancel();
                    return;
                }

                const entry = takeDownloadEntry(item);
                const taskId = entry.id;
                const filename = sanitizeFilename(entry.filename);
                const root = path.resolve(downloadDir);
                try { fs.mkdirSync(root, { recursive: true }); } catch (e) {
                    failedDownloads.set(taskId, { url: item.getURL(), filename, ts: Date.now() });
                    if (mainWindow && !mainWindow.isDestroyed()) {
                        mainWindow.webContents.send('download:done', {
                            id: taskId,
                            state: 'interrupted',
                            filename: path.basename(filename),
                            error: '下载目录不可用，请到设置里重新选择'
                        });
                    }
                    item.cancel();
                    return;
                }
                let target = path.resolve(root, filename);
                if (!target.startsWith(root + path.sep)) {
                    item.cancel();
                    return;
                }
                target = uniqueDownloadPath(root, path.basename(target));
                const finalFilename = path.basename(target);

                item.setSavePath(target);
                activeDownloads.set(taskId, { item, filename: finalFilename, url: item.getURL() });
                sendDownloadProgress(taskId, finalFilename, item, true);
                item.on('updated', () => sendDownloadProgress(taskId, finalFilename, item, false));
                item.once('done', (doneEvent, state) => {
                    activeDownloads.delete(taskId);
                    const received = Math.max(0, Number(item.getReceivedBytes ? item.getReceivedBytes() : 0) || 0);
                    const total = Math.max(0, Number(item.getTotalBytes ? item.getTotalBytes() : 0) || 0);
                    if (state === 'interrupted') {
                        failedDownloads.set(taskId, { url: item.getURL(), filename: finalFilename, ts: Date.now() });
                        while (failedDownloads.size > 20) {
                            const oldest = failedDownloads.keys().next().value;
                            failedDownloads.delete(oldest);
                        }
                    }
                    if (mainWindow && !mainWindow.isDestroyed()) {
                        mainWindow.webContents.send('download:done', {
                            id: taskId,
                            state,
                            filename: finalFilename,
                            receivedBytes: received,
                            totalBytes: total
                        });
                    }
                });
            } catch (e) {
                appendCrashLog('will-download', e);
                try { item.cancel(); } catch (_) {}
            }
        });
    });

    app.on('window-all-closed', () => {
        app.quit();
    });
}
