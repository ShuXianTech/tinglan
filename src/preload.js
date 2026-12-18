const { contextBridge, ipcRenderer } = require('electron');

// 音源接口配置：主进程读 data/sources.json，这里同步取一次给渲染层。
// 拿不到就是空配置，渲染层会把搜索降级为"未配置音源"。
let sourcesBootstrap = { endpoints: {}, labels: {} };
try {
    const got = ipcRenderer.sendSync('sources:get');
    if (got && typeof got === 'object') sourcesBootstrap = got;
} catch (e) {}
contextBridge.exposeInMainWorld('tinglanSources', sourcesBootstrap);

contextBridge.exposeInMainWorld('electronAPI', {
    download: (url, filename) => ipcRenderer.invoke('download-file', { url, filename }),
    saveAudioBuffer: (filename, buffer) => ipcRenderer.invoke('download:save-buffer', { filename, buffer }),
    feeFlags: (ids) => ipcRenderer.invoke('music:fee-flags', ids),
    playLog: (payload) => ipcRenderer.invoke('diag:play-log', payload),
    copyText: (text) => ipcRenderer.invoke('diag:copy-text', text),
    diagInfo: () => ipcRenderer.invoke('diag:log-info'),
    openLogFolder: () => ipcRenderer.invoke('diag:open-folder'),
    clearPlayLog: () => ipcRenderer.invoke('diag:clear-log'),
    exportBackup: (payload) => ipcRenderer.invoke('backup:export', payload),
    importBackup: () => ipcRenderer.invoke('backup:import'),
    getSettings: () => ipcRenderer.invoke('settings:get'),
    systemInfo: () => ipcRenderer.invoke('system:info'),
    getLicenseStatus: () => ipcRenderer.invoke('license:status'),
    activateLicense: (code) => ipcRenderer.invoke('license:activate', code),
    setAppearance: (appearance) => ipcRenderer.invoke('settings:set-appearance', appearance),
    chooseDownloadDir: () => ipcRenderer.invoke('settings:choose-download-dir'),
    resetDownloadDir: () => ipcRenderer.invoke('settings:reset-download-dir'),
    openDownloadFolder: () => ipcRenderer.invoke('download:open-folder'),
    cancelDownload: (id) => ipcRenderer.invoke('download:cancel', id),
    retryDownload: (id) => ipcRenderer.invoke('download:retry', id),
    onDownloadDone: (callback) => {
        ipcRenderer.on('download:done', (event, info) => callback(info));
    },
    onDownloadProgress: (callback) => {
        ipcRenderer.on('download:progress', (event, info) => callback(info));
    },
    desktopLyric: {
        setEnabled: (on) => ipcRenderer.invoke('desktop-lyric:set-enabled', !!on),
        update: (payload) => ipcRenderer.send('desktop-lyric:update', payload),
        close: () => ipcRenderer.send('desktop-lyric:close'),
        onUpdate: (callback) => { ipcRenderer.on('desktop-lyric:update', (event, payload) => callback(payload)); },
        onClosed: (callback) => { ipcRenderer.on('desktop-lyric:closed', () => callback()); }
    },
    window: {
        minimize: () => ipcRenderer.send('window:minimize'),
        toggleMaximize: () => ipcRenderer.send('window:toggle-maximize'),
        setAlwaysOnTop: (on) => ipcRenderer.invoke('window:set-always-on-top', !!on),
        close: () => ipcRenderer.send('window:close'),
        isMaximized: () => ipcRenderer.sendSync('window:is-maximized'),
        onMaximized: (callback) => {
            ipcRenderer.on('window:maximized', (event, maximized) => callback(!!maximized));
        }
    }
});
