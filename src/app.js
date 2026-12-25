(function () {
    'use strict';

    const $ = id => document.getElementById(id);
    const searchInput = $('searchInput');
    const searchBtn = $('searchBtn');
    const statusEl = $('status');
    const statusRow = $('statusRow');
    const statusActions = $('statusActions');
    const statusRetryBtn = $('statusRetryBtn');
    const statusNextBtn = $('statusNextBtn');
    const statusCopyBtn = $('statusCopyBtn');
    const searchResults = $('searchResults');
    const resultsWrap = $('resultsWrap');
    const hero = document.querySelector('.hero');
    const favoritesList = $('favoritesList');
    const searchRecent = $('searchRecent');
    const exportBackupBtn = $('exportBackupBtn');
    const importBackupBtn = $('importBackupBtn');
    const backupPath = $('backupPath');
    const backupModal = $('backupModal');
    const backupSummary = $('backupSummary');
    const backupCancelBtn = $('backupCancelBtn');
    const backupConfirmBtn = $('backupConfirmBtn');
    const searchRecentList = $('searchRecentList');
    const favFilter = $('favFilter');
    const favFilterClear = $('favFilterClear');
    const historyList = $('historyList');
    const favCount = $('favCount');
    const histCount = $('histCount');
    const clearHistoryBtn = $('clearHistoryBtn');
    const importPlaylistBtn = $('importPlaylistBtn');

    const homeContent = $('homeContent');
    const hotSearchList = $('hotSearchList');
    const playlistScroll = $('playlistScroll');
    const newsongScroll = $('newsongScroll');

    const openFsBtn = $('openFsBtn');
    const fsToggleBtn = $('fsToggleBtn');
    const downloadBtn = $('downloadBtn');
    const retryBtn = $('retryBtn');
    const downloadTray = $('downloadTray');
    const downloadTrayName = $('downloadTrayName');
    const downloadTrayMeta = $('downloadTrayMeta');
    const downloadTrayPercent = $('downloadTrayPercent');
    const downloadTrayBar = $('downloadTrayBar');
    const downloadTrack = downloadTrayBar ? downloadTrayBar.parentElement : null;
    const downloadTrayState = $('downloadTrayState');
    const downloadTrayCancel = $('downloadTrayCancel');
    const downloadTrayRetry = $('downloadTrayRetry');
    const downloadTrayOpen = $('downloadTrayOpen');
    const downloadTrayClose = $('downloadTrayClose');
    const playerTitle = $('playerTitle');
    const playerArtist = $('playerArtist');
    const playPauseBtn = $('playPauseBtn');
    const playModeBtn = $('playModeBtn');
    const prevBtn = $('prevBtn');
    const nextBtn = $('nextBtn');
    const progressBar = $('progressBar');
    const currentTimeEl = $('currentTime');
    const durationEl = $('duration');
    const playerPoster = $('playerPoster');

    const qualityDropdown = $('qualityDropdown');
    const qualityBtn = $('qualityBtn');
    const qualityMenu = $('qualityMenu');
    const qualityLabel = $('qualityLabel');
    const spatialBtn = $('spatialBtn');
    const fsSpatialBtn = $('fsSpatialBtn');

    const sleepBadge = $('sleepBadge');
    const sleepNote = $('sleepNote');
    const sleepChips = Array.prototype.slice.call(document.querySelectorAll('.sleep-chip'));
    let currentQuality = (() => {
        try { return localStorage.getItem('music3d') === '1' ? 'spatial' : 'standard'; }
        catch (_) { return 'standard'; }
    })();

    const fullscreen = $('fullscreen');
    const fsBg = $('fsBg');
    const fsClose = $('fsClose');
    const fsCover = $('fsCover');
    const fsTitle = $('fsTitle');
    const fsArtist = $('fsArtist');
    const fsLyric = $('fsLyric');
    const fsLyricInner = $('fsLyricInner');
    const fsCurrentTime = $('fsCurrentTime');
    const fsDuration = $('fsDuration');
    const fsProgressBar = $('fsProgressBar');
    const fsPlayPauseBtn = $('fsPlayPauseBtn');
    const fsPrevBtn = $('fsPrevBtn');
    const fsNextBtn = $('fsNextBtn');

    const fsModeBtn = $('fsModeBtn');
    const fsDownloadBtn = $('fsDownloadBtn');
    const fsSpeedWrap = $('fsSpeedWrap');
    const fsSpeedBtn = $('fsSpeedBtn');
    const fsSpeedMenu = $('fsSpeedMenu');
    const fsQualityWrap = $('fsQualityWrap');
    const fsQualityBtn = $('fsQualityBtn');
    const fsQualityMenu = $('fsQualityMenu');
    const fsVolBtn = $('fsVolBtn');
    const fsVolumeBar = $('fsVolumeBar');
    const fsBody = $('fsBody');

    const fsMvLayer = $('fsMvLayer');
    const mvClose = $('mvClose');
    const mvVideo = $('mvVideo');
    const mvHint = $('mvHint');

    const importModal = $('importModal');
    const playlistInput = $('playlistInput');
    const importCancel = $('importCancel');
    const importConfirm = $('importConfirm');

    const settingsBtn = $('settingsBtn');
    const mobileSettingsBtn = $('mobileSettingsBtn');
    const settingsModal = $('settingsModal');
    const settingsClose = $('settingsClose');
    const settingsPath = $('settingsPath');
    const settingsBadge = $('settingsBadge');
    const orbitSpeedRange = $('orbitSpeedRange');
    const orbitSpeedBadge = $('orbitSpeedBadge');
    const sideDownloadLine = $('sideDownloadLine');
    const chooseDownloadDirBtn = $('chooseDownloadDirBtn');
    const openDownloadDirBtn = $('openDownloadDirBtn');
    const resetDownloadDirBtn = $('resetDownloadDirBtn');
    const diagPath = $('diagPath');
    const diagBadge = $('diagBadge');
    const openDiagDirBtn = $('openDiagDirBtn');
    const clearDiagBtn = $('clearDiagBtn');
    const searchCacheBadge = $('searchCacheBadge');
    const searchCachePath = $('searchCachePath');
    const pruneSearchCacheBtn = $('pruneSearchCacheBtn');
    const clearSearchCacheBtn = $('clearSearchCacheBtn');
    const queueBtn = $('queueBtn');
    const queuePanel = $('queuePanel');
    const queueClose = $('queueClose');
    const queueList = $('queueList');
    const queueCount = $('queueCount');
    const queueFoot = $('queueFoot');
    const queueFootTip = $('queueFootTip');
    const queueCurrentBtn = $('queueCurrentBtn');
    const queueResetOrderBtn = $('queueResetOrderBtn');
    const queueSearchWrap = $('queueSearchWrap');
    const queueSearchInput = $('queueSearchInput');
    const queueSearchClear = $('queueSearchClear');
    const queueFilterNote = $('queueFilterNote');
    const queueFilterNoteText = $('queueFilterNoteText');
    const queueFilterLocate = $('queueFilterLocate');
    const resumeSection = $('resumeSection');
    const resumeCard = $('resumeCard');
    const resumeCover = $('resumeCover');
    const resumeTitle = $('resumeTitle');
    const resumeSub = $('resumeSub');
    const resumeFill = $('resumeFill');

    const toastEl = $('toast');
    let settingsInfo = null;
    let settingsFocusReturn = null;

    const volBtn = $('volBtn');
    const volumeBar = $('volumeBar');
    const volumeWrap = document.querySelector('.volume-wrap');
    const volPopover = $('volPopover');
    const volPopoverBar = $('volPopoverBar');
    const volPopoverPct = $('volPopoverPct');
    const volPopoverMute = $('volPopoverMute');

    // ============ 搜索分页相关 ============
    const PAGE_SIZE = 50;
    let searchKeyword = '';
    let searchOffset = 0;
    let searchToken = 0;
    let isLoadingMore = false;
    let hasMoreResults = false;
    let searchAllSongs = [];
    let searchSourceFilter = 'all';
    let searchSummaryBase = '';
    let searchCacheHint = '';
    let forceSearchArmedKey = '';
    const STORAGE_SEARCH_CACHE = 'tl_search_cache_v1';
    const SEARCH_CACHE_FRESH_MS = 10 * 60 * 1000;
    const SEARCH_CACHE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
    const SEARCH_CACHE_MAX_ENTRIES = 20;
    // 三个检索位的显示名由 data/sources.json 决定，默认中性编号。
    const SRC_META = (window.MusicAPI && window.MusicAPI.sources) || {};
    const SOURCE_LABELS = {
        a: (SRC_META.a && SRC_META.a.name) || '音源 A',
        b: (SRC_META.b && SRC_META.b.name) || '音源 B',
        c: (SRC_META.c && SRC_META.c.name) || '音源 C'
    };
    const SOURCE_SHORT = {
        b: (SRC_META.b && SRC_META.b.short) || 'B',
        c: (SRC_META.c && SRC_META.c.short) || 'C'
    };
    // 旧版本把来源存成平台名，这里就地升成 a/b/c；读收藏、历史、
    // 播放记录、搜索缓存时都过一遍，老数据不用手动清理。
    // 旧版本存的是接口协议里的 server 名，这里把配置里的映射反过来用，
    // 代码里就不必再写一遍那些名字。
    const LEGACY_SOURCE = {};
    Object.keys((window.tinglanSources && window.tinglanSources.servers) || {}).forEach(key => {
        const name = String(window.tinglanSources.servers[key] || '').toLowerCase();
        if (name) LEGACY_SOURCE[name] = key;
    });
    function migrateSource(value) {
        const key = String(value == null ? '' : value).toLowerCase();
        return LEGACY_SOURCE[key] || key;
    }

    // 搜索来源：all / a / b / c，选择会记住
    let searchSource = 'all';
    try { searchSource = localStorage.getItem('tl_search_source') || 'all'; } catch (e) {}
    searchSource = migrateSource(searchSource);
    if (!/^(all|a|b|c)$/.test(searchSource)) searchSource = 'all';

    const searchFooterWrap = document.createElement('div');
    searchFooterWrap.className = 'search-footer hidden';
    const searchFooterText = document.createElement('div');
    searchFooterText.className = 'search-footer-text';
    const searchSentinel = document.createElement('div');
    searchSentinel.className = 'search-sentinel';
    searchFooterWrap.appendChild(searchFooterText);
    searchFooterWrap.appendChild(searchSentinel);
    searchResults.parentNode.insertBefore(searchFooterWrap, searchResults.nextSibling);

    const loadMoreObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) loadMoreResults();
        });
    }, { rootMargin: '400px 0px' });
    loadMoreObserver.observe(searchSentinel);

    // ============ 存储 ============
    const STORAGE_FAV = 'mp_favorites_v1';
    const STORAGE_HIST = 'mp_history_v1';
    const HISTORY_MAX = 100;

    function loadJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const data = JSON.parse(raw);
            return Array.isArray(data) ? data : fallback;
        } catch (e) { return fallback; }
    }
    function saveJSON(key, data) {
        try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {}
    }

    // ============ 接着听（记住上次歌曲和进度） ============
    const STORAGE_RESUME = 'tl_resume_v1';
    const RESUME_MAX_AGE = 30 * 24 * 60 * 60 * 1000;
    let lastResumeSaveAt = 0;
    let resumeSeekSeconds = 0;

    function loadResumeState() {
        try {
            const raw = localStorage.getItem(STORAGE_RESUME);
            if (!raw) return null;
            const data = JSON.parse(raw);
            if (!data || typeof data !== 'object') return null;
            const base = sanitizeStoredSong(data.song);
            if (!base) return null;
            const ts = Number(data.ts) || 0;
            if (!ts || Date.now() - ts > RESUME_MAX_AGE) return null;
            const pos = Math.max(0, Number(data.pos) || 0);
            const dur = Math.max(0, Number(data.dur) || 0);
            if (dur > 0 && pos >= dur - 2) return null; // 上次已经听到结尾，不再续播
            return {
                song: Object.assign({}, base, {
                    source: migrateSource(sanitizeText(data.song.source, 20)) || 'a',
                    play: sanitizeText(data.song.play, 120)
                }),
                pos,
                dur,
                ts
            };
        } catch (e) { return null; }
    }

    let resumeState = loadResumeState();

    function saveResumeState(force) {
        if (!currentSong) return;
        if (!force && Date.now() - lastResumeSaveAt < 5000) return;
        lastResumeSaveAt = Date.now();
        const pos = Number(audio.currentTime) || 0;
        const dur = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
        try {
            localStorage.setItem(STORAGE_RESUME, JSON.stringify({
                song: {
                    id: currentSong.id,
                    name: currentSong.name,
                    artist: currentSong.artist,
                    album: currentSong.album || (currentSong.al && currentSong.al.name) || '',
                    dt: currentSong.dt || 0,
                    cover: currentSong.cover || '',
                    fee: currentSong.fee || 0,
                    source: migrateSource(currentSong.source) || 'a',
                    play: currentSong.play || ''
                },
                pos,
                dur,
                ts: Date.now()
            }));
        } catch (e) {}
    }

    function renderResumeCard() {
        if (!resumeSection || !resumeCard) return;
        const st = resumeState;
        if (!st || !st.song) { resumeSection.hidden = true; return; }
        const song = st.song;
        const cover = coverUrl(song.cover, 200);
        if (cover) { resumeCover.src = cover; resumeCover.style.visibility = 'visible'; }
        else { resumeCover.removeAttribute('src'); resumeCover.style.visibility = 'hidden'; }
        if (resumeTitle) resumeTitle.textContent = song.name || '未知歌曲';
        const parts = [];
        if (song.artist) parts.push(song.artist);
        if (st.pos > 1) parts.push('上次听到 ' + formatTime(st.pos) + (st.dur > 0 ? ' / ' + formatTime(st.dur) : ''));
        else parts.push('上次听到开头');
        if (resumeSub) resumeSub.textContent = parts.join(' · ');
        const pct = st.dur > 0 ? Math.max(2, Math.min(100, st.pos / st.dur * 100)) : 2;
        if (resumeFill) resumeFill.style.width = pct + '%';
        resumeSection.hidden = false;
    }

    function clearResumeState() {
        resumeState = null;
        resumeSeekSeconds = 0;
        try { localStorage.removeItem(STORAGE_RESUME); } catch (e) {}
        if (resumeSection) resumeSection.hidden = true;
    }

    function playResume() {
        if (!resumeState || !resumeState.song) return;
        resumeSeekSeconds = Math.max(0, resumeState.pos || 0);
        const song = resumeState.song;
        playSong(song, true).then(() => {
            if (!audio.paused) { if (resumeSection) resumeSection.hidden = true; }
            else { resumeSeekSeconds = 0; renderResumeCard(); }
        }).catch(() => { resumeSeekSeconds = 0; });
        if (resumeSeekSeconds > 1) showToast('接着上次的 ' + formatTime(resumeSeekSeconds) + ' 继续放');
    }

    // 本地存储也当成不可信输入：旧版本/手工改过的 JSON 里可能有非法 ID、超长文本或
    // javascript:/file: 封面地址，加载时统一清洗，渲染前不再直接信任。
    let favorites = loadJSON(STORAGE_FAV, [])
        .map(sanitizeStoredSong)
        .filter(Boolean)
        .slice(0, 500);
    let history = loadJSON(STORAGE_HIST, [])
        .map(sanitizeStoredSong)
        .filter(Boolean)
        .slice(0, HISTORY_MAX);

    function saveFavorites() { saveJSON(STORAGE_FAV, favorites); }
    function saveHistory() { saveJSON(STORAGE_HIST, history); }

    function isFavorite(id) {
        return favorites.some(f => String(f.id) === String(id));
    }

    function toggleFavorite(song) {
        const idx = favorites.findIndex(f => String(f.id) === String(song.id));
        if (idx >= 0) {
            favorites.splice(idx, 1);
            showToast('已取消收藏');
        } else {
            favorites.unshift({
                id: normalizeSongId(song.id),
                name: sanitizeText(song.name, 160),
                artist: sanitizeText(song.artist, 120),
                album: sanitizeText((song.al && song.al.name) || song.album, 160),
                dt: Number.isFinite(Number(song.dt)) ? Number(song.dt) : 0,
                cover: safeImageUrl(song.cover),
                fee: Number(song.fee) === 1 || Number(song.fee) === 4 ? Number(song.fee) : 0,
                source: migrateSource(song.source) || 'a',
                play: song.play || '',
                addedAt: Date.now()
            });
            if (favorites.length > 500) favorites.length = 500;
            showToast('已加入收藏');
        }
        saveFavorites();
        refreshAllFavButtons();
        renderFavorites();
    }

    function refreshAllFavButtons() {
        document.querySelectorAll('.fav-btn').forEach(btn => {
            const id = btn.dataset.songId;
            btn.classList.toggle('active', isFavorite(id));
        });
    }

    function addToHistory(song) {
        const idx = history.findIndex(h => String(h.id) === String(song.id));
        if (idx >= 0) history.splice(idx, 1);
        history.unshift({
            id: normalizeSongId(song.id),
            name: sanitizeText(song.name, 160),
            artist: sanitizeText(song.artist, 120),
            album: sanitizeText((song.al && song.al.name) || song.album, 160),
            dt: Number.isFinite(Number(song.dt)) ? Number(song.dt) : 0,
            cover: safeImageUrl(song.cover),
            fee: Number(song.fee) === 1 || Number(song.fee) === 4 ? Number(song.fee) : 0,
            source: migrateSource(song.source) || 'a',
            play: song.play || '',
            playedAt: Date.now()
        });
        if (history.length > HISTORY_MAX) history.length = HISTORY_MAX;
        saveHistory();
        renderHistory();
    }

    function removeFromHistory(id) {
        const idx = history.findIndex(h => String(h.id) === String(id));
        if (idx < 0) return;
        const removed = history.splice(idx, 1)[0];
        saveHistory();
        renderHistory();
        if (resumeState && resumeState.song && String(resumeState.song.id) === String(id)) clearResumeState();
        showToast('已从最近播放移除', false, '撤销', () => {
            history.splice(Math.min(idx, history.length), 0, removed);
            saveHistory();
            renderHistory();
            showToast('已恢复');
        }, 4000);
    }

    let clearHistTimer = null;
    function resetClearHistoryBtn() {
        clearTimeout(clearHistTimer);
        clearHistoryBtn.dataset.armed = '';
        clearHistoryBtn.textContent = '清空历史';
        clearHistoryBtn.classList.remove('armed');
    }

    function clearHistory() {
        if (!history.length) {
            showToast('最近播放已经是空的');
            return;
        }
        if (!clearHistoryBtn.dataset.armed) {
            clearHistoryBtn.dataset.armed = '1';
            clearHistoryBtn.textContent = '再点一次清空';
            clearHistoryBtn.classList.add('armed');
            clearTimeout(clearHistTimer);
            clearHistTimer = setTimeout(resetClearHistoryBtn, 6000);
            return;
        }
        resetClearHistoryBtn();
        history = [];
        saveHistory();
        renderHistory();
        clearResumeState();
        showToast('已清空最近播放，首页「接着听」也已清除');
    }

    // ============ 播放模式 ============
    const PLAY_MODES = ['list', 'one', 'shuffle'];
    const PLAY_MODE_TIPS = { list: '列表循环', one: '单曲循环', shuffle: '随机播放' };
    let playMode = 'list';

    function setPlayMode(mode, silent) {
        if (!PLAY_MODES.includes(mode)) mode = 'list';
        playMode = mode;

        playModeBtn.dataset.mode = mode;
        playModeBtn.title = PLAY_MODE_TIPS[mode];
        playModeBtn.classList.toggle('active', mode !== 'list');

        fsModeBtn.dataset.mode = mode;
        fsModeBtn.title = PLAY_MODE_TIPS[mode];
        fsModeBtn.classList.toggle('active', mode !== 'list');

        if (!silent) showToast(PLAY_MODE_TIPS[mode]);
    }

    function nextPlayMode() {
        const i = PLAY_MODES.indexOf(playMode);
        setPlayMode(PLAY_MODES[(i + 1) % PLAY_MODES.length]);
    }
    playModeBtn.addEventListener('click', nextPlayMode);
    fsModeBtn.addEventListener('click', nextPlayMode);

    // ============ 音频 ============
    const audio = new Audio();
    // 注意：不要给主播放器设 crossOrigin。部分音源 CDN 不返回
    // Access-Control-Allow-Origin，一旦设了 anonymous，整首歌会直接加载失败。
    // 3D 环绕自己用 fetch / 独立 aux 元素，各自带 CORS，互不影响。
    audio.preload = 'metadata';
    audio.volume = 1;

    let currentSong = null;
    let playAttempt = 0;
    let isDraggingProgress = false;
    let isSwitching = false;

    let currentList = [];
    let currentListType = 'search';
    let currentIndex = -1;

    const urlCache = new Map();
    const CACHE_TTL = 20 * 60 * 1000;

    let parsedLyric = [];
    let currentLyricIdx = -1;

    let lastVolume = 100;
    let savedVolume = 100;
    try {
        const storedVol = Number(localStorage.getItem('tl_volume'));
        if (Number.isFinite(storedVol) && storedVol > 0 && storedVol <= 100) {
            savedVolume = Math.round(storedVol);
            lastVolume = savedVolume;
        }
    } catch (e) {}

    // ============ 3D 环绕音 ============
    // 整首歌作为一个声源绕听者头部 360° 旋转，再叠加 8 个环境音箱和短反射。
    const SPATIAL_STORAGE_KEY = 'music3d';
    let spatialEnabled = false;
    try { spatialEnabled = localStorage.getItem(SPATIAL_STORAGE_KEY) === '1'; } catch (_) {}
    let spatialCtx = null;
    let spatialInput = null;
    let spatialMaster = null;
    let spatialAnalyser = null;
    let spatialBuffer = null;
    let spatialBufferUrl = '';
    let spatialBufferRawUrl = '';
    let spatialBufferPromise = null;
    let spatialBufferPromiseUrl = '';
    let spatialBufferSource = null;
    let spatialSyncToken = 0;
    let spatialStreamAudio = null;
    let spatialStreamNode = null;
    let spatialStreamUrl = '';
    let spatialStreamStarting = false;
    let spatialOrbitPanner = null;
    let spatialOrbitStereo = null;
    let spatialOrbitRAF = 0;
    let spatialOrbitPhase = 0;
    let spatialOrbitLastTime = 0;
    const SPATIAL_PERIOD_KEY = 'music3d-orbit-period';
    let lastPlayStartedAt = 0; // 播放起点，供 3D 失败时补一条诊断（playStartedAt 只在 playSong 内部）
    let spatialOrbitPeriod = 6; // 秒/圈：声源绕头转一圈的时长，可在设置里调 5–8 秒
    try {
        const savedPeriod = parseFloat(localStorage.getItem(SPATIAL_PERIOD_KEY));
        if (Number.isFinite(savedPeriod) && savedPeriod >= 5 && savedPeriod <= 8) {
            spatialOrbitPeriod = Math.round(savedPeriod * 2) / 2;
        }
    } catch (e) {}
    const SPATIAL_PAN_WIDTH = 0.58; // 额外左右声像宽度，让外放也能听出转动
    let currentPlayUrl = '';

    function updateSpatialUI() {
        [spatialBtn, fsSpatialBtn].forEach(btn => {
            if (!btn) return;
            btn.classList.toggle('active', spatialEnabled);
            btn.setAttribute('aria-pressed', spatialEnabled ? 'true' : 'false');
            btn.title = spatialEnabled
                ? '3D 环绕已开启（声源绕头 360° · 建议戴耳机）'
                : '3D 环绕音（声源绕头 360° · 建议戴耳机）';
        });
    }

    function createSpatialImpulse(ctx) {
        const length = Math.max(1, Math.floor(ctx.sampleRate * 0.09));
        const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
        const taps = [
            [[0.006, 0.30], [0.012, -0.18], [0.020, 0.12], [0.031, -0.08]],
            [[0.008, 0.28], [0.015, -0.16], [0.024, 0.10], [0.036, -0.07]]
        ];
        for (let ch = 0; ch < 2; ch++) {
            const data = buffer.getChannelData(ch);
            data[0] = 0.62;
            for (const [time, gain] of taps[ch]) {
                const idx = Math.min(length - 1, Math.floor(time * ctx.sampleRate));
                data[idx] += gain;
            }
            for (let i = 1; i < length; i++) {
                data[i] += (Math.random() * 2 - 1) * 0.0015 * (1 - i / length);
            }
        }
        return buffer;
    }

    function updateSpatialOrbit() {
        if (!spatialEnabled || !spatialCtx || !spatialOrbitPanner) return;
        const now = spatialCtx.currentTime;
        if (!spatialOrbitLastTime) spatialOrbitLastTime = now;
        const delta = Math.max(0, Math.min(0.2, now - spatialOrbitLastTime));
        spatialOrbitLastTime = now;
        // 用相位累加而不是 currentTime/周期，调速时会从当前角度平滑变速，不会跳一下。
        spatialOrbitPhase = (spatialOrbitPhase + delta * Math.PI * 2 / spatialOrbitPeriod) % (Math.PI * 2);
        const angle = spatialOrbitPhase;
        const radius = 1.7;
        if (spatialOrbitPanner.positionX) {
            spatialOrbitPanner.positionX.value = Math.sin(angle) * radius;
            spatialOrbitPanner.positionY.value = 0;
            spatialOrbitPanner.positionZ.value = Math.cos(angle) * radius;
        } else if (spatialOrbitPanner.setPosition) {
            spatialOrbitPanner.setPosition(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
        }
        if (spatialOrbitStereo) spatialOrbitStereo.pan.value = Math.sin(angle) * SPATIAL_PAN_WIDTH;
        spatialOrbitRAF = requestAnimationFrame(updateSpatialOrbit);
    }

    function startSpatialOrbit() {
        if (spatialOrbitRAF) return;
        if (spatialCtx) spatialOrbitLastTime = spatialCtx.currentTime;
        updateSpatialOrbit();
    }

    function stopSpatialOrbit() {
        if (spatialOrbitRAF) cancelAnimationFrame(spatialOrbitRAF);
        spatialOrbitRAF = 0;
    }

    // 解码后的 AudioBuffer 或 captureStream 实时流 -> 绕头 360° 声源 + 8 个环境音箱 -> HRTF -> 双耳。
    // 不使用 MediaElementSource，避开 Chromium 108 下媒体元素接 Web Audio 后静音的问题。
    function buildSpatialGraph() {
        if (spatialCtx) return;
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) throw new Error('Web Audio 不可用');
        const ctx = new Ctor();
        try {
            const input = ctx.createGain();
            input.gain.value = 1;
            const master = ctx.createGain();
            master.gain.value = spatialEnabled ? Math.max(0, Math.min(1, audio.volume)) : 0;
            const compressor = ctx.createDynamicsCompressor();
            compressor.threshold.value = -16;
            compressor.knee.value = 12;
            compressor.ratio.value = 3;
            compressor.attack.value = 0.004;
            compressor.release.value = 0.18;
            master.connect(compressor);
            compressor.connect(ctx.destination);

            // 干声保留一点，避免虚拟音箱把中频挖空。
            const dry = ctx.createGain();
            dry.gain.value = 0.06;
            input.connect(dry);
            dry.connect(master);

            const speakers = 8;
            for (let i = 0; i < speakers; i++) {
                const angle = (i / speakers) * Math.PI * 2;
                const radius = 1.7 + (i % 2) * 0.25;
                const delay = ctx.createDelay(0.05);
                delay.delayTime.value = 0.004 + (i % 3) * 0.0035;
                const gain = ctx.createGain();
                gain.gain.value = 0.018;
                const panner = ctx.createPanner();
                panner.panningModel = 'HRTF';
                panner.distanceModel = 'inverse';
                panner.refDistance = 1;
                panner.maxDistance = 12;
                panner.rolloffFactor = 0.35;
                if (panner.positionX) {
                    panner.positionX.value = Math.sin(angle) * radius;
                    panner.positionY.value = (i % 2 === 0 ? 0.12 : -0.08);
                    panner.positionZ.value = Math.cos(angle) * radius;
                } else if (panner.setPosition) {
                    panner.setPosition(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
                }
                input.connect(delay);
                delay.connect(gain);
                gain.connect(panner);
                panner.connect(master);
            }

            // 主声源：整首歌作为一个声源，绕听者头部 360° 匀速旋转。
            const orbitGain = ctx.createGain();
            orbitGain.gain.value = 1.02;
            const orbit = ctx.createPanner();
            orbit.panningModel = 'HRTF';
            orbit.distanceModel = 'inverse';
            orbit.refDistance = 1;
            orbit.maxDistance = 12;
            orbit.rolloffFactor = 0.35;
            if (orbit.positionX) {
                orbit.positionX.value = 0;
                orbit.positionY.value = 0;
                orbit.positionZ.value = 1.7;
            } else if (orbit.setPosition) {
                orbit.setPosition(0, 0, 1.7);
            }
            input.connect(orbitGain);
            orbitGain.connect(orbit);
            const orbitStereo = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
            if (orbitStereo) {
                orbitStereo.pan.value = 0;
                orbit.connect(orbitStereo);
                orbitStereo.connect(master);
                spatialOrbitStereo = orbitStereo;
            } else {
                orbit.connect(master);
                spatialOrbitStereo = null;
            }

            const convolver = ctx.createConvolver();
            convolver.buffer = createSpatialImpulse(ctx);
            const wet = ctx.createGain();
            wet.gain.value = 0.045;
            input.connect(convolver);
            convolver.connect(wet);
            wet.connect(master);

            const analyser = ctx.createAnalyser();
            analyser.fftSize = 1024;
            const analyserSink = ctx.createGain();
            analyserSink.gain.value = 0;
            input.connect(analyser);
            analyser.connect(analyserSink);
            analyserSink.connect(ctx.destination);

            if (ctx.state === 'suspended') ctx.resume().catch(() => {});

            spatialCtx = ctx;
            spatialInput = input;
            spatialMaster = master;
            spatialAnalyser = analyser;
            spatialOrbitPanner = orbit;
            if (spatialEnabled) startSpatialOrbit();
        } catch (e) {
            try { ctx.close(); } catch (_) {}
            throw e;
        }
    }

    function wireSpatialSpeakers(ctx, input, master) {
        const dry = ctx.createGain();
        dry.gain.value = 0.06;
        input.connect(dry);
        dry.connect(master);

        const speakers = 8;
        for (let i = 0; i < speakers; i++) {
            const angle = (i / speakers) * Math.PI * 2;
            const radius = 1.7 + (i % 2) * 0.25;
            const delay = ctx.createDelay(0.05);
            delay.delayTime.value = 0.004 + (i % 3) * 0.0035;
            const gain = ctx.createGain();
            gain.gain.value = 0.018;
            const panner = ctx.createPanner();
            panner.panningModel = 'HRTF';
            panner.distanceModel = 'inverse';
            panner.refDistance = 1;
            panner.maxDistance = 12;
            panner.rolloffFactor = 0.35;
            if (panner.positionX) {
                panner.positionX.value = Math.sin(angle) * radius;
                panner.positionY.value = (i % 2 === 0 ? 0.12 : -0.08);
                panner.positionZ.value = Math.cos(angle) * radius;
            } else if (panner.setPosition) {
                panner.setPosition(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
            }
            input.connect(delay);
            delay.connect(gain);
            gain.connect(panner);
            panner.connect(master);
        }

        const orbitGain = ctx.createGain();
        orbitGain.gain.value = 1.02;
        const orbit = ctx.createPanner();
        orbit.panningModel = 'HRTF';
        orbit.distanceModel = 'inverse';
        orbit.refDistance = 1;
        orbit.maxDistance = 12;
        orbit.rolloffFactor = 0.35;
        orbit.positionY.value = 0;
        input.connect(orbitGain);
        orbitGain.connect(orbit);
        const orbitStereo = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
        if (orbitStereo) {
            orbitStereo.pan.value = 0;
            orbit.connect(orbitStereo);
            orbitStereo.connect(master);
        } else {
            orbit.connect(master);
        }
        if (typeof ctx.length === 'number' && ctx.length > 0 && orbit.positionX) {
            const duration = ctx.length / ctx.sampleRate;
            const points = Math.max(2, Math.ceil(duration * 30));
            const xs = new Float32Array(points);
            const zs = new Float32Array(points);
            const pans = new Float32Array(points);
            const radius = 1.7;
            for (let i = 0; i < points; i++) {
                const angle = (i / (points - 1)) * duration / spatialOrbitPeriod * Math.PI * 2;
                xs[i] = Math.sin(angle) * radius;
                zs[i] = Math.cos(angle) * radius;
                pans[i] = Math.sin(angle) * SPATIAL_PAN_WIDTH;
            }
            orbit.positionX.setValueCurveAtTime(xs, 0, duration);
            orbit.positionZ.setValueCurveAtTime(zs, 0, duration);
            if (orbitStereo) orbitStereo.pan.setValueCurveAtTime(pans, 0, duration);
        } else if (orbit.positionX) {
            orbit.positionX.value = 0;
            orbit.positionZ.value = 1.7;
        }

        const convolver = ctx.createConvolver();
        convolver.buffer = createSpatialImpulse(ctx);
        const wet = ctx.createGain();
        wet.gain.value = 0.045;
        input.connect(convolver);
        convolver.connect(wet);
        wet.connect(master);
    }

    async function renderSpatialAudio(buffer) {
        const Ctor = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        if (!Ctor) throw new Error('离线音频不可用');
        const ctx = new Ctor(2, buffer.length, buffer.sampleRate);
        const input = ctx.createGain();
        const master = ctx.createGain();
        master.gain.value = 1;
        wireSpatialSpeakers(ctx, input, master);
        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.value = -16;
        compressor.knee.value = 12;
        compressor.ratio.value = 3;
        compressor.attack.value = 0.004;
        compressor.release.value = 0.18;
        master.connect(compressor);
        compressor.connect(ctx.destination);
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.connect(input);
        src.start(0);
        return await ctx.startRendering();
    }

    function audioBufferToWav(buffer) {
        const channels = Math.min(2, buffer.numberOfChannels);
        const length = buffer.length;
        const sampleRate = buffer.sampleRate;
        const bytesPerSample = 2;
        const blockAlign = channels * bytesPerSample;
        const dataSize = length * blockAlign;
        const view = new DataView(new ArrayBuffer(44 + dataSize));
        const writeStr = (offset, text) => {
            for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
        };
        writeStr(0, 'RIFF');
        view.setUint32(4, 36 + dataSize, true);
        writeStr(8, 'WAVE');
        writeStr(12, 'fmt ');
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true);
        view.setUint16(22, channels, true);
        view.setUint32(24, sampleRate, true);
        view.setUint32(28, sampleRate * blockAlign, true);
        view.setUint16(32, blockAlign, true);
        view.setUint16(34, 16, true);
        writeStr(36, 'data');
        view.setUint32(40, dataSize, true);
        const data = [];
        for (let ch = 0; ch < channels; ch++) data.push(buffer.getChannelData(ch));
        let offset = 44;
        for (let i = 0; i < length; i++) {
            for (let ch = 0; ch < channels; ch++) {
                let sample = data[ch][i];
                sample = Math.max(-1, Math.min(1, sample));
                view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
                offset += 2;
            }
        }
        return view.buffer;
    }

    function ensureSpatialGraph() {
        if (spatialCtx) return true;
        try { buildSpatialGraph(); return true; }
        catch (err) {
            spatialEnabled = false;
            updateSpatialUI();
            showToast('3D 环绕启动失败：' + (err.message || '当前环境不支持'), true);
            return false;
        }
    }

    function applySpatialState(on) {
        spatialEnabled = !!on;
        try { localStorage.setItem(SPATIAL_STORAGE_KEY, spatialEnabled ? '1' : '0'); } catch (_) {}
        updateSpatialUI();
        if (!spatialCtx) return;
        if (spatialEnabled && spatialCtx.state === 'suspended') spatialCtx.resume().catch(() => {});
        if (spatialEnabled) startSpatialOrbit();
        else stopSpatialOrbit();
        const t = spatialCtx.currentTime;
        const target = spatialEnabled ? Math.max(0, Math.min(1, audio.volume)) : 0;
        spatialMaster.gain.cancelScheduledValues(t);
        spatialMaster.gain.setTargetAtTime(target, t, 0.04);
    }

    function stopSpatialBuffer() {
        if (!spatialBufferSource) return;
        try { spatialBufferSource.stop(); } catch (_) {}
        try { spatialBufferSource.disconnect(); } catch (_) {}
        spatialBufferSource = null;
    }

    function ensureSpatialStreamAudio() {
        if (!spatialStreamAudio) {
            spatialStreamAudio = new Audio();
            spatialStreamAudio.crossOrigin = 'anonymous';
            spatialStreamAudio.preload = 'auto';
            // 极小但非零的音量：既让 captureStream 拿到完整波形，又几乎听不见原声。
            spatialStreamAudio.volume = 0.0001;
        }
        return spatialStreamAudio;
    }

    function disconnectSpatialStream() {
        if (spatialStreamNode) {
            try { spatialStreamNode.disconnect(); } catch (_) {}
            spatialStreamNode = null;
        }
        spatialStreamUrl = '';
    }

    function stopSpatialStreamPlayback() {
        if (spatialStreamAudio) {
            try { spatialStreamAudio.pause(); } catch (_) {}
        }
    }

    async function startSpatialStream() {
        if (!spatialEnabled || !spatialCtx || !spatialInput) return false;
        if (audio.paused) return false;
        const raw = currentPlayUrl || (currentSong && currentSong.url);
        if (!raw) return false;
        const aux = ensureSpatialStreamAudio();
        try {
            if (spatialStreamNode && spatialStreamUrl === raw) {
                aux.currentTime = audio.currentTime;
                aux.playbackRate = audio.playbackRate || 1;
                if (aux.paused) await aux.play();
                audio.muted = true;
                return true;
            }
            if (spatialStreamStarting) return false;
            spatialStreamStarting = true;
            disconnectSpatialStream();
            aux.pause();
            aux.src = raw;
            aux.playbackRate = audio.playbackRate || 1;
            await new Promise((resolve) => {
                let done = false;
                const finish = () => { if (!done) { done = true; resolve(); } };
                aux.addEventListener('loadedmetadata', finish, { once: true });
                aux.addEventListener('canplay', finish, { once: true });
                setTimeout(finish, 2500);
            });
            aux.currentTime = audio.currentTime;
            await aux.play();
            await new Promise(r => setTimeout(r, 120));
            const stream = typeof aux.captureStream === 'function' ? aux.captureStream() : null;
            if (!stream || !stream.getAudioTracks().length) {
                aux.pause();
                return false;
            }
            const node = spatialCtx.createMediaStreamSource(stream);
            node.connect(spatialInput);
            spatialStreamNode = node;
            spatialStreamUrl = raw;
            audio.muted = true;
            return true;
        } catch (err) {
            try { aux.pause(); } catch (_) {}
            disconnectSpatialStream();
            return false;
        } finally {
            spatialStreamStarting = false;
        }
    }

    function startSpatialBuffer(offset) {
        if (!spatialEnabled || !spatialCtx || !spatialInput || !spatialBuffer) return;
        if (audio.paused) return;
        audio.muted = true;
        stopSpatialBuffer();
        const src = spatialCtx.createBufferSource();
        src.buffer = spatialBuffer;
        src.playbackRate.value = audio.playbackRate || 1;
        src.connect(spatialInput);
        const dur = spatialBuffer.duration || 0;
        const at = Math.max(0, Math.min(Number(offset) || 0, Math.max(0, dur - 0.02)));
        try { src.start(0, at); } catch (_) { return; }
        spatialBufferSource = src;
    }

    // 只给解码用的地址加一个防缓存参数。注意必须保留原有 query（很多音源带签名 token，
    // 一旦把 ? 后面的参数丢掉，拿回来的就是 403/HTML，decodeAudioData 自然报错）。
    function withCacheBuster(raw) {
        if (!raw) return raw;
        try {
            const u = new URL(raw, location.href);
            u.searchParams.set('_3d', String(Date.now()));
            return u.href;
        } catch (_) {
            return raw + (raw.includes('?') ? '&' : '?') + '_3d=' + Date.now();
        }
    }

    async function resolveSpatialAudioUrl(raw) {
        if (!raw) return raw;
        if (!spatialEnabled) return raw;
        return withCacheBuster(raw);
    }

    async function loadSpatialBuffer(rawUrl) {
        if (!rawUrl || !spatialCtx) return null;
        const finalUrl = await resolveSpatialAudioUrl(rawUrl);
        if (spatialBuffer && spatialBufferUrl === finalUrl) return spatialBuffer;
        if (spatialBufferPromise && spatialBufferPromiseUrl === finalUrl) return spatialBufferPromise;
        spatialBufferPromiseUrl = finalUrl;
        const fetchAndDecode = async (targetUrl) => {
            const res = await fetch(targetUrl, { cache: 'no-store' });
            if (!res.ok) throw new Error('音源返回 HTTP ' + res.status);
            const ct = (res.headers.get('content-type') || '').toLowerCase();
            const data = await res.arrayBuffer();
            if (!data.byteLength) throw new Error('音源返回了空内容');
            if (ct.includes('text/html') || ct.includes('application/json')) {
                throw new Error('音源返回的不是音频（' + ct + '）');
            }
            try {
                // decodeAudioData 会 detach 传入的 buffer，失败后无法复用，先复制一份。
                return await spatialCtx.decodeAudioData(data.slice(0));
            } catch (_) {
                throw new Error('这首的音源格式浏览器无法解码（' + (ct || '未知类型') + '）');
            }
        };
        spatialBufferPromise = (async () => {
            let buffer;
            try {
                buffer = await fetchAndDecode(finalUrl);
            } catch (err) {
                // 加防缓存参数偶尔会踩到音源的签名校验，退回原始地址再试一次。
                if (finalUrl === rawUrl) throw err;
                buffer = await fetchAndDecode(rawUrl);
            }
            spatialBuffer = buffer;
            spatialBufferUrl = finalUrl;
            spatialBufferRawUrl = rawUrl;
            return buffer;
        })();
        try {
            return await spatialBufferPromise;
        } finally {
            if (spatialBufferPromise && spatialBufferPromiseUrl === finalUrl) spatialBufferPromise = null;
        }
    }

    // 记住哪些歌走过普通播放，避免每次播放都重试、反复弹提示。
    const spatialFallbackTag = new Set();
    function spatialKey() {
        if (!currentSong) return '';
        return String(currentSong.id || '') + '|' + (currentSong.name || '');
    }

    // 3D 走不通时，把声音交还主播放器，歌词/进度照常，并把音质选择拨回「标准」，
    // 免得界面还挂着 3D 却其实是普通声。
    function fallbackToPlainPlayback(reason, detail, failedUrl) {
        // 3D 失败也算一次播放诊断：记下是哪条音源、什么技术原因把 3D 拖垮的。
        const diagSong = currentSong;
        const diagQuality = currentQuality;
        const diagUrl = failedUrl || currentPlayUrl || (currentSong && currentSong.url) || '';
        const diagHosts = diagUrl ? [hostLabel(diagUrl)] : [];
        stopSpatialBuffer();
        stopSpatialStreamPlayback();
        disconnectSpatialStream();
        audio.muted = false;
        if (spatialCtx && spatialMaster) {
            const t = spatialCtx.currentTime;
            spatialMaster.gain.cancelScheduledValues(t);
            spatialMaster.gain.setTargetAtTime(0, t, 0.03);
        }
        const key = spatialKey();
        if (key) spatialFallbackTag.add(key);
        try { applySpatialState(false); } catch (_) {}
        try {
            currentQuality = 'standard';
            refreshQualityUI();
        } catch (_) {}
        const shortReason = reason || '这首不支持 3D 环绕，已用普通音质继续播放';
        try {
            recordPlayDiag('3d-fallback', diagSong, diagQuality, '3D 环绕', lastPlayStartedAt,
                [shortReason, detail ? ('技术细节：' + String(detail).slice(0, 120)) : ''].filter(Boolean),
                diagHosts);
        } catch (_) {}
        showToast(shortReason);
    }

    async function syncSpatialPlayback() {
        if (!spatialEnabled) return;
        if (!ensureSpatialGraph()) return;
        if (audio.paused) return;
        const raw = currentPlayUrl || (currentSong && currentSong.url);
        if (!raw) return;
        if (spatialFallbackTag.has(spatialKey())) return;
        const token = ++spatialSyncToken;
        try {
            const streamOk = await startSpatialStream();
            if (token !== spatialSyncToken || !spatialEnabled || audio.paused) return;
            if (streamOk) return;
            await loadSpatialBuffer(raw);
            if (token !== spatialSyncToken || !spatialEnabled || audio.paused) return;
            startSpatialBuffer(audio.currentTime);
        } catch (err) {
            if (token !== spatialSyncToken) return;
            try { console.warn('[3D]', err); } catch (_) {}
            fallbackToPlainPlayback('这首的音源不支持 3D 环绕，已切回普通播放', (err && (err.message || err)) || '', raw);
        }
    }

    function setSpatialMode(on, silent) {
        if (on && !ensureSpatialGraph()) return false;
        // 用户再次手动开启 3D 时，清掉之前「这首不支持」的记忆，重新试一次。
        if (on) { try { spatialFallbackTag.clear(); } catch (_) {} }
        applySpatialState(on);
        if (on) {
            audio.muted = false;
            if (!silent) showToast('3D 环绕已开启：声源会绕头 360° 旋转，建议戴耳机…');
            syncSpatialPlayback();
        } else {
            stopSpatialBuffer();
            stopSpatialStreamPlayback();
            disconnectSpatialStream();
            audio.muted = false;
            if (!silent) showToast('3D 环绕已关闭');
        }
        return true;
    }

    function toggleSpatial(e) {
        if (e) e.stopPropagation();
        setSpatialMode(!spatialEnabled, false);
    }

    async function playWithSpatial() {
        if (spatialEnabled) {
            ensureSpatialGraph();
            audio.muted = false;
            if (spatialCtx && spatialCtx.state === 'suspended') spatialCtx.resume().catch(() => {});
            // 上一首若因为不支持 3D 被静音，这里把主增益放回来，避免这首又没声。
            if (spatialCtx && spatialMaster) {
                const t = spatialCtx.currentTime;
                spatialMaster.gain.cancelScheduledValues(t);
                spatialMaster.gain.setTargetAtTime(Math.max(0, Math.min(1, audio.volume)), t, 0.04);
            }
        }
        const p = audio.play();
        if (spatialEnabled) {
            p.then(() => syncSpatialPlayback()).catch(() => {});
        }
        return p;
    }

    function setAudioSource(url) {
        audio.src = url;
        try { audio.load(); } catch (_) {}
    }

    // 音源倒换：单个地址最多等 9 秒，卡住就主动放弃换下一家，
    // 不然一个半死的音源会把整首歌吊在 00:00 不动。
    // 整首歌的换源总时长封顶 20 秒：慢音源再多也不能无限拖。
    const AUDIO_LOAD_TIMEOUT = 9000;
    const AUDIO_SWITCH_BUDGET = 20000;

    function describeAudioError(e) {
        const name = String((e && e.name) || '');
        const message = String((e && e.message) || '').trim();
        if (/超时|timeout/i.test(message)) return '加载超时';
        if (name === 'NotSupportedError') return '格式不支持';
        if (name === 'NetworkError') return '网络错误';
        if (name === 'NotAllowedError') return '系统拦截了自动播放';
        if (name === 'EncodingError') return '解码失败';
        return message || '播放失败';
    }

    function playCandidate(url, timeoutMs) {
        const wait = Math.max(1500, Math.min(AUDIO_LOAD_TIMEOUT, timeoutMs || AUDIO_LOAD_TIMEOUT));
        return new Promise((resolve, reject) => {
            let settled = false;
            const timer = setTimeout(() => {
                if (settled) return;
                settled = true;
                try { audio.pause(); } catch (_) {}
                reject(new Error('加载超时'));
            }, wait);
            try {
                setAudioSource(url);
                audio.playbackRate = getCurrentSpeed();
            } catch (e) {
                clearTimeout(timer);
                reject(e);
                return;
            }
            playWithSpatial().then(() => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                resolve();
            }, e => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                reject(e);
            });
        });
    }

    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            if (!currentSong) return;
            showToast('重新换源：' + currentSong.name);
            playSong(currentSong, true);
        });
    }

    if (statusRetryBtn) {
        statusRetryBtn.addEventListener('click', () => {
            if (!currentSong) return;
            showToast('重新换源：' + currentSong.name);
            playSong(currentSong, true);
        });
    }

    if (statusNextBtn) {
        statusNextBtn.addEventListener('click', () => {
            showStatusActions(false);
            playNextTrack();
        });
    }

    if (statusCopyBtn) {
        statusCopyBtn.addEventListener('click', copyPlayDiag);
    }

    if (spatialBtn) spatialBtn.addEventListener('click', toggleSpatial);
    if (fsSpatialBtn) fsSpatialBtn.addEventListener('click', toggleSpatial);
    if (spatialEnabled) {
        try { buildSpatialGraph(); } catch (_) { spatialEnabled = false; }
    }
    updateSpatialUI();

    // ============ ★ 歌词自动滚动控制 ============
    // 用户滑动歌词后，宽限期内不自动归位，避免和用户交互打架
    const LYRIC_USER_SCROLL_GRACE_MS = 3000;
    let lastLyricUserScrollTs = 0;
    let lyricAutoScrollTimer = null;

    function onLyricUserScroll() {
        lastLyricUserScrollTs = Date.now();
        // 每次滑动都重置 timer，宽限期最后时刻才归位
        if (lyricAutoScrollTimer) clearTimeout(lyricAutoScrollTimer);
        lyricAutoScrollTimer = setTimeout(() => {
            autoScrollToCurrentLyric();
        }, LYRIC_USER_SCROLL_GRACE_MS);
    }

    function autoScrollToCurrentLyric() {
        if (currentLyricIdx < 0) return;
        const lines = fsLyricInner.querySelectorAll('.lyric-line');
        const target = lines[currentLyricIdx];
        if (!target) return;
        const offset = target.offsetTop - fsLyric.clientHeight / 2 + target.offsetHeight / 2;
        fsLyric.scrollTo({ top: offset, behavior: 'smooth' });
    }

    function resetLyricScrollControl() {
        lastLyricUserScrollTs = 0;
        if (lyricAutoScrollTimer) {
            clearTimeout(lyricAutoScrollTimer);
            lyricAutoScrollTimer = null;
        }
    }

    // 监听用户滚动意图：鼠标滚轮 + 手指滑动
    // 不监听 touchstart/pointerdown，因为那可能只是点击歌词行跳转
    ['wheel', 'touchmove'].forEach(evt => {
        fsLyric.addEventListener(evt, onLyricUserScroll, { passive: true });
    });

    // ★ 判断是否是无害的中断错误
    function isAbortError(e) {
        if (!e) return false;
        if (e.name === 'AbortError') return true;
        const msg = String(e.message || '');
        return msg.includes('interrupted');
    }

    // ============ Toast ============
    let toastTimer = null;
    function showToast(msg, isError, actionLabel, actionFn, duration) {
        toastEl.textContent = msg;
        toastEl.classList.toggle('error', !!isError);
        if (actionLabel && actionFn) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'toast-action';
            btn.textContent = actionLabel;
            btn.addEventListener('click', () => {
                toastEl.classList.remove('show');
                actionFn();
            });
            toastEl.appendChild(btn);
            toastEl.classList.add('has-action');
        } else {
            toastEl.classList.remove('has-action');
        }
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration || 2400);
    }

    // ============ 播放诊断 ============
    // 每次播放（成功/失败）都往程序目录 data/logs/play-diagnose.log 追加一行；
    // 只记域名和路径头，不记带签名的完整参数。
    function hostLabel(url) {
        try {
            const u = new URL(String(url));
            return u.host + u.pathname.slice(0, 48);
        } catch (e) {
            return String(url || '').slice(0, 80);
        }
    }

    function recordPlayDiag(result, song, quality, source, startedAt, reasons, hosts) {
        try {
            const diag = {
                time: new Date().toLocaleString('zh-CN', { hour12: false }),
                result,
                song: (song && song.name) || '',
                songId: song && song.id != null ? String(song.id) : '',
                quality,
                source: source || '',
                elapsedMs: Math.max(0, Date.now() - (startedAt || Date.now())),
                reasons: (reasons || []).slice(-6),
                hosts: (hosts || []).slice(0, 8)
            };
            window.__lastPlayDiag = diag;
            if (result === '3d-fallback') window.__lastSpatialDiag = diag;
            if (window.electronAPI && window.electronAPI.playLog) {
                Promise.resolve(window.electronAPI.playLog(diag)).catch(() => {});
            }
        } catch (e) {}
    }

    function buildDiagText() {
        const d = window.__lastPlayDiag;
        if (!d) return '听澜播放诊断：暂无记录';
        const badge = document.getElementById('versionBadge');
        const lines = [
            '听澜播放诊断',
            '版本：' + (VERSION_LOG[0] ? VERSION_LOG[0][0] : '') + (badge ? ' ' + badge.textContent.trim() : ''),
            '时间：' + d.time,
            '歌曲：' + d.song + '（id ' + d.songId + '）',
            '音质：' + d.quality,
            '结果：' + (d.result === 'ok' ? '播放成功' : (d.result === '3d-fallback' ? '3D 环绕不可用，已退回普通播放' : '播放失败')),
            '用时：' + (Math.round(d.elapsedMs / 100) / 10) + ' 秒'
        ];
        if (d.source) lines.push('实际音源：' + d.source);
        if (d.hosts && d.hosts.length) lines.push('候选地址：' + d.hosts.join(' | '));
        if (d.reasons && d.reasons.length) lines.push('失败原因：' + d.reasons.join('；'));
        const sd = window.__lastSpatialDiag;
        if (sd && d.result !== '3d-fallback') {
            lines.push('');
            lines.push('最近一次 3D 环绕失败：' + sd.time + ' · ' + sd.song + '（音质 ' + sd.quality + '）');
            if (sd.hosts && sd.hosts.length) lines.push('音源：' + sd.hosts.join(' | '));
            if (sd.reasons && sd.reasons.length) lines.push('原因：' + sd.reasons.join('；'));
        }
        lines.push('日志文件：data/logs/play-diagnose.log（每次播放自动追加一行）');
        return lines.join('\n');
    }

    async function copyPlayDiag() {
        const text = buildDiagText();
        try {
            if (window.electronAPI && window.electronAPI.copyText) {
                const r = await window.electronAPI.copyText(text);
                if (!r || !r.ok) throw new Error((r && r.error) || '复制失败');
            } else {
                await navigator.clipboard.writeText(text);
            }
            showToast('诊断已复制，可直接粘贴发我');
        } catch (e) {
            showToast('复制失败，日志在 data/logs/play-diagnose.log', true);
        }
    }

    async function refreshDiagInfo() {
        if (!diagPath) return;
        const api = window.electronAPI;
        if (!api || !api.diagInfo) {
            diagPath.textContent = '当前环境不支持日志面板';
            return;
        }
        try {
            const r = await api.diagInfo();
            if (!r || r.error) throw new Error((r && r.error) || '读取失败');
            const size = Number(r.size) || 0;
            const sizeText = size ? (size >= 1024 * 1024 ? (Math.round(size / 1024 / 1024 * 10) / 10) + ' MB' : Math.max(1, Math.round(size / 1024)) + ' KB') : '暂无日志';
            if (diagPath) diagPath.textContent = (r.path || 'data/logs/play-diagnose.log') + '（' + sizeText + '）';
            if (diagBadge) diagBadge.textContent = size ? sizeText : '自动记录';
        } catch (e) {
            if (diagPath) diagPath.textContent = 'data/logs/play-diagnose.log（读取失败）';
        }
    }

    function resetClearDiagBtn() {
        if (!clearDiagBtn) return;
        clearDiagBtn.textContent = '清空日志';
        clearDiagBtn.dataset.armed = '0';
    }

    async function openDiagFolder() {
        const api = window.electronAPI;
        if (!api || !api.openLogFolder) {
            showToast('当前环境不支持打开日志文件夹', true);
            return;
        }
        try {
            const r = await api.openLogFolder();
            if (r && r.error) throw new Error(r.error);
            showToast('已打开日志文件夹');
        } catch (e) {
            showToast('打不开日志文件夹：' + ((e && e.message) || '未知原因'), true);
        }
    }

    async function clearDiagLog() {
        if (!clearDiagBtn) return;
        if (clearDiagBtn.dataset.armed !== '1') {
            clearDiagBtn.dataset.armed = '1';
            clearDiagBtn.textContent = '再点一次清空';
            showToast('再点一次「再点一次清空」确认；只删日志，不影响歌单');
            setTimeout(() => { if (clearDiagBtn.dataset.armed === '1') resetClearDiagBtn(); }, 4000);
            return;
        }
        resetClearDiagBtn();
        const api = window.electronAPI;
        if (!api || !api.clearPlayLog) {
            showToast('当前环境不支持清空日志', true);
            return;
        }
        try {
            const r = await api.clearPlayLog();
            if (r && r.error) throw new Error(r.error);
            try { window.__lastSpatialDiag = null; } catch (_) {}
            showToast('日志已清空');
            refreshDiagInfo();
        } catch (e) {
            showToast('清空失败：' + ((e && e.message) || '日志可能正被占用'), true);
        }
    }

    // ============ 工具 ============
    function getQuality() { return currentQuality === 'spatial' ? 'lossless' : currentQuality; }

    function showStatusActions(show) {
        if (!statusActions) return;
        statusActions.hidden = !show;
        if (statusRow) statusRow.classList.toggle('alert', !!show);
    }

    function setStatus(msg, isError = false) {
        if (!isError) showStatusActions(false);
        statusEl.textContent = msg;
        statusEl.classList.toggle('error', !!isError);
    }

    function escapeHtml(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }

    // 只接受数字 ID，避免把第三方返回值直接拼进 data-* 属性或 CSS 选择器。
    function normalizeSongId(id) {
        // 三个来源的 ID 形态不同：纯数字、字母数字、哈希串，统一按宽松规则放行。
        const value = String(id == null ? '' : id).trim();
        return /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(value) ? value : '';
    }

    function sanitizeText(value, max) {
        return String(value == null ? '' : value)
            .replace(/[\u0000-\u001f\u007f]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, max || 200);
    }

    // 封面/背景只接受公网 http(s)，拒绝 file/data/javascript 和本机/内网地址。
    function safeImageUrl(url) {
        const raw = String(url == null ? '' : url).trim();
        if (!raw) return '';
        try {
            const u = new URL(raw);
            if (u.protocol === 'http:') u.protocol = 'https:';
            if (u.protocol !== 'https:' || !u.hostname || u.username || u.password) return '';
            if (u.href.length > 2048) return '';
            const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, '');
            if (host === '::1' || host === '::' || host.startsWith('::ffff:')) return '';
            if (/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/.test(host)) return '';
            return u.href;
        } catch (e) {
            return '';
        }
    }

    function bindImageFallback(img) {
        if (!img) return;
        img.addEventListener('error', () => { img.style.display = 'none'; }, { once: true });
    }

    function sanitizeStoredSong(raw) {
        if (!raw || typeof raw !== 'object') return null;
        const id = normalizeSongId(raw.id);
        if (!id) return null;
        return {
            id,
            name: sanitizeText(raw.name, 160) || '未知歌曲',
            artist: sanitizeText(raw.artist, 120) || '未知',
            album: sanitizeText(raw.album || (raw.al && raw.al.name), 160),
            dt: Number.isFinite(Number(raw.dt)) ? Number(raw.dt) : 0,
            cover: safeImageUrl(raw.cover),
            fee: Number(raw.fee) === 1 || Number(raw.fee) === 4 ? Number(raw.fee) : 0,
            addedAt: Number(raw.addedAt) || 0,
            playedAt: Number(raw.playedAt) || 0
        };
    }

    function formatBytes(bytes) {
        const value = Math.max(0, Number(bytes) || 0);
        if (value < 1024) return value + ' B';
        if (value < 1024 * 1024) return (value / 1024).toFixed(1) + ' KB';
        if (value < 1024 * 1024 * 1024) return (value / 1024 / 1024).toFixed(1) + ' MB';
        return (value / 1024 / 1024 / 1024).toFixed(2) + ' GB';
    }

    function formatSpeed(bytesPerSecond) {
        const value = Math.max(0, Number(bytesPerSecond) || 0);
        if (value < 1) return '';
        return formatBytes(value) + '/s';
    }

    function formatTime(sec) {
        if (!isFinite(sec) || sec < 0) return '00:00';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function formatPlayCount(n) {
        if (n >= 100000000) return (n / 100000000).toFixed(1) + '亿';
        if (n >= 10000) return (n / 10000).toFixed(1) + '万';
        return String(n);
    }

    function coverUrl(url, size) {
        const safe = safeImageUrl(url);
        if (!safe) return '';
        const sep = safe.includes('?') ? '&' : '?';
        return safe + sep + 'param=' + size + 'y' + size;
    }

    function sanitizeFilename(name) {
        let s = String(name || 'music')
            .normalize('NFKC')
            .replace(/[\u0000-\u001f\u007f<>:"/\\|?*]/g, '_')
            .replace(/\s+/g, ' ')
            .trim()
            .replace(/[. ]+$/g, '');
        if (!s) s = 'music';
        if (!/\.(mp3|wav|flac|m4a|aac|ogg)$/i.test(s)) s += '.mp3';
        if (s.length > 160) s = s.slice(0, 156) + '.mp3';
        return s;
    }

    // ============ 音量 & 静音 ============
    function updateVolIcon() {
        const v = audio.volume;
        let state = 'high';
        if (v <= 0.001) state = 'mute';
        else if (v < 0.5) state = 'low';
        volBtn.dataset.volState = state;
        fsVolBtn.dataset.volState = state;
        if (volPopoverMute) volPopoverMute.dataset.volState = state;
    }

    function applyVolume(pct) {
        pct = Math.max(0, Math.min(100, Number(pct) || 0));
        audio.volume = pct / 100;
        if (spatialMaster) {
            const target = spatialEnabled ? pct / 100 : 0;
            spatialMaster.gain.setTargetAtTime(target, spatialCtx.currentTime, 0.04);
        }
        if (pct > 0) {
            lastVolume = pct;
            try { localStorage.setItem('tl_volume', String(pct)); } catch (e) {}
        }

        volumeBar.value = pct;
        volumeBar.style.setProperty('--vol-pct', pct + '%');
        fsVolumeBar.value = pct;
        fsVolumeBar.style.setProperty('--vol-pct', pct + '%');
        if (volPopoverBar) {
            volPopoverBar.value = pct;
            volPopoverBar.style.setProperty('--vol-pct', pct + '%');
        }
        if (volPopoverPct) volPopoverPct.textContent = pct + '%';
        updateVolIcon();
    }

    function toggleMute() {
        const currentPct = Math.round(audio.volume * 100);
        if (currentPct <= 0) {
            const restore = lastVolume > 0 ? lastVolume : 100;
            applyVolume(restore);
            showToast(`已恢复音量 ${restore}%`);
        } else {
            lastVolume = currentPct;
            applyVolume(0);
            showToast('已静音');
        }
    }
    // 窄屏没有横向滑条的空间：点喇叭先弹出音量浮层，静音放在浮层里
    function isNarrowLayout() {
        return window.matchMedia('(max-width: 760px)').matches;
    }
    function setVolPopover(open) {
        if (!volPopover) return;
        volumeWrap.classList.toggle('open', open);
        volBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    volBtn.addEventListener('click', e => {
        e.stopPropagation();
        if (isNarrowLayout()) { setVolPopover(!volumeWrap.classList.contains('open')); return; }
        toggleMute();
    });
    fsVolBtn.addEventListener('click', e => { e.stopPropagation(); toggleMute(); });
    if (volPopover) {
        volPopover.addEventListener('click', e => e.stopPropagation());
        if (volPopoverMute) volPopoverMute.addEventListener('click', e => { e.stopPropagation(); toggleMute(); });
        document.addEventListener('click', () => { if (volumeWrap.classList.contains('open')) setVolPopover(false); });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && volumeWrap.classList.contains('open')) { setVolPopover(false); }
        });
    }
    applyVolume(savedVolume);

    // ============ 窄屏滚动时播放条自动让位 ============
    // 手机高度下播放条会压住「为你推荐」那排卡片；往上翻内容时把它挪到导航栏后面，
    // 滚动停下 0.9 秒再回来，这样不用一边滚一边躲一个挡板。
    const mainScroller = document.querySelector('.main');
    const playerBar = document.querySelector('.player');
    let barHideTimer = null;
    let lastScrollTop = 0;
    function isScrollingDown(top) { return top > lastScrollTop + 6; }
    function isScrollingUp(top) { return top < lastScrollTop - 6; }
    if (mainScroller && playerBar) {
        mainScroller.addEventListener('scroll', () => {
            if (!isNarrowLayout()) {
                playerBar.classList.remove('bar-retracted');
                return;
            }
            const top = mainScroller.scrollTop;
            if (top < 24) {
                playerBar.classList.remove('bar-retracted');
            } else if (isScrollingDown(top)) {
                playerBar.classList.add('bar-retracted');
            } else if (isScrollingUp(top)) {
                playerBar.classList.remove('bar-retracted');
            }
            lastScrollTop = top;
            clearTimeout(barHideTimer);
            barHideTimer = setTimeout(() => playerBar.classList.remove('bar-retracted'), 900);
        }, { passive: true });
    }

    // ============ 音质下拉 ============
    function openQualityMenu() {
        qualityMenu.classList.add('show');
        qualityBtn.classList.add('open');
        qualityBtn.setAttribute('aria-expanded', 'true');
    }
    function closeQualityMenu() {
        qualityMenu.classList.remove('show');
        qualityBtn.classList.remove('open');
        qualityBtn.setAttribute('aria-expanded', 'false');
    }
    qualityBtn.addEventListener('click', e => {
        e.stopPropagation();
        if (qualityMenu.classList.contains('show')) closeQualityMenu();
        else openQualityMenu();
    });

    function applyQuality(value, labelText) {
        if (value === 'spatial') {
            if (!setSpatialMode(true, true)) {
                value = 'standard';
                labelText = '标准';
            }
        } else if (spatialEnabled) {
            setSpatialMode(false, true);
        }
        currentQuality = value;
        labelText = value === 'spatial' ? '3D 环绕' : labelText;
        qualityLabel.textContent = labelText;
        fsQualityBtn.textContent = labelText;
        qualityMenu.querySelectorAll('.quality-option').forEach(o => o.classList.toggle('active', o.dataset.value === value));
        fsQualityMenu.querySelectorAll('.fs-select-option').forEach(o => o.classList.toggle('active', o.dataset.value === value));

        if (currentSong) {
            const wasPlaying = !audio.paused;
            const t = audio.currentTime || 0;
            playSong(currentSong, true).then(() => {
                if (t > 0 && isFinite(audio.duration)) {
                    try { audio.currentTime = Math.min(t, audio.duration - 0.5); } catch (_) {}
                }
                if (!wasPlaying) audio.pause();
            });
        }
    }

    qualityMenu.querySelectorAll('.quality-option').forEach(opt => {
        opt.addEventListener('click', e => {
            e.stopPropagation();
            closeQualityMenu();
            applyQuality(opt.dataset.value, opt.textContent);
        });
    });
    document.addEventListener('click', e => {
        if (!qualityDropdown.contains(e.target)) closeQualityMenu();
    });

    // ============ 全屏音质下拉 ============
    // 下载浮层在底部，全屏下拉展开时会把菜单下半截挡住；下拉期间临时收起浮层，关闭后恢复。
    let trayHiddenForFsMenu = false;
    function syncFsMenuTray() {
        if (!downloadTray) return;
        const menuOpen = fsQualityMenu.classList.contains('show') || fsSpeedMenu.classList.contains('show');
        if (menuOpen) {
            if (!downloadTray.hidden) {
                trayHiddenForFsMenu = true;
                downloadTray.hidden = true;
            }
        } else if (trayHiddenForFsMenu) {
            trayHiddenForFsMenu = false;
            downloadTray.hidden = false;
        }
    }

    function toggleFsMenu(btn, menu) {
        const isOpen = menu.classList.contains('show');
        fsSpeedMenu.classList.remove('show');
        fsQualityMenu.classList.remove('show');
        fsSpeedBtn.classList.remove('open');
        fsQualityBtn.classList.remove('open');
        if (!isOpen) {
            menu.classList.add('show');
            btn.classList.add('open');
        }
        syncFsMenuTray();
    }
    fsQualityBtn.addEventListener('click', e => {
        e.stopPropagation();
        toggleFsMenu(fsQualityBtn, fsQualityMenu);
    });
    fsQualityMenu.querySelectorAll('.fs-select-option').forEach(opt => {
        opt.addEventListener('click', e => {
            e.stopPropagation();
            fsQualityMenu.classList.remove('show');
            fsQualityBtn.classList.remove('open');
            syncFsMenuTray();
            applyQuality(opt.dataset.value, opt.textContent);
        });
    });

    function refreshQualityUI() {
        const isSpatial = currentQuality === 'spatial';
        const label = isSpatial ? '3D 环绕' : '标准';
        qualityLabel.textContent = label;
        fsQualityBtn.textContent = label;
        qualityMenu.querySelectorAll('.quality-option').forEach(o => o.classList.toggle('active', o.dataset.value === currentQuality));
        fsQualityMenu.querySelectorAll('.fs-select-option').forEach(o => o.classList.toggle('active', o.dataset.value === currentQuality));
    }
    if (currentQuality === 'spatial') refreshQualityUI();

    // ============ 全屏倍速 ============
    const SPEED_TIPS = { '0.5': '0.5x', '0.75': '0.75x', '1': '1.0x', '1.25': '1.25x', '1.5': '1.5x', '2': '2.0x' };

    function applySpeed(speed) {
        const num = Number(speed) || 1;
        audio.playbackRate = num;
        fsSpeedBtn.textContent = SPEED_TIPS[String(num)] || (num + 'x');
        fsSpeedMenu.querySelectorAll('.fs-select-option').forEach(o => {
            o.classList.toggle('active', Number(o.dataset.speed) === num);
        });
    }

    function getCurrentSpeed() {
        const txt = (fsSpeedBtn.textContent || '1.0x').replace('x', '');
        const num = Number(txt);
        return isFinite(num) && num > 0 ? num : 1;
    }

    fsSpeedBtn.addEventListener('click', e => {
        e.stopPropagation();
        toggleFsMenu(fsSpeedBtn, fsSpeedMenu);
    });
    fsSpeedMenu.querySelectorAll('.fs-select-option').forEach(opt => {
        opt.addEventListener('click', e => {
            e.stopPropagation();
            fsSpeedMenu.classList.remove('show');
            fsSpeedBtn.classList.remove('open');
            syncFsMenuTray();
            applySpeed(opt.dataset.speed);
            showToast('倍速 ' + fsSpeedBtn.textContent);
        });
    });

    document.addEventListener('click', e => {
        if (!fsSpeedWrap.contains(e.target)) {
            fsSpeedMenu.classList.remove('show');
            fsSpeedBtn.classList.remove('open');
        }
        if (!fsQualityWrap.contains(e.target)) {
            fsQualityMenu.classList.remove('show');
            fsQualityBtn.classList.remove('open');
        }
        syncFsMenuTray();
    });

    // ============ 缓存 & API ============
    function cacheKey(song, quality, isVip) {
        const id = String(song && song.id != null ? song.id : song);
        const source = migrateSource(song && song.source) || 'a';
        return `${source}_${id}_${isVip ? quality : 'guest'}`;
    }
    function getCached(key) {
        const entry = urlCache.get(key);
        if (!entry) return null;
        if (Date.now() - entry.ts > CACHE_TTL) {
            urlCache.delete(key);
            return null;
        }
        return entry;
    }
    function invalidateCache(song) {
        const isVip = song.fee === 1 || song.fee === 4;
        urlCache.delete(cacheKey(song, getQuality(), isVip));
    }

    async function fetchVipUrl(id) {
        // 直接拼一条会员音源地址，能不能播由 audio 元素决定；
        // 失败后由 resolveSongUrl 的外链候选和 audioFallbacks 继续兜底。
        const base = (window.MusicAPI && window.MusicAPI.config && window.MusicAPI.config.meting) || '';
        if (!base) return { url: '', reserve: '', reason: '未配置音源' };
        return {
            url: base + '?server=' + ((window.tinglanSources && window.tinglanSources.servers && window.tinglanSources.servers.a) || '') + '&type=url&id=' + encodeURIComponent(id),
            reserve: '',
            reason: ''
        };
    }

    async function resolveSongUrl(song) {
        const isVip = song.fee === 1 || song.fee === 4;
        const quality = getQuality();

        let candidates = [];
        try {
            candidates = await window.MusicAPI.audioCandidates(song, quality);
        } catch (e) {
            candidates = [];
        }
        if (!candidates.length) {
            return { url: null, candidates: [], isVip, reason: '音源适配层没有返回地址' };
        }
        return {
            url: candidates[0].url,
            candidates: candidates,
            isVip,
            fromCache: false,
            reason: ''
        };
    }

    // ============ 歌词 ============
    function isMetaLine(text) {
        if (!text) return false;
        if (!/[:：]/.test(text)) return false;
        const metaKeywords = /(作词|作曲|编曲|制作人|混音|母带|录音|配唱|监制|出品|统筹|企划|宣发|营销|封面|美术|摄影|设计|和声|合声|配器|吉他手|吉他|贝斯手|贝斯|鼓手|鼓|键盘手|弦乐|打击乐|指导|编写|Music|Recording|Mixing|Mastering|Vocal|Producer|Engineer|Publisher|Executive|Arranger|Composer|Lyricist|Guitar|Bass|Drum|Keyboard|String|Backing|OP|SP|曲|词)/i;
        return metaKeywords.test(text);
    }

    function parseLrc(lrcText) {
        if (!lrcText) return [];
        const lines = lrcText.split('\n');
        const result = [];
        const timeRe = /\[(\d{1,2}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
        for (const line of lines) {
            const text = line.replace(timeRe, '').trim();
            if (isMetaLine(text)) continue;
            let m;
            timeRe.lastIndex = 0;
            while ((m = timeRe.exec(line)) !== null) {
                const min = parseInt(m[1], 10);
                const sec = parseInt(m[2], 10);
                const ms = m[3] ? parseInt(m[3].padEnd(3, '0'), 10) : 0;
                result.push({ time: min * 60 + sec + ms / 1000, text });
            }
        }
        result.sort((a, b) => a.time - b.time);
        return result;
    }

    function parseLrcMap(lrcText) {
        const map = new Map();
        if (!lrcText) return map;
        const timeRe = /\[(\d{1,2}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
        for (const line of lrcText.split('\n')) {
            const text = line.replace(timeRe, '').trim();
            if (!text) continue;
            if (isMetaLine(text)) continue;
            let m;
            timeRe.lastIndex = 0;
            while ((m = timeRe.exec(line)) !== null) {
                const min = parseInt(m[1], 10);
                const sec = parseInt(m[2], 10);
                const ms = m[3] ? parseInt(m[3].padEnd(3, '0'), 10) : 0;
                map.set(min * 60 + sec + ms / 1000, text);
            }
        }
        return map;
    }

    async function fetchLyric(song) {
        try {
            return await window.MusicAPI.lyric(song);
        } catch (e) {
            return { lrc: '', tlyric: '' };
        }
    }

    function clearLyricState() {
        parsedLyric = [];
        currentLyricIdx = -1;
        fsLyricInner.innerHTML = '<div class="lyric-line no-lyric">正在加载歌词...</div>';
        fsLyric.scrollTop = 0;
        resetLyricScrollControl();
        pushDesktopLyric();
    }

    function renderLyric(lrcText, tlyricText) {
        parsedLyric = parseLrc(lrcText);
        const tMap = parseLrcMap(tlyricText);
        currentLyricIdx = -1;
        fsLyricInner.innerHTML = '';
        fsLyric.scrollTop = 0;
        resetLyricScrollControl();

        if (!parsedLyric.length) {
            const el = document.createElement('div');
            el.className = 'lyric-line no-lyric';
            el.textContent = '暂无歌词';
            fsLyricInner.appendChild(el);
            return;
        }

        parsedLyric.forEach(line => {
            let trans = tMap.get(line.time);
            if (!trans) {
                for (const [t, txt] of tMap) {
                    if (Math.abs(t - line.time) < 0.3) { trans = txt; break; }
                }
            }
            line.translation = trans || '';
        });

        parsedLyric.forEach((line, idx) => {
            const el = document.createElement('div');
            el.className = 'lyric-line';
            el.dataset.idx = idx;

            const textEl = document.createElement('div');
            textEl.className = 'lyric-text';
            textEl.textContent = line.text || '♪';
            el.appendChild(textEl);

            if (line.translation) {
                const transEl = document.createElement('div');
                transEl.className = 'lyric-translation';
                transEl.textContent = line.translation;
                el.appendChild(transEl);
            }

            el.addEventListener('click', () => {
                if (audio && isFinite(audio.duration)) {
                    // ★ 用户主动点击跳转 → 清除宽限，让高亮更新时立刻归位
                    resetLyricScrollControl();
                    const offset = Math.max(-5, Math.min(5, Number(appearance.lyricOffset) || 0));
                    audio.currentTime = Math.max(0, Math.min(audio.duration, line.time - offset));
                }
            });
            fsLyricInner.appendChild(el);
        });
        pushDesktopLyric();
    }

    function updateLyricHighlight() {
        if (!parsedLyric.length) return;
        if (!audio || !isFinite(audio.currentTime)) return;
        const offset = Math.max(-5, Math.min(5, Number(appearance.lyricOffset) || 0));
        const t = audio.currentTime + 0.2 + offset;
        let idx = -1;
        for (let i = 0; i < parsedLyric.length; i++) {
            if (parsedLyric[i].time <= t) idx = i;
            else break;
        }
        if (idx === currentLyricIdx) return;
        currentLyricIdx = idx;
        const lines = fsLyricInner.querySelectorAll('.lyric-line');
        lines.forEach((el, i) => el.classList.toggle('active', i === idx));

        if (idx >= 0 && lines[idx]) {
            // ★ 关键：只有用户停止滚动超过宽限期后，才自动滚动归位
            const sinceUserScroll = Date.now() - lastLyricUserScrollTs;
            if (sinceUserScroll >= LYRIC_USER_SCROLL_GRACE_MS) {
                autoScrollToCurrentLyric();
            }
            // 否则：只更新高亮，不滚动
        }
        pushDesktopLyric();
    }

    // ============ UI 同步 ============
    function setPlayIcon(isPlaying) {
        playPauseBtn.classList.toggle('playing', isPlaying);
        fsPlayPauseBtn.classList.toggle('playing', isPlaying);
        pushDesktopLyric();
    }

    function updateNavButtons() {
        const hasList = currentList.length > 0;
        prevBtn.disabled = !hasList;
        fsPrevBtn.disabled = !hasList;
        nextBtn.disabled = !hasList;
        fsNextBtn.disabled = !hasList;
    }

    function isQueueSongCurrent(song) {
        if (!song || !currentSong) return false;
        if (String(song.id) !== String(currentSong.id)) return false;
        return !song.source || !currentSong.source || song.source === currentSong.source;
    }

    let queueCurrentBtnRaf = 0;
    let queueFilterQuery = '';

    // 空格分词；引号里的空格保留成短语；词前的 -（含全角/长横）标记为排除。
    function tokenizeQueueFilter(q) {
        const tokens = [];
        let buf = '';
        let quote = '';
        let exclude = false;
        let started = false;
        const flush = () => {
            const text = buf.trim();
            if (text) tokens.push({ text: text.toLowerCase(), exclude });
            buf = '';
            exclude = false;
            started = false;
        };
        for (let i = 0; i < q.length; i++) {
            const ch = q[i];
            if (quote) {
                const close = quote === '"'
                    ? (ch === '"' || ch === '\u201d')
                    : (ch === '\u201d' || ch === '"');
                if (close) quote = '';
                else buf += ch;
                continue;
            }
            if (/\s/.test(ch)) { flush(); continue; }
            if ((ch === '-' || ch === '\u2212' || ch === '\uff0d') && !buf && !started) {
                exclude = true;
                started = true;
                continue;
            }
            if (ch === '"' || ch === '\u201c') {
                quote = ch;
                started = true;
                continue;
            }
            buf += ch;
            started = true;
        }
        flush();
        return tokens;
    }

    function queueFilterSpec() {
        const includes = [];
        const excludes = [];
        tokenizeQueueFilter(queueFilterQuery).forEach(token => {
            (token.exclude ? excludes : includes).push(token.text);
        });
        return { includes, excludes };
    }

    function queueSongMatchesFilter(song) {
        const spec = queueFilterSpec();
        if (!spec.includes.length && !spec.excludes.length) return true;
        if (!song) return true;
        // 逐字段命中：带空格的短语必须完整出现在同一个字段里，不能跨栏拼出来。
        const fields = [song.name, song.artist, song.album, SOURCE_LABELS[song.source]]
            .filter(Boolean).map(value => String(value).toLowerCase());
        const hit = term => fields.some(field => field.indexOf(term) >= 0);
        return spec.includes.every(hit) && !spec.excludes.some(hit);
    }

    // 把命中的词包成 <mark>，其余照旧转义；多词重叠时先合并区间，避免嵌套出花。
    function highlightQueueMatch(text, terms) {
        const raw = String(text == null ? '' : text);
        if (!terms || !terms.length || !raw) return escapeHtml(raw);
        const lower = raw.toLowerCase();
        const ranges = [];
        terms.forEach(term => {
            if (!term) return;
            let from = 0;
            while (from <= lower.length) {
                const at = lower.indexOf(term, from);
                if (at < 0) break;
                ranges.push([at, at + term.length]);
                from = at + term.length;
            }
        });
        if (!ranges.length) return escapeHtml(raw);
        ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        const merged = [];
        ranges.forEach(range => {
            const last = merged[merged.length - 1];
            if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
            else merged.push(range);
        });
        let out = '';
        let pos = 0;
        merged.forEach(([start, end]) => {
            if (start > pos) out += escapeHtml(raw.slice(pos, start));
            out += `<mark class="queue-hit">${escapeHtml(raw.slice(start, end))}</mark>`;
            pos = end;
        });
        out += escapeHtml(raw.slice(pos));
        return out;
    }

    function syncQueueSearchClear() {
        if (!queueSearchClear) return;
        queueSearchClear.hidden = !(queueSearchInput && queueSearchInput.value.trim());
    }

    function setQueueFilter(value) {
        queueFilterQuery = String(value == null ? '' : value).trim();
        if (queueList) queueList.scrollTop = 0;
        syncQueueSearchClear();
        renderQueuePanel(false);
    }

    function clearQueueFilterAndFocus() {
        queueFilterQuery = '';
        if (queueList) queueList.scrollTop = 0;
        if (queueSearchInput) queueSearchInput.value = '';
        syncQueueSearchClear();
        renderQueuePanel(false);
        if (queueSearchInput) queueSearchInput.focus();
    }

    function updateQueueCurrentButton() {
        if (!queueCurrentBtn) return;
        if (!queueList || !queuePanel || queuePanel.hidden || !currentSong) {
            queueCurrentBtn.hidden = true;
            return;
        }
        const active = queueList.querySelector('.queue-item.is-current');
        if (!active) {
            queueCurrentBtn.hidden = true;
            return;
        }
        const listRect = queueList.getBoundingClientRect();
        const rowRect = active.getBoundingClientRect();
        // 当前这首露出大半就不打扰；被滚出视野或只剩一小截时，头部给一个「回到当前」。
        const visibleTop = Math.max(rowRect.top, listRect.top);
        const visibleBottom = Math.min(rowRect.bottom, listRect.bottom);
        const visibleRatio = rowRect.height > 0 ? Math.max(0, visibleBottom - visibleTop) / rowRect.height : 0;
        queueCurrentBtn.hidden = visibleRatio >= 0.55;
    }

    function scheduleQueueCurrentButton() {
        if (queueCurrentBtnRaf) return;
        queueCurrentBtnRaf = requestAnimationFrame(() => {
            queueCurrentBtnRaf = 0;
            updateQueueCurrentButton();
        });
    }

    function renderQueuePanel(scrollToCurrent) {
        if (!queuePanel || !queueList) return;
        // 刷新队列（切歌、换页、拖动重绘）时先记住滚动位置，别把正在看的位置弹回顶部。
        const keepScroll = queueList.scrollTop;
        queueList.innerHTML = '';
        const list = Array.isArray(currentList) ? currentList : [];
        const filterSpec = queueFilterSpec();
        const filtering = !!(filterSpec.includes.length || filterSpec.excludes.length);
        const filtered = list.filter(queueSongMatchesFilter);
        const currentIndex = list.findIndex(song => isQueueSongCurrent(song));
        const currentSong = currentIndex >= 0 ? list[currentIndex] : null;
        const currentFilteredOut = !!(filtering && currentSong && !queueSongMatchesFilter(currentSong));
        if (queueFilterNote) queueFilterNote.hidden = true;
        if (currentFilteredOut && queueFilterNote && queueFilterNoteText) {
            queueFilterNoteText.textContent = `当前播放「${currentSong.name || '未知歌曲'}」不在筛选结果里`;
            queueFilterNote.hidden = false;
        }
        if (queueCount) {
            queueCount.textContent = list.length
                ? (filtering ? `共 ${list.length} 首 · 筛出 ${filtered.length} 首` : `共 ${list.length} 首`)
                : '空';
        }
        if (queueFoot) queueFoot.hidden = !list.length;
        if (queueSearchWrap) queueSearchWrap.hidden = !list.length;
        if (queueFootTip) {
            queueFootTip.textContent = filtering
                ? '筛选时暂不支持拖动 · 清空筛选后恢复排序'
                : '拖动排序在当前列表记住 · 点歌直接切 · Alt+↑↓ 移动';
        }
        if (!list.length) {
            queueFilterQuery = '';
            if (queueSearchInput) queueSearchInput.value = '';
            syncQueueSearchClear();
            queueList.innerHTML = '<div class="queue-empty">还没有播放队列<br>先搜索、打开收藏或最近播放，点一首歌就会出现在这里</div>';
            if (queueCurrentBtn) queueCurrentBtn.hidden = true;
            if (queueResetOrderBtn) queueResetOrderBtn.hidden = true;
            return;
        }
        if (!filtered.length) {
            queueList.innerHTML = `<div class="queue-empty">队列里没有匹配「${escapeHtml(queueFilterQuery)}」的歌<br>换个歌名或歌手试试<br><button class="queue-empty-clear" type="button">清空筛选</button></div>`;
            if (queueCurrentBtn) queueCurrentBtn.hidden = true;
            updateQueueResetButton(list);
            return;
        }
        const entries = [];
        const matchTerms = filtering ? filterSpec.includes : [];
        list.forEach((song, index) => {
            if (queueSongMatchesFilter(song)) entries.push({ song, index });
        });
        entries.forEach(({ song, index }) => {
            const isCurrent = isQueueSongCurrent(song);
            const cover = coverUrl(song.cover, 100);
            const platform = SOURCE_LABELS[song.source] || '';
            const album = song.album || '';
            const baseHay = [song.name, song.artist, platform].filter(Boolean).join(' ').toLowerCase();
            // 只有“靠专辑才命中”的词才把专辑露出来，避免每行都多一截。
            const albumHit = !!(filtering && album && matchTerms.some(term => {
                const lowerAlbum = album.toLowerCase();
                return lowerAlbum.indexOf(term) >= 0 && baseHay.indexOf(term) < 0;
            }));
            const sub = [song.artist || '未知歌手', platform, albumHit ? `专辑：${album}` : '']
                .filter(Boolean).join(' · ');
            const row = document.createElement('button');
            row.type = 'button';
            row.className = 'queue-item' + (isCurrent ? ' is-current' : '');
            row.dataset.index = String(index);
            row.draggable = !filtering;
            row.title = filtering
                ? '筛选时先清空搜索框，再拖动排序'
                : '按住上下拖动可调整这次播放顺序（Alt+↑↓ 也可移动）';
            if (!filtering) row.setAttribute('aria-keyshortcuts', 'Alt+ArrowUp Alt+ArrowDown');
            if (isCurrent) row.setAttribute('aria-current', 'true');
            row.innerHTML = `
                <span class="queue-index">${isCurrent
                    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v4M9 10v8M14 6v12M19 11v7"/></svg>'
                    : (index + 1)}</span>
                <span class="queue-cover">${cover
                    ? `<img referrerpolicy="no-referrer" src="${escapeHtml(cover)}" alt="" draggable="false">`
                    : '♪'}</span>
                <span class="queue-meta">
                    <span class="queue-name">${highlightQueueMatch(song.name || '未知歌曲', matchTerms)}</span>
                    <span class="queue-sub">${highlightQueueMatch(sub, matchTerms)}</span>
                </span>
                ${isCurrent ? '<span class="queue-now">正在播放</span>' : ''}
            `;
            row.querySelectorAll('img').forEach(bindImageFallback);
            queueList.appendChild(row);
        });
        if (scrollToCurrent) {
            const active = queueList.querySelector('.queue-item.is-current');
            if (active) active.scrollIntoView({ block: 'nearest' });
        } else {
            queueList.scrollTop = Math.min(keepScroll, Math.max(0, queueList.scrollHeight - queueList.clientHeight));
        }
        updateQueueCurrentButton();
        updateQueueResetButton(list);
    }

    function openQueuePanel() {
        if (!queuePanel) return;
        queuePanel.hidden = false;
        if (queueBtn) {
            queueBtn.classList.add('active');
            queueBtn.setAttribute('aria-expanded', 'true');
        }
        renderQueuePanel(true);
    }

    function closeQueuePanel() {
        if (!queuePanel || queuePanel.hidden) return;
        queuePanel.hidden = true;
        queueFilterQuery = '';
        if (queueSearchInput) queueSearchInput.value = '';
        syncQueueSearchClear();
        if (queueBtn) {
            queueBtn.classList.remove('active');
            queueBtn.setAttribute('aria-expanded', 'false');
        }
    }

    function toggleQueuePanel() {
        if (queuePanel && !queuePanel.hidden) closeQueuePanel();
        else openQueuePanel();
    }

    function refreshQueuePanelIfOpen(scrollToCurrent) {
        if (queuePanel && !queuePanel.hidden) renderQueuePanel(!!scrollToCurrent);
    }

    // 拖动顺序按“搜索/收藏/历史 + 当前筛选”分开记，写在 data 目录的 localStorage 里；
    // 搜索每次重搜会清掉 search| 的旧顺序，收藏和最近播放重开仍保留。
    const STORAGE_QUEUE_ORDER = 'tl_queue_order_v1';
    const queueOrderStore = new Map();
    const QUEUE_ORDER_MAX = 12;
    const QUEUE_ORDER_ITEMS_MAX = 2000;

    function loadQueueOrders() {
        try {
            const raw = localStorage.getItem(STORAGE_QUEUE_ORDER);
            if (!raw) return;
            const data = JSON.parse(raw);
            const orders = data && data.v === 1 ? data.orders : null;
            if (!orders || typeof orders !== 'object' || Array.isArray(orders)) return;
            Object.keys(orders).forEach(key => {
                if (!/^(search|favorites|history)\|/.test(key) || key.length > 160) return;
                const list = orders[key];
                if (!Array.isArray(list)) return;
                const clean = list
                    .filter(item => typeof item === 'string' && item.length > 2 && item.length <= 80)
                    .slice(0, QUEUE_ORDER_ITEMS_MAX);
                if (clean.length < 2) return;
                queueOrderStore.delete(key);
                queueOrderStore.set(key, clean);
            });
            while (queueOrderStore.size > QUEUE_ORDER_MAX) {
                queueOrderStore.delete(queueOrderStore.keys().next().value);
            }
        } catch (e) {}
    }

    function saveQueueOrders() {
        try {
            if (!queueOrderStore.size) {
                localStorage.removeItem(STORAGE_QUEUE_ORDER);
                return;
            }
            const orders = {};
            queueOrderStore.forEach((list, key) => { orders[key] = list; });
            localStorage.setItem(STORAGE_QUEUE_ORDER, JSON.stringify({ v: 1, orders }));
        } catch (e) {}
    }

    loadQueueOrders();

    function queueOrderKey() {
        if (currentListType === 'search') return 'search|' + (searchSourceFilter || 'all');
        if (currentListType === 'favorites') return 'favorites|' + (favFilterQuery.trim().toLowerCase() || 'all');
        return 'history|all';
    }

    function queueSongKey(song) {
        if (!song) return '';
        return (migrateSource(song.source) || 'a') + '|' + String(song.id || '');
    }

    function rememberQueueOrder(list) {
        if (!Array.isArray(list) || list.length < 2) return;
        const key = queueOrderKey();
        queueOrderStore.delete(key);
        queueOrderStore.set(key, list.map(queueSongKey).slice(0, QUEUE_ORDER_ITEMS_MAX));
        while (queueOrderStore.size > QUEUE_ORDER_MAX) {
            queueOrderStore.delete(queueOrderStore.keys().next().value);
        }
        saveQueueOrders();
    }

    function clearQueueOrders(prefix) {
        let changed = false;
        const keys = Array.from(queueOrderStore.keys());
        keys.forEach(key => {
            if (!prefix || key.indexOf(prefix) === 0) {
                queueOrderStore.delete(key);
                changed = true;
            }
        });
        if (changed) saveQueueOrders();
    }

    // 按保存的先后把“已存在的歌”放回原来的槽位；新出现的歌不挪位置。
    function applyQueueOrder(list) {
        if (!Array.isArray(list) || list.length < 2) return Array.isArray(list) ? list.slice() : [];
        const saved = queueOrderStore.get(queueOrderKey());
        if (!saved || saved.length < 2) return list.slice();
        const savedIndex = new Map();
        saved.forEach((key, i) => { if (!savedIndex.has(key)) savedIndex.set(key, i); });
        const slots = [];
        const items = [];
        list.forEach((song, i) => {
            const key = queueSongKey(song);
            if (savedIndex.has(key)) {
                slots.push(i);
                items.push(song);
            }
        });
        if (items.length < 2) return list.slice();
        items.sort((a, b) => savedIndex.get(queueSongKey(a)) - savedIndex.get(queueSongKey(b)));
        const result = list.slice();
        slots.forEach((slot, i) => { result[slot] = items[i]; });
        return result;
    }

    // 只改本次播放顺序：currentList 是搜索/收藏/历史的临时副本，不写回源数据，也不落盘。
    function moveQueueItemTo(from, to) {
        if (!Array.isArray(currentList) || !currentList.length) return -1;
        const len = currentList.length;
        from = Number(from);
        to = Number(to);
        if (!Number.isInteger(from) || from < 0 || from >= len) return -1;
        if (!Number.isInteger(to)) return -1;
        to = Math.max(0, Math.min(len - 1, to));
        if (to === from) return -1;
        const keepScroll = queueList ? queueList.scrollTop : 0;
        const [song] = currentList.splice(from, 1);
        currentList.splice(to, 0, song);
        rememberQueueOrder(currentList);
        currentIndex = currentSong ? currentList.findIndex(item => isQueueSongCurrent(item)) : -1;
        renderQueuePanel(false);
        if (queueList) queueList.scrollTop = keepScroll;
        updateNavButtons();
        return to;
    }

    function getDefaultQueueList() {
        if (currentListType === 'favorites') return getFilteredFavorites();
        if (currentListType === 'history') return history.slice();
        return getFilteredSearchSongs();
    }

    function updateQueueResetButton(list) {
        if (!queueResetOrderBtn) return;
        queueResetOrderBtn.hidden = !(Array.isArray(list) && list.length > 1 && queueOrderStore.has(queueOrderKey()));
    }

    function resetCurrentQueueOrder() {
        const key = queueOrderKey();
        if (!queueOrderStore.has(key)) return;
        queueOrderStore.delete(key);
        saveQueueOrders();
        currentList = getDefaultQueueList();
        if (currentListType === 'search') window.__searchList = currentList.slice();
        currentIndex = currentSong ? currentList.findIndex(item => isQueueSongCurrent(item)) : -1;
        highlightCurrent();
        updateNavButtons();
        updateSearchFooter();
        renderQueuePanel(true);
        showToast('已恢复默认顺序');
    }

    function clearQueueDropMarks() {
        if (!queueList) return;
        queueList.querySelectorAll('.queue-item.drop-before, .queue-item.drop-after')
            .forEach(row => row.classList.remove('drop-before', 'drop-after'));
    }

    // 按鼠标所在的纵坐标找落点行；拖动到列表边缘自动滚动时，鼠标不动但行会变，
    // 所以不能只看 e.target，必须每次按坐标重新算。
    function queueRowAtY(clientY) {
        if (!queueList) return null;
        const rows = Array.from(queueList.querySelectorAll('.queue-item'));
        if (!rows.length) return null;
        const listRect = queueList.getBoundingClientRect();
        if (clientY < listRect.top) {
            const first = rows[0];
            return { row: first, index: Number(first.dataset.index), after: false };
        }
        if (clientY > listRect.bottom) {
            const last = rows[rows.length - 1];
            return { row: last, index: Number(last.dataset.index), after: true };
        }
        let nearest = null;
        let nearestDist = Infinity;
        for (const row of rows) {
            const rect = row.getBoundingClientRect();
            if (clientY >= rect.top && clientY <= rect.bottom) {
                return {
                    row,
                    index: Number(row.dataset.index),
                    after: clientY > rect.top + rect.height / 2
                };
            }
            const dist = clientY < rect.top ? rect.top - clientY : clientY - rect.bottom;
            if (dist < nearestDist) {
                nearestDist = dist;
                nearest = {
                    row,
                    index: Number(row.dataset.index),
                    after: clientY > rect.top + rect.height / 2
                };
            }
        }
        return nearest;
    }

    function queueDropPosition(e) {
        return queueRowAtY(e.clientY);
    }

    function setProgressUI(value, max) {
        progressBar.value = value;
        fsProgressBar.value = value;
        const pct = max > 0 ? (value / max) * 100 : 0;
        progressBar.style.setProperty('--progress-pct', pct + '%');
        fsProgressBar.style.setProperty('--progress-pct', pct + '%');
    }

    function resetProgressUI() {
        setProgressUI(0, 1000);
        progressBar.disabled = true;
        fsProgressBar.disabled = true;
        currentTimeEl.textContent = '00:00';
        durationEl.textContent = '00:00';
        fsCurrentTime.textContent = '00:00';
        fsDuration.textContent = '00:00';
    }

    function setPoster(url) {
        const safe = safeImageUrl(url);
        if (!safe) {
            playerPoster.innerHTML = '<span class="placeholder">♪</span>';
            fsCover.innerHTML = '<span class="placeholder">♪</span>';
            fsBg.style.backgroundImage = '';
        } else {
            playerPoster.innerHTML = '';
            const img = document.createElement('img');
            img.alt = '';
            img.onerror = () => { if (playerPoster.contains(img)) playerPoster.innerHTML = '<span class="placeholder">♪</span>'; };
            img.src = safe;
            playerPoster.appendChild(img);

            fsCover.innerHTML = '';
            const img2 = document.createElement('img');
            img2.alt = '';
            img2.onerror = () => { if (fsCover.contains(img2)) fsCover.innerHTML = '<span class="placeholder">♪</span>'; };
            img2.src = safe;
            fsCover.appendChild(img2);
            fsBg.style.backgroundImage = `url(${JSON.stringify(safe)})`;
        }
    }

    function updateSongInfo(song) {
        if (!song) {
            playerTitle.textContent = '未播放';
            playerTitle.classList.add('idle');
            playerArtist.textContent = '';
            fsTitle.textContent = '未播放';
            fsTitle.classList.add('idle');
            fsArtist.textContent = '';
            pushDesktopLyric();
            return;
        }
        playerTitle.textContent = song.name;
        playerTitle.classList.remove('idle');
        playerArtist.textContent = song.artist;
        fsTitle.textContent = song.name;
        fsTitle.classList.remove('idle');
        fsArtist.textContent = song.artist;
        refreshQueuePanelIfOpen(false);
        pushDesktopLyric();
    }

    function highlightCurrent() {
        document.querySelectorAll('.result-item.playing').forEach(el => el.classList.remove('playing'));
        if (!currentSong) return;
        const el = document.querySelector(`.result-item[data-song-id="${currentSong.id}"]`);
        if (el) el.classList.add('playing');
    }

    // ============ 渲染行 ============
    function createSongRow(song, index, options) {
        options = options || {};
        const songId = normalizeSongId(song.id);
        if (!songId) return null;
        song.id = songId;

        const li = document.createElement('li');
        li.className = 'result-item';
        li.dataset.songId = songId;
        if (options.hideDel) li.classList.add('no-del');

        const isVip = song.fee === 1 || song.fee === 4;
        const srcTag = song.source === 'b'
            ? '<span class="src-tag src-b" title="该来源只提供试听片段">' + SOURCE_SHORT.b + '</span>'
            : song.source === 'c'
                ? '<span class="src-tag src-c">' + SOURCE_SHORT.c + '</span>'
                : '';
        const coverSmall = coverUrl(song.cover || '', 80);
        const artist = song.artist || '未知';
        const album = song.album || (song.al && song.al.name) || '';
        const dur = song.dt ? formatTime(song.dt / 1000) : '—';

        li.innerHTML = `
            <span class="idx">${index + 1}</span>
            <div class="row-cover">${coverSmall ? `<img referrerpolicy="no-referrer" src="${escapeHtml(coverSmall)}" alt="">` : ''}</div>
            <span class="name">
                <span class="name-text">${escapeHtml(song.name)}</span>
                ${isVip ? '<span class="vip-tag">VIP</span>' : ''}
                ${srcTag}
            </span>
            <span class="artist">${escapeHtml(artist)}</span>
            <span class="album">${escapeHtml(album)}</span>
            <span class="dur">${escapeHtml(dur)}</span>
            <button class="fav-btn ${isFavorite(song.id) ? 'active' : ''}" data-song-id="${songId}" title="收藏" aria-label="收藏">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
            </button>
            ${options.hideDel ? '' : `
                <button class="del-btn" data-song-id="${songId}" title="删除" aria-label="删除">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
                </button>
            `}
        `;

        li.querySelectorAll('img').forEach(bindImageFallback);

        li.querySelector('.fav-btn').addEventListener('click', e => {
            e.stopPropagation();
            toggleFavorite(song);
        });

        const delBtn = li.querySelector('.del-btn');
        if (delBtn) {
            delBtn.addEventListener('click', e => {
                e.stopPropagation();
                removeFromHistory(songId);
            });
        }

        li.addEventListener('click', () => {
            if (currentSong && String(currentSong.id) === String(song.id)) {
                if (currentListType === 'search') openFullscreen();
                return;
            }
            const idxInList = currentList.findIndex(s => String(s.id) === String(song.id));
            if (idxInList >= 0) {
                currentIndex = idxInList;
                playSong(song);
                highlightCurrent();
                updateNavButtons();
            }
        });

        return li;
    }

    // 音源 A搜索接口不带可靠的会员标记，列表先出，随后由主进程批量补齐；
    // 补齐后只改那一行的徽标，不整页重绘，避免滚动位置跳走。
    function applyRowVip(song) {
        const row = document.querySelector(`.result-item[data-song-id="${song.id}"]`);
        if (!row) return;
        const nameEl = row.querySelector('.name');
        if (!nameEl) return;
        const vip = song.fee === 1 || song.fee === 4;
        let tag = nameEl.querySelector('.vip-tag');
        if (vip && !tag) {
            tag = document.createElement('span');
            tag.className = 'vip-tag';
            tag.textContent = 'VIP';
            const textEl = nameEl.querySelector('.name-text');
            const srcEl = nameEl.querySelector('.src-tag');
            if (textEl) textEl.after(tag);
            else if (srcEl) nameEl.insertBefore(tag, srcEl);
            else nameEl.appendChild(tag);
        } else if (!vip && tag) {
            tag.remove();
        }
    }

    let vipEnrichSeq = 0;
    async function enrichVipFlags(songs) {
        if (!window.electronAPI || typeof window.electronAPI.feeFlags !== 'function') return;
        const ids = (songs || [])
            .filter(song => song && migrateSource(song.source) === 'a' && /^\d{1,20}$/.test(String(song.id || '')))
            .map(song => String(song.id))
            .slice(0, 50);
        if (!ids.length) return;
        const seq = ++vipEnrichSeq;
        let fees = {};
        try { fees = await window.electronAPI.feeFlags(ids) || {}; } catch (e) { return; }
        if (seq !== vipEnrichSeq) return;
        let changed = false;
        currentList.forEach(song => {
            if (!song || migrateSource(song.source) !== 'a') return;
            const raw = fees[String(song.id)];
            if (raw === undefined) return;
            const next = Number(raw) === 1 || Number(raw) === 4 ? Number(raw) : 0;
            if (next === song.fee) return;
            song.fee = next;
            changed = true;
            applyRowVip(song);
            if (currentSong && String(currentSong.id) === String(song.id)) currentSong.fee = next;
        });
        if (changed && currentSong && (currentSong.fee === 1 || currentSong.fee === 4)) {
            updateSongInfo(currentSong);
        }
    }

    function normalizeSearchSong(raw) {
        if (!raw.ar && raw.artist !== undefined) {
            return {
                id: raw.id,
                name: raw.name,
                artist: raw.artist || '未知',
                cover: raw.cover || '',
                fee: raw.fee,
                album: raw.album || '',
                dt: raw.dt || 0,
                source: migrateSource(raw.source) || 'a',
                play: ''
            };
        }
        const artist = (raw.ar || []).map(a => a.name).join(' / ') || '未知';
        const cover = (raw.al && raw.al.picUrl) || '';
        return {
            id: raw.id,
            name: raw.name,
            artist,
            cover,
            fee: raw.fee,
            album: (raw.al && raw.al.name) || '',
            dt: raw.dt || 0,
            source: migrateSource(raw.source) || 'a',
            play: raw.play || ''
        };
    }

    function getFilteredSearchSongs() {
        if (searchSourceFilter === 'all') return searchAllSongs.slice();
        return searchAllSongs.filter(song => song.source === searchSourceFilter);
    }

    function searchCachePrefix() {
        if (!searchCacheHint) return '';
        return searchCacheHint.indexOf('离线') === 0 ? '离线结果 · ' : '缓存结果 · ';
    }

    function applySearchStatus() {
        if (!searchSummaryBase) return;
        const prefix = searchCachePrefix();
        if (searchSourceFilter === 'all') {
            setStatus(prefix + searchSummaryBase);
            return;
        }
        const label = SOURCE_LABELS[searchSourceFilter] || searchSourceFilter;
        const more = hasMoreResults ? '，继续下滑加载更多' : '';
        setStatus(`${prefix}只看 ${label} · ${currentList.length} 首（搜索共 ${searchAllSongs.length} 首）${more}`);
    }

    function renderSearchSourceFilter() {
        const bar = $('searchSourceFilter');
        if (!bar) return;
        const counts = { a: 0, b: 0, c: 0 };
        searchAllSongs.forEach(song => {
            if (counts[song.source] !== undefined) counts[song.source] += 1;
        });
        const present = ['a', 'b', 'c'].filter(key => counts[key] > 0);
        // 只有一家平台时不占位置，多平台才给筛选
        if (present.length < 2) {
            bar.hidden = true;
            bar.innerHTML = '';
            return;
        }
        const chips = [{ key: 'all', label: '全部', n: searchAllSongs.length }].concat(
            present.map(key => ({ key, label: SOURCE_LABELS[key], n: counts[key] }))
        );
        bar.innerHTML = chips.map(chip =>
            `<button type="button" class="source-chip${searchSourceFilter === chip.key ? ' is-active' : ''}" data-source="${chip.key}" aria-pressed="${searchSourceFilter === chip.key}">${chip.label}<b>${chip.n}</b></button>`
        ).join('') + `<span class="source-filter-hint">${searchCacheHint ? searchCacheHint + (searchCacheHint.indexOf('离线') === 0 ? '' : ' · 再点「搜索」强制刷新') : '点平台只看这一家'}</span>`;
        bar.hidden = false;
    }

    function renderSearchResults(songs) {
        clearQueueOrders('search|');
        searchAllSongs = (songs || []).map(normalizeSearchSong);
        searchSourceFilter = 'all';
        searchSummaryBase = '';
        searchCacheHint = '';
        currentList = [];
        currentIndex = -1;
        currentListType = 'search';
        paintSearchResults();
    }

    function paintSearchResults() {
        homeContent.style.display = 'none';
        if (resultsWrap) resultsWrap.style.display = '';
        if (hero) hero.classList.add('compact');
        searchResults.style.display = '';
        searchResults.innerHTML = '';

        if (!searchAllSongs.length) {
            const bar = $('searchSourceFilter');
            if (bar) { bar.hidden = true; bar.innerHTML = ''; }
            searchResults.innerHTML = `<div class="empty-hint"><span class="big">🔍</span>没有找到结果</div>`;
            searchFooterWrap.classList.add('hidden');
            currentList = [];
            return;
        }

        const displayList = getFilteredSearchSongs();
        currentList = applyQueueOrder(displayList);
        displayList.forEach((song, index) => {
            const row = createSongRow(song, index, { hideDel: true });
            if (row) searchResults.appendChild(row);
        });
        renderSearchSourceFilter();
        currentIndex = currentSong ? currentList.findIndex(s => String(s.id) === String(currentSong.id)) : -1;
        highlightCurrent();
        updateNavButtons();
        updateSearchFooter();
        setSearchList(currentList.slice());
        refreshQueuePanelIfOpen(false);
    }

    function appendSearchResults(songs) {
        const startIndex = searchAllSongs.length;
        (songs || []).forEach(raw => searchAllSongs.push(normalizeSearchSong(raw)));
        paintSearchResults();
        enrichVipFlags(searchAllSongs.slice(startIndex));
    }

    function updateSearchFooter() {
        const isSearchPanelActive = homeContent.style.display === 'none' && searchResults.style.display !== 'none';
        if (!isSearchPanelActive || !currentList.length) {
            searchFooterWrap.classList.add('hidden');
            return;
        }
        searchFooterWrap.classList.remove('hidden');
        searchFooterWrap.classList.toggle('end', !hasMoreResults);

        if (isLoadingMore) {
            searchFooterText.textContent = '正在加载更多...';
        } else if (hasMoreResults) {
            searchFooterText.textContent = searchSourceFilter === 'all'
                ? '继续下滑加载更多'
                : `继续下滑加载更多 · 已显示 ${currentList.length} / 共 ${searchAllSongs.length} 首`;
        } else {
            searchFooterText.textContent = searchSourceFilter === 'all'
                ? `已经到底啦 · 共 ${currentList.length} 首`
                : `已经到底啦 · 筛选出 ${currentList.length} / 共 ${searchAllSongs.length} 首`;
        }
    }

    async function loadMoreResults() {
        if (isLoadingMore || !hasMoreResults) return;
        if (window.MusicAPI && typeof window.MusicAPI.configured === 'function' && !window.MusicAPI.configured()) return;
        if (homeContent.style.display !== 'none') return;
        if (searchResults.style.display === 'none') return;
        if (!searchKeyword) return;

        isLoadingMore = true;
        updateSearchFooter();
        const mySearch = searchToken;
        const keyword = searchKeyword;

        try {
            const songs = await window.MusicAPI.search(keyword, searchOffset + 1, 20, searchSource);
            if (mySearch !== searchToken || keyword !== searchKeyword) return;
            if (!songs.length) {
                hasMoreResults = false;
                updateSearchFooter();
                return;
            }

            appendSearchResults(songs);
            setSearchList(currentList.slice());
            searchOffset += songs.length;
            hasMoreResults = songs.hasMore !== undefined ? songs.hasMore : songs.length >= 20;
            if (!searchCacheHint || searchCacheHint.indexOf('离线') !== 0) {
                writeSearchCache(searchCacheKey(keyword, searchSource), searchAllSongs, hasMoreResults, searchOffset);
            }

            currentIndex = currentSong ? currentList.findIndex(s => String(s.id) === String(currentSong.id)) : -1;
            updateNavButtons();
            updateSearchFooter();
            searchSummaryBase = `已加载 ${searchAllSongs.length} 首${hasMoreResults ? '，继续下滑加载更多' : '（已全部加载）'}`;
            applySearchStatus();
        } catch (e) {
            if (mySearch !== searchToken) return;
            console.warn('加载更多失败:', e);
            setStatus('加载更多失败：' + e.message, true);
        } finally {
            isLoadingMore = false;
            updateSearchFooter();
        }
    }

    let favFilterQuery = '';

    function getFilteredFavorites() {
        const q = favFilterQuery.trim().toLowerCase();
        if (!q) return favorites.slice();
        return favorites.filter(song => {
            const hay = [song.name, song.artist, song.album].filter(Boolean).join(' ').toLowerCase();
            return hay.includes(q);
        });
    }

    function renderFavorites() {
        favoritesList.innerHTML = '';
        const list = getFilteredFavorites();
        const hasQuery = !!favFilterQuery.trim();

        if (!favorites.length) {
            favCount.textContent = '共 0 首收藏';
            favoritesList.innerHTML = `<div class="empty-hint"><span class="big">♡</span>还没有收藏的歌<br>点歌曲右侧的 ♡ 收藏</div>`;
            return;
        }

        favCount.textContent = hasQuery
            ? `共 ${favorites.length} 首 · 筛选出 ${list.length} 首`
            : `共 ${favorites.length} 首收藏`;

        if (!list.length) {
            favoritesList.innerHTML = `<div class="empty-hint"><span class="big">♡</span>没有匹配「${escapeHtml(favFilterQuery.trim())}」的收藏<br>换个歌名或歌手试试</div>`;
            return;
        }

        list.forEach((song, i) => {
            const row = createSongRow(song, i, { hideDel: true });
            if (row) favoritesList.appendChild(row);
        });
    }

    function applyFavFilter(value) {
        favFilterQuery = value;
        if (favFilterClear) favFilterClear.hidden = !value;
        const list = getFilteredFavorites();
        if (currentListType === 'favorites') {
            currentList = applyQueueOrder(list);
            currentIndex = currentSong ? currentList.findIndex(s => String(s.id) === String(currentSong.id)) : -1;
        }
        renderFavorites();
        highlightCurrent();
    }

    function renderHistory() {
        historyList.innerHTML = '';
        histCount.textContent = history.length ? `共 ${history.length} 条记录` : '播放历史为空';

        if (!history.length) {
            historyList.innerHTML = `<div class="empty-hint"><span class="big">🕒</span>还没有播放记录</div>`;
            return;
        }

        history.forEach((song, i) => {
            const row = createSongRow(song, i, { hideDel: false });
            if (row) historyList.appendChild(row);
        });
    }

    function switchTab(tab) {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
        document.querySelectorAll('.tab-panel').forEach(p => p.hidden = p.dataset.panel !== tab);

        if (tab === 'search') {
            currentListType = 'search';
            currentList = applyQueueOrder(window.__searchList || []);
        } else if (tab === 'favorites') {
            currentListType = 'favorites';
            currentList = applyQueueOrder(getFilteredFavorites());
        } else if (tab === 'history') {
            if (typeof resetClearHistoryBtn === 'function') resetClearHistoryBtn();
            currentListType = 'history';
            currentList = applyQueueOrder(history.slice());
        }
        currentIndex = currentSong ? currentList.findIndex(s => String(s.id) === String(currentSong.id)) : -1;
        highlightCurrent();
        updateNavButtons();
        updateSearchFooter();
        refreshQueuePanelIfOpen(false);
    }

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    function setSearchList(list) {
        window.__searchList = list;
        if (currentListType === 'search') currentList = list;
        refreshQueuePanelIfOpen(false);
    }

    // ============ 首页数据缓存 ============
    // 打开程序先用上次的结果秒出，再在后台刷新；没网也不会白屏。
    const HOME_CACHE_KEY = 'tl_home_cache_v2';
    const HOME_CACHE_TTL = 30 * 60 * 1000;

    function readHomeCache() {
        try {
            const raw = localStorage.getItem(HOME_CACHE_KEY);
            if (!raw) return null;
            const data = JSON.parse(raw);
            if (!data || Date.now() - Number(data.ts || 0) > HOME_CACHE_TTL) return null;
            return data;
        } catch (e) { return null; }
    }

    function writeHomeCache(patch) {
        try {
            const prev = readHomeCache() || {};
            localStorage.setItem(HOME_CACHE_KEY, JSON.stringify(Object.assign({}, prev, patch, { ts: Date.now() })));
        } catch (e) {}
    }

    // ============ 首页数据加载 ============
    async function loadHomeData() {
        loadHotSearch();
        loadPlaylists();
        loadNewsongs();
    }

    async function loadHotSearch() {
        hotSearchList.innerHTML = '';
        const hots = (window.MusicAPI && window.MusicAPI.hotKeywords) || [];
        hots.slice(0, 12).forEach((kw, idx) => {
            if (!kw) return;
            const btn = document.createElement('button');
            btn.className = 'hot-item';
            btn.type = 'button';
            btn.innerHTML = `
                <span class="hot-rank">${idx + 1}</span>
                <span class="hot-kw">${escapeHtml(kw)}</span>
            `;
            btn.addEventListener('click', () => {
                searchInput.value = kw;
                doSearch();
            });
            hotSearchList.appendChild(btn);
        });
    }

    function showHomeError(container, message, retry) {
        container.innerHTML = `
            <div class="empty-hint">
                <span class="big">⚠️</span>
                ${escapeHtml(message || '加载失败')}
                <br>
                <button class="text-btn retry-btn" type="button">重试</button>
            </div>
        `;
        const btn = container.querySelector('.retry-btn');
        if (btn && retry) btn.addEventListener('click', retry);
    }

    function renderHomePlaylists(list) {
        playlistScroll.innerHTML = '';
        list.slice(0, 12).forEach(item => {
            const card = document.createElement('div');
            card.className = 'scroll-card';
            const cover = item.picUrl ? coverUrl(item.picUrl, 300) : '';
            const playCount = formatPlayCount(item.playCount || 0);
            card.innerHTML = `
                <div class="scroll-card-img">
                    ${cover ? `<img referrerpolicy="no-referrer" src="${escapeHtml(cover)}" alt="">` : '<span class="scroll-card-placeholder">♪</span>'}
                    <div class="scroll-card-playcount">
                        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        ${playCount}
                    </div>
                </div>
                <div class="scroll-card-title">${escapeHtml(item.name)}</div>
            `;
            bindImageFallback(card.querySelector('img'));
            card.addEventListener('click', () => {
                loadPlaylistSongs(item.id, item.name);
            });
            playlistScroll.appendChild(card);
        });
    }

    async function loadPlaylists() {
        const cache = readHomeCache();
        if (cache && Array.isArray(cache.playlists) && cache.playlists.length) {
            renderHomePlaylists(cache.playlists);
        } else {
            playlistScroll.innerHTML = '<div class="empty-hint">正在加载歌单...</div>';
        }
        try {
            const list = await window.MusicAPI.homePlaylists();
            renderHomePlaylists(list);
            writeHomeCache({ playlists: list });
        } catch (e) {
            console.warn('推荐歌单加载失败:', e);
            if (!(cache && Array.isArray(cache.playlists) && cache.playlists.length)) {
                showHomeError(playlistScroll, '推荐歌单加载失败，点重试', loadPlaylists);
            }
        }
    }

    function renderHomeNewsongs(list) {
        newsongScroll.innerHTML = '';
        list.slice(0, 12).forEach(item => {
            const song = item.song || {};
            const artists = (song.artists || []).map(a => a.name).join(' / ') || '未知';
            const cover = item.picUrl || (song.album && song.album.picUrl) || '';
            const card = document.createElement('div');
            card.className = 'scroll-card';
            card.innerHTML = `
                <div class="scroll-card-img">
                    ${cover ? `<img referrerpolicy="no-referrer" src="${escapeHtml(coverUrl(cover, 300))}" alt="">` : '<span class="scroll-card-placeholder">♪</span>'}
                </div>
                <div class="scroll-card-title">${escapeHtml(item.name)}</div>
                <div class="scroll-card-sub">${escapeHtml(artists)}</div>
            `;
            bindImageFallback(card.querySelector('img'));
            card.addEventListener('click', () => {
                searchInput.value = item.name + ' ' + artists;
                doSearch();
            });
            newsongScroll.appendChild(card);
        });
    }

    async function loadNewsongs() {
        const cache = readHomeCache();
        if (cache && Array.isArray(cache.newsongs) && cache.newsongs.length) {
            renderHomeNewsongs(cache.newsongs);
        } else {
            newsongScroll.innerHTML = '<div class="empty-hint">正在加载新歌...</div>';
        }
        try {
            const list = await window.MusicAPI.newSongs();
            renderHomeNewsongs(list);
            writeHomeCache({ newsongs: list });
        } catch (e) {
            console.warn('新歌速递加载失败:', e);
            if (!(cache && Array.isArray(cache.newsongs) && cache.newsongs.length)) {
                showHomeError(newsongScroll, '新歌速递加载失败，点重试', loadNewsongs);
            }
        }
    }

    async function loadPlaylistSongs(id, name) {
        const mySearch = ++searchToken;
        setStatus(`正在加载歌单「${name}」...`);
        homeContent.style.display = 'none';
        searchResults.style.display = '';
        searchResults.innerHTML = '<div class="empty-hint">加载中...</div>';
        searchFooterWrap.classList.add('hidden');

        try {
            const tracks = await window.MusicAPI.playlist(id);
            if (mySearch !== searchToken) return;

            if (!tracks.length) throw new Error('歌单为空');

            const songs = tracks.map(t => ({
                id: t.id,
                name: t.name,
                ar: t.ar || t.artists || [],
                al: t.al || t.album || { picUrl: '' },
                fee: t.fee != null ? t.fee : 0,
                dt: t.dt || (t.duration || 0)
            }));

            setStatus(`歌单「${name}」，共 ${songs.length} 首`);
            renderSearchResults(songs);
            setSearchList(currentList.slice());
            searchKeyword = '';
            hasMoreResults = false;
            updateSearchFooter();
        } catch (e) {
            if (mySearch !== searchToken) return;
            setStatus('加载歌单失败：' + e.message, true);
            searchResults.innerHTML = `<div class="empty-hint">加载失败</div>`;
        }
    }

    function showHome() {
        searchToken += 1;
        homeContent.style.display = '';
        if (resultsWrap) resultsWrap.style.display = 'none';
        if (hero) hero.classList.remove('compact');
        searchResults.style.display = 'none';
        searchResults.innerHTML = '';
        searchFooterWrap.classList.add('hidden');
        setStatus('输入关键词开始搜索');
    }

    // ============ 搜索 ============
    // ============ 最近搜索 ============
    const STORAGE_RECENT_SEARCH = 'tl_recent_search_v1';
    const RECENT_SEARCH_MAX = 10;
    let recentSearches = [];
    try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_RECENT_SEARCH) || '[]');
        if (Array.isArray(raw)) recentSearches = raw.map(t => sanitizeText(t, 60)).filter(Boolean).slice(0, RECENT_SEARCH_MAX);
    } catch (e) { recentSearches = []; }

    function saveRecentSearches() {
        try { localStorage.setItem(STORAGE_RECENT_SEARCH, JSON.stringify(recentSearches)); } catch (e) {}
    }

    function pushRecentSearch(keyword) {
        const term = sanitizeText(keyword, 60).trim();
        if (!term) return;
        const idx = recentSearches.findIndex(t => t.toLowerCase() === term.toLowerCase());
        if (idx >= 0) recentSearches.splice(idx, 1);
        recentSearches.unshift(term);
        if (recentSearches.length > RECENT_SEARCH_MAX) recentSearches.length = RECENT_SEARCH_MAX;
        saveRecentSearches();
    }

    function hideRecentSearches() {
        if (searchRecent) searchRecent.hidden = true;
    }

    function renderRecentSearches() {
        if (!searchRecent || !searchRecentList) return;
        searchRecentList.innerHTML = '';
        if (!recentSearches.length) { searchRecent.hidden = true; return; }

        recentSearches.forEach(term => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'search-recent-item';
            btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="8"/></svg><span class="search-recent-term">${escapeHtml(term)}</span>`;
            btn.addEventListener('click', () => {
                searchInput.value = term;
                syncSearchClear();
                hideRecentSearches();
                doSearch();
            });
            const del = document.createElement('button');
            del.type = 'button';
            del.className = 'search-recent-del';
            del.title = '删除这条';
            del.setAttribute('aria-label', '删除这条搜索记录');
            del.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';
            del.addEventListener('click', e => {
                e.stopPropagation();
                const i = recentSearches.indexOf(term);
                if (i >= 0) recentSearches.splice(i, 1);
                saveRecentSearches();
                renderRecentSearches();
                searchInput.focus();
            });
            li.appendChild(btn);
            li.appendChild(del);
            searchRecentList.appendChild(li);
        });
        searchRecent.hidden = false;
    }

    function maybeShowRecentSearches() {
        if (!searchInput.value.trim()) renderRecentSearches();
        else hideRecentSearches();
    }

    function searchCacheKey(keyword, source) {
        return String(source || 'all') + ':' + String(keyword || '').trim().toLowerCase();
    }

    function readSearchCache(key) {
        try {
            const all = JSON.parse(localStorage.getItem(STORAGE_SEARCH_CACHE) || '{}');
            const item = all[key];
            if (!item || !Array.isArray(item.songs) || !item.songs.length) return null;
            const age = Date.now() - (item.t || 0);
            if (age < 0 || age > SEARCH_CACHE_MAX_AGE_MS) return null;
            return {
                songs: item.songs,
                hasMore: !!item.hasMore,
                offset: Number(item.offset) || item.songs.length,
                age
            };
        } catch (e) {
            return null;
        }
    }

    function writeSearchCache(key, songs, hasMore, offset) {
        try {
            const all = JSON.parse(localStorage.getItem(STORAGE_SEARCH_CACHE) || '{}');
            all[key] = {
                t: Date.now(),
                hasMore: !!hasMore,
                offset: Number(offset) || 0,
                songs: (songs || []).map(song => ({
                    id: song.id,
                    name: song.name,
                    artist: song.artist,
                    cover: song.cover,
                    fee: song.fee,
                    album: song.album,
                    dt: song.dt,
                    source: song.source
                }))
            };
            const keys = Object.keys(all);
            if (keys.length > SEARCH_CACHE_MAX_ENTRIES) {
                keys.sort((a, b) => (all[b].t || 0) - (all[a].t || 0))
                    .slice(SEARCH_CACHE_MAX_ENTRIES)
                    .forEach(k => { delete all[k]; });
            }
            localStorage.setItem(STORAGE_SEARCH_CACHE, JSON.stringify(all));
        } catch (e) {}
    }

    function readSearchCacheAll() {
        try {
            const all = JSON.parse(localStorage.getItem(STORAGE_SEARCH_CACHE) || '{}');
            return all && typeof all === 'object' && !Array.isArray(all) ? all : {};
        } catch (e) {
            return {};
        }
    }

    // 启动和打开设置时清理：超过 7 天、字段残缺、以及超出 20 组的旧条目。
    function pruneSearchCache() {
        const all = readSearchCacheAll();
        const now = Date.now();
        let removed = 0;
        Object.keys(all).forEach(key => {
            const item = all[key];
            const t = Number(item && item.t) || 0;
            const songs = item && item.songs;
            if (!t || now - t < 0 || now - t > SEARCH_CACHE_MAX_AGE_MS ||
                !Array.isArray(songs) || !songs.length ||
                !songs.some(song => song && song.name)) {
                delete all[key];
                removed++;
            }
        });
        const keys = Object.keys(all).sort((a, b) => (all[b].t || 0) - (all[a].t || 0));
        if (keys.length > SEARCH_CACHE_MAX_ENTRIES) {
            keys.slice(SEARCH_CACHE_MAX_ENTRIES).forEach(key => {
                delete all[key];
                removed++;
            });
        }
        if (removed) {
            try { localStorage.setItem(STORAGE_SEARCH_CACHE, JSON.stringify(all)); } catch (e) {}
        }
        return { removed, all, count: Object.keys(all).length };
    }

    function formatCacheSize(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (Math.round(bytes / 1024 * 10) / 10) + ' KB';
        return (Math.round(bytes / 1024 / 1024 * 10) / 10) + ' MB';
    }

    function searchCacheStats() {
        const all = readSearchCacheAll();
        const keys = Object.keys(all);
        if (!keys.length) return { count: 0, bytes: 0, newest: 0, oldest: 0 };
        let text = '{}';
        try {
            text = JSON.stringify(all);
        } catch (e) {}
        let bytes = text.length * 2;
        try { bytes = new Blob([text]).size; } catch (e) {}
        const times = keys.map(key => Number(all[key] && all[key].t) || 0).filter(t => t > 0);
        return {
            count: keys.length,
            bytes,
            newest: times.length ? Math.max.apply(null, times) : 0,
            oldest: times.length ? Math.min.apply(null, times) : 0
        };
    }

    function refreshSearchCacheInfo() {
        if (!searchCachePath) return;
        const stats = searchCacheStats();
        if (!stats.count) {
            searchCachePath.textContent = '还没有缓存任何关键词';
            if (searchCacheBadge) searchCacheBadge.textContent = '空';
            if (clearSearchCacheBtn) {
                clearSearchCacheBtn.disabled = true;
                clearSearchCacheBtn.dataset.armed = '0';
                clearSearchCacheBtn.textContent = '清空缓存';
            }
            if (pruneSearchCacheBtn) pruneSearchCacheBtn.disabled = true;
            return;
        }
        if (clearSearchCacheBtn) clearSearchCacheBtn.disabled = false;
        if (pruneSearchCacheBtn) pruneSearchCacheBtn.disabled = false;
        const now = Date.now();
        const newestText = formatCacheAge(Math.max(0, now - stats.newest));
        const oldestText = formatCacheAge(Math.max(0, now - stats.oldest));
        searchCachePath.textContent = `${stats.count} 组关键词 · 约 ${formatCacheSize(stats.bytes)} · 最近 ${newestText}，最旧 ${oldestText}`;
        if (searchCacheBadge) searchCacheBadge.textContent = `${stats.count} 组`;
    }

    function resetClearSearchCacheBtn() {
        if (!clearSearchCacheBtn) return;
        clearSearchCacheBtn.dataset.armed = '0';
        clearSearchCacheBtn.textContent = '清空缓存';
        if (clearSearchCacheBtn._armTimer) {
            clearTimeout(clearSearchCacheBtn._armTimer);
            clearSearchCacheBtn._armTimer = null;
        }
    }

    function pruneSearchCacheNow() {
        const r = pruneSearchCache();
        refreshSearchCacheInfo();
        if (r.removed) showToast(`已清理 ${r.removed} 组过期缓存`);
        else showToast('没有过期缓存，当前 ' + r.count + ' 组都在 7 天内');
    }

    function clearSearchCache() {
        if (!clearSearchCacheBtn) return;
        if (clearSearchCacheBtn.dataset.armed !== '1') {
            clearSearchCacheBtn.dataset.armed = '1';
            clearSearchCacheBtn.textContent = '再点一次清空';
            showToast('再点一次确认；只清搜索缓存，不动收藏和历史');
            clearSearchCacheBtn._armTimer = setTimeout(() => {
                if (clearSearchCacheBtn.dataset.armed === '1') resetClearSearchCacheBtn();
            }, 5000);
            return;
        }
        resetClearSearchCacheBtn();
        try { localStorage.removeItem(STORAGE_SEARCH_CACHE); } catch (e) {}
        searchCacheHint = '';
        forceSearchArmedKey = '';
        refreshSearchCacheInfo();
        showToast('搜索缓存已清空');
    }

    function formatCacheAge(ms) {
        if (ms < 60 * 1000) return '刚刚';
        if (ms < 60 * 60 * 1000) return Math.floor(ms / (60 * 1000)) + ' 分钟前';
        if (ms < 24 * 60 * 60 * 1000) return Math.floor(ms / (60 * 60 * 1000)) + ' 小时前';
        return Math.floor(ms / (24 * 60 * 60 * 1000)) + ' 天前';
    }

    function summarizeSearchSongs(songs) {
        const bySource = {};
        (songs || []).forEach(item => {
            const key = migrateSource(item.source) || 'a';
            bySource[key] = (bySource[key] || 0) + 1;
        });
        const parts = [['a', SOURCE_LABELS.a], ['b', SOURCE_SHORT.b], ['c', SOURCE_SHORT.c]]
            .filter(([key]) => bySource[key])
            .map(([key, label]) => label + ' ' + bySource[key]);
        const mix = searchSource === 'all' && parts.length > 1 ? '（' + parts.join(' / ') + '）' : '';
        const more = hasMoreResults ? '，继续下滑加载更多' : '';
        return `找到 ${(songs || []).length} 首歌曲${mix}${more}`;
    }

    function serveCachedSearch(cached, offline) {
        searchAllSongs = cached.songs.map(normalizeSearchSong);
        searchSourceFilter = 'all';
        searchOffset = cached.offset;
        hasMoreResults = offline ? false : cached.hasMore;
        searchCacheHint = (offline ? '离线结果 · ' : '缓存结果 · ') + formatCacheAge(cached.age);
        searchSummaryBase = summarizeSearchSongs(searchAllSongs);
        paintSearchResults();
        applySearchStatus();
    }

    async function doSearch() {
        const keyword = searchInput.value.trim();
        if (!keyword) return;
        clearQueueOrders('search|');
        closeQueuePanel();
        pushRecentSearch(keyword);
        hideRecentSearches();

        const mySearch = ++searchToken;
        searchKeyword = keyword;
        searchOffset = 0;
        hasMoreResults = false;
        isLoadingMore = false;

        const cacheKey = searchCacheKey(keyword, searchSource);
        if (forceSearchArmedKey && forceSearchArmedKey !== cacheKey) forceSearchArmedKey = '';
        const cachedEntry = readSearchCache(cacheKey);
        if (cachedEntry && cachedEntry.age <= SEARCH_CACHE_FRESH_MS && forceSearchArmedKey !== cacheKey) {
            forceSearchArmedKey = cacheKey;
            serveCachedSearch(cachedEntry, false);
            showToast(`显示${formatCacheAge(cachedEntry.age)}的缓存结果，再点「搜索」拿最新`);
            return;
        }

        // 没配任何音源时，直接告诉用户去哪儿填，不发请求。
        if (window.MusicAPI && typeof window.MusicAPI.configured === 'function' && !window.MusicAPI.configured()) {
            setStatus('未配置音源：编辑程序目录下的 data/sources.json，填好后重启');
            showToast('未配置音源：编辑 data/sources.json 后重启程序');
            return;
        }

        setStatus('搜索中...');
        homeContent.style.display = 'none';
        searchResults.style.display = '';
        searchResults.innerHTML = '';
        searchFooterWrap.classList.add('hidden');

        try {
            const songs = await window.MusicAPI.search(keyword, 1, 20, searchSource);
            if (mySearch !== searchToken) return;

            if (!songs.length) {
                setStatus(searchSource === 'all' ? '没有找到结果' : '该平台暂时没有结果，换「全网」试试');
                setSearchList([]);
                renderSearchResults([]);
                return;
            }

            renderSearchResults(songs);
            setSearchList(currentList.slice());
            searchOffset = songs.length;
            // 主检索接口的 page 是 1-based 偏移量：第 1 页传 0，下一页传 offset+1。
            hasMoreResults = songs.hasMore !== undefined ? songs.hasMore : songs.length >= 20;
            currentIndex = currentSong ? currentList.findIndex(s => String(s.id) === String(currentSong.id)) : -1;
            highlightCurrent();
            updateNavButtons();
            updateSearchFooter();
            searchCacheHint = '';
            searchSummaryBase = summarizeSearchSongs(searchAllSongs);
            applySearchStatus();
            writeSearchCache(cacheKey, searchAllSongs, hasMoreResults, searchOffset);
            forceSearchArmedKey = '';
        } catch (e) {
            if (mySearch !== searchToken) return;
            if (cachedEntry) {
                serveCachedSearch(cachedEntry, true);
                showToast('接口连不上，先看离线结果', true);
                return;
            }
            setStatus('搜索失败：' + e.message, true);
            renderSearchResults([]);
        }
    }

    searchInput.addEventListener('input', () => {
        syncSearchClear();
        if (!searchInput.value.trim()) { showHome(); maybeShowRecentSearches(); }
        else hideRecentSearches();
    });
    searchInput.addEventListener('focus', maybeShowRecentSearches);

    // 清空按钮：有内容才出现，Esc 同效
    const searchClear = $('searchClear');
    function syncSearchClear() {
        if (searchClear) searchClear.hidden = !searchInput.value;
    }
    if (searchClear) {
        searchClear.addEventListener('click', () => {
            searchInput.value = '';
            syncSearchClear();
            showHome();
            searchInput.focus();
            maybeShowRecentSearches();
        });
    }
    syncSearchClear();

    // ============ 数据备份 / 恢复 ============
    let pendingBackup = null;

    function buildBackupPayload() {
        return {
            app: 'tinglan',
            version: appVersion(),
            exportedAt: new Date().toISOString(),
            favorites: favorites,
            history: history,
            resume: resumeState ? { song: resumeState.song, pos: resumeState.pos, dur: resumeState.dur, ts: resumeState.ts } : null,
            recentSearches: recentSearches
        };
    }

    function setBackupPath(text) {
        if (backupPath) backupPath.textContent = text;
    }

    async function exportBackup() {
        if (!window.electronAPI || !window.electronAPI.exportBackup) {
            showToast('当前环境不支持导出备份', true);
            return;
        }
        exportBackupBtn.disabled = true;
        try {
            const res = await window.electronAPI.exportBackup(buildBackupPayload());
            if (res && res.ok) {
                setBackupPath('最近备份：downloads/' + res.name);
                showToast('备份已保存到 downloads：' + res.name);
            } else {
                showToast((res && res.error) || '导出备份失败', true);
            }
        } catch (e) {
            showToast('导出备份失败：' + e.message, true);
        } finally {
            exportBackupBtn.disabled = false;
        }
    }

    function normalizeBackupPayload(data) {
        if (!data || typeof data !== 'object') return null;
        const norm = {
            favorites: Array.isArray(data.favorites) ? data.favorites.map(sanitizeStoredSong).filter(Boolean).slice(0, 1000) : [],
            history: Array.isArray(data.history) ? data.history.map(sanitizeStoredSong).filter(Boolean).slice(0, 1000) : [],
            recentSearches: Array.isArray(data.recentSearches) ? data.recentSearches.map(t => sanitizeText(t, 60)).filter(Boolean).slice(0, RECENT_SEARCH_MAX) : []
        };
        const r = data.resume;
        if (r && typeof r === 'object' && r.song) {
            const song = sanitizeStoredSong(r.song);
            const ts = Number(r.ts) || 0;
            if (song && ts && Date.now() - ts <= RESUME_MAX_AGE) {
                norm.resume = {
                    song: Object.assign({}, song, {
                        source: migrateSource(sanitizeText(r.song.source, 20)) || 'a',
                        play: sanitizeText(r.song.play, 120)
                    }),
                    pos: Math.max(0, Number(r.pos) || 0),
                    dur: Math.max(0, Number(r.dur) || 0),
                    ts
                };
            }
        }
        return norm;
    }

    function openBackupModal(norm, name) {
        pendingBackup = norm;
        if (backupSummary) {
            const bits = [
                '收藏 ' + norm.favorites.length + ' 首',
                '播放历史 ' + norm.history.length + ' 条',
                '最近搜索 ' + norm.recentSearches.length + ' 个'
            ];
            if (norm.resume && norm.resume.song) bits.push('续播位置 1 条');
            backupSummary.textContent = '来自 ' + name + '：' + bits.join('、') + '。合并导入只补充不覆盖，现有收藏和历史不会被删。';
        }
        if (backupModal) backupModal.classList.add('show');
    }

    function closeBackupModal() {
        if (backupModal) backupModal.classList.remove('show');
        pendingBackup = null;
    }

    async function importBackup() {
        if (!window.electronAPI || !window.electronAPI.importBackup) {
            showToast('当前环境不支持导入备份', true);
            return;
        }
        importBackupBtn.disabled = true;
        try {
            const res = await window.electronAPI.importBackup();
            if (!res || res.canceled) return;
            if (!res.ok) { showToast(res.error || '读取备份失败', true); return; }
            const norm = normalizeBackupPayload(res.data);
            if (!normMediaContent(norm)) { showToast('这个文件里没有可导入的听澜数据', true); return; }
            openBackupModal(norm, res.name || '备份文件');
        } catch (e) {
            showToast('读取备份失败：' + e.message, true);
        } finally {
            importBackupBtn.disabled = false;
        }
    }

    function normMediaContent(norm) {
        if (!norm) return false;
        return !!(norm.favorites.length || norm.history.length || norm.recentSearches.length || (norm.resume && norm.resume.song));
    }

    function mergeBackup() {
        const norm = pendingBackup;
        if (!norm) return;
        let addedFav = 0;
        let addedHist = 0;

        norm.favorites.forEach(song => {
            if (!favorites.some(f => String(f.id) === String(song.id))) {
                favorites.push(song);
                addedFav += 1;
            }
        });
        if (favorites.length > 500) favorites.length = 500;

        const known = new Set(history.map(h => String(h.id)));
        norm.history.forEach(song => {
            if (!known.has(String(song.id))) {
                history.push(song);
                known.add(String(song.id));
                addedHist += 1;
            }
        });
        history.sort((a, b) => (Number(b.playedAt) || 0) - (Number(a.playedAt) || 0));
        if (history.length > HISTORY_MAX) history.length = HISTORY_MAX;

        norm.recentSearches.forEach(term => {
            if (!recentSearches.some(t => t.toLowerCase() === term.toLowerCase())) {
                recentSearches.push(term);
            }
        });
        recentSearches = recentSearches.slice(0, RECENT_SEARCH_MAX);

        if (norm.resume && norm.resume.song) {
            const currentTs = resumeState ? Number(resumeState.ts) || 0 : 0;
            if (!resumeState || (Number(norm.resume.ts) || 0) > currentTs) {
                resumeState = norm.resume;
                resumeSeekSeconds = 0;
                try {
                    localStorage.setItem(STORAGE_RESUME, JSON.stringify({
                        song: resumeState.song,
                        pos: resumeState.pos,
                        dur: resumeState.dur,
                        ts: resumeState.ts
                    }));
                } catch (e) {}
                renderResumeCard();
            }
        }

        saveFavorites();
        saveHistory();
        saveRecentSearches();
        refreshAllFavButtons();
        renderFavorites();
        renderHistory();
        if (currentListType === 'favorites') currentList = applyQueueOrder(getFilteredFavorites());
        highlightCurrent();
        setBackupPath('最近导入：已合并 ' + addedFav + ' 首收藏、' + addedHist + ' 条历史');
        showToast('已合并 ' + addedFav + ' 首收藏、' + addedHist + ' 条播放历史');
        closeBackupModal();
        pendingBackup = null;
    }

    // ============ 导入歌单 ============
    function parsePlaylistId(input) {
        input = String(input || '').trim();
        if (!input) return null;
        if (/^\d+$/.test(input)) return input;
        const m = input.match(/[?&/]id=(\d+)/) || input.match(/playlist\/(\d+)/) || input.match(/(\d{5,})/);
        return m ? m[1] : null;
    }

    function openImportModal() {
        importModal.classList.add('show');
        playlistInput.value = '';
        setTimeout(() => playlistInput.focus(), 100);
    }
    function closeImportModal() {
        importModal.classList.remove('show');
    }

    function shortDownloadPath(value) {
        const parts = String(value || '').split(/[\\/]/).filter(Boolean);
        return parts.length ? parts[parts.length - 1] : 'downloads';
    }

    function setSettingsRetry(on) {
        if (!settingsPath) return;
        settingsPath.classList.toggle('is-retry', !!on);
        settingsPath.style.cursor = on ? 'pointer' : '';
        settingsPath.title = on ? '点击重新读取下载位置' : (settingsInfo && settingsInfo.downloadDir) || '';
    }

    function renderSettings(info) {
        settingsInfo = info || null;
        // 打开设置会重新读一次设置；这里只做首次水合，避免晚到的旧外观把用户刚改的开关顶回去。
        if (info && info.appearance && !appearanceHydrated) {
            applyAppearance(info.appearance);
            appearanceHydrated = true;
        }
        const available = !!(window.electronAPI && window.electronAPI.getSettings);
        if (!info) {
            if (settingsPath) settingsPath.textContent = available ? '读取失败，点击重试' : '当前环境不支持自定义下载位置';
            if (settingsBadge) settingsBadge.textContent = available ? '点此重试' : '不可用';
            setSettingsRetry(available);
            if (resetDownloadDirBtn) { resetDownloadDirBtn.disabled = true; resetDownloadDirBtn.hidden = true; }
            // 读不到路径不等于功能坏了：选择和打开仍可用，点了会各自报错。
            if (chooseDownloadDirBtn) chooseDownloadDirBtn.disabled = !available;
            if (openDownloadDirBtn) openDownloadDirBtn.disabled = !available;
            return;
        }
        setSettingsRetry(false);
        if (settingsPath) {
            settingsPath.textContent = info.downloadDir || '未知路径';
            settingsPath.title = info.downloadDir || '';
        }
        if (settingsBadge) {
            settingsBadge.textContent = info.isDefault ? '默认' : '自定义';
            settingsBadge.classList.toggle('is-custom', !info.isDefault);
        }
        if (resetDownloadDirBtn) {
            resetDownloadDirBtn.disabled = !!info.isDefault;
            resetDownloadDirBtn.hidden = !!info.isDefault;
        }
        if (chooseDownloadDirBtn) chooseDownloadDirBtn.disabled = !available;
        if (openDownloadDirBtn) openDownloadDirBtn.disabled = !available;
        if (sideDownloadLine) {
            sideDownloadLine.textContent = '下载到 ' + (info.isDefault ? '本文件夹 / downloads' : shortDownloadPath(info.downloadDir));
            sideDownloadLine.title = info.downloadDir || '';
        }
    }

    async function loadSettings(attempt) {
        if (!settingsPath) return;
        const tryCount = attempt || 0;
        if (!window.electronAPI || !window.electronAPI.getSettings) {
            renderSettings(null);
            return;
        }
        try {
            const info = await window.electronAPI.getSettings();
            if (info && typeof info === 'object' && info.downloadDir) {
                renderSettings(info);
                return;
            }
            // 主进程刚起来时可能还拿不到窗口/权限判定，隔一会儿再读一次。
            if (tryCount < 4) {
                setTimeout(() => loadSettings(tryCount + 1), 250 * (tryCount + 1));
                return;
            }
            renderSettings(null);
        } catch (e) {
            if (tryCount < 4) {
                setTimeout(() => loadSettings(tryCount + 1), 250 * (tryCount + 1));
                return;
            }
            renderSettings(null);
        }
    }

    if (settingsPath) {
        settingsPath.addEventListener('click', () => {
            if (!settingsPath.classList.contains('is-retry')) return;
            settingsPath.textContent = '正在读取…';
            settingsPath.classList.remove('is-retry');
            loadSettings();
        });
    }


    // ============ 外观自定义（预设 + 单项可调） ============
    const APPEARANCE_PRESETS = {
        frost:    { label: '雾蓝',     theme: 'light', accent: '#4d6bfe', ambient: 100, glass: 'on',  radius: 1 },
        paper:    { label: '极简白',   theme: 'light', accent: '#3f4c63', ambient: 0,   glass: 'off', radius: 0.75 },
        sand:     { label: '暖沙',     theme: 'light', accent: '#b4623a', ambient: 70,  glass: 'on',  radius: 0.9 },
        vinyl:    { label: '深夜黑胶', theme: 'dark',  accent: '#d8b26c', ambient: 45,  glass: 'on',  radius: 1.1 },
        midnight: { label: '午夜蓝',   theme: 'dark',  accent: '#6aa8ff', ambient: 80,  glass: 'on',  radius: 0.9 },
        pure:     { label: '素白',     theme: 'light', accent: '#0057ff', ambient: 8,   glass: 'off', radius: 1 }
    };
    const APPEARANCE_DEFAULT = { preset: 'pure', accent: '', zoom: 100, glass: 'off', ambient: 8, radius: 1, motion: 'on', lyricScale: 100, lyricTrans: 'on', lyricIdle: 'off', lyricOffset: 0, desktopLyric: 'off', pinTop: 'off' };
    let appearance = Object.assign({}, APPEARANCE_DEFAULT);
    let appearanceHydrated = false;
    let appearanceSaveTimer = null;
    let desktopLyricApplied = null;
    let pinTopApplied = null;

    const lookPresets = document.querySelector('.look-presets');
    const accentSwatches = $('accentSwatches');
    const accentHex = $('accentHex');
    const uiScaleRange = $('uiScaleRange');
    const uiScaleBadge = $('uiScaleBadge');
    const ambientRange = $('ambientRange');
    const ambientBadge = $('ambientBadge');
    const cornersGroup = $('cornersGroup');
    const glassToggle = $('glassToggle');
    const motionToggle = $('motionToggle');
    const appearanceReset = $('appearanceReset');
    const lookPresetBadge = $('lookPresetBadge');
    const lyricScaleRange = $('lyricScaleRange');
    const lyricScaleBadge = $('lyricScaleBadge');
    const lyricTransToggle = $('lyricTransToggle');
    const lyricIdleToggle = $('lyricIdleToggle');
    const lyricOffsetRange = $('lyricOffsetRange');
    const lyricOffsetBadge = $('lyricOffsetBadge');
    const desktopLyricToggle = $('desktopLyricToggle');
    const desktopLyricBadge = $('desktopLyricBadge');
    const winPinBtn = $('winPinBtn');

    function hexToRgb(value) {
        const m = /^#([0-9a-f]{6})$/i.exec(String(value || '').trim());
        if (!m) return null;
        const n = parseInt(m[1], 16);
        return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
    }

    function mixHex(value, target, amount) {
        const a = hexToRgb(value);
        const b = hexToRgb(target);
        if (!a || !b) return value;
        const k = Math.max(0, Math.min(1, amount));
        const to = (x, y) => Math.round(x * (1 - k) + y * k).toString(16).padStart(2, '0');
        return '#' + to(a.r, b.r) + to(a.g, b.g) + to(a.b, b.b);
    }

    function applyAccent(value) {
        const rgb = hexToRgb(value);
        const root = document.documentElement;
        if (!rgb) return;
        root.style.setProperty('--accent', value);
        root.style.setProperty('--accent-strong', mixHex(value, '#000000', 0.16));
        root.style.setProperty('--accent-soft', 'rgba(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ', 0.08)');
        root.style.setProperty('--accent-line', 'rgba(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ', 0.26)');
        // 浅色主色（比如暖金）配深字，深色主色配白字，别让按钮上的字糊掉。
        const lum = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
        root.style.setProperty('--accent-ink', lum > 0.62 ? '#16170f' : '#ffffff');
    }

    function syncThemeButtons(theme) {
        document.querySelectorAll('[data-theme-choice]').forEach(function (btn) {
            const active = btn.dataset.themeChoice === theme;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        const badge = $('themeBadge');
        if (badge) badge.textContent = theme === 'dark' ? '深色' : '浅色';
    }

    function applyAppearance(next) {
        appearance = Object.assign({}, APPEARANCE_DEFAULT, next || {});
        // 1.6.0 一次性换肤：老的「原版」雾蓝默认迁到素白，用户手动选回也还留着
        try {
            if (!localStorage.getItem('tl_ui_160')) {
                localStorage.setItem('tl_ui_160', '1');
                if (appearance.preset === 'frost') {
                    appearance.preset = 'pure';
                    appearance.accent = '';
                    appearance.glass = 'off';
                    appearance.ambient = APPEARANCE_PRESETS.pure.ambient;
                    appearance.radius = APPEARANCE_PRESETS.pure.radius;
                    setTimeout(function () { saveAppearanceSoon(); }, 0);
                }
            }
        } catch (e) {}
        const preset = APPEARANCE_PRESETS[appearance.preset] || APPEARANCE_PRESETS.frost;
        const root = document.documentElement;
        root.dataset.preset = appearance.preset;
        root.dataset.theme = preset.theme;
        root.dataset.glass = appearance.glass === 'off' ? 'off' : 'on';
        root.dataset.motion = appearance.motion === 'off' ? 'off' : 'on';
        root.style.setProperty('--ui-scale', String(appearance.zoom / 100));
        root.style.setProperty('--glass-scale', appearance.glass === 'off' ? '0' : '1');
        root.style.setProperty('--radius-scale', String(appearance.radius));
        const amb = appearance.ambient / 100;
        root.style.setProperty('--ambient-scale', amb.toFixed(3));
        root.style.setProperty('--ambient-a1', (0.15 * amb).toFixed(3));
        root.style.setProperty('--ambient-a2', (0.11 * amb).toFixed(3));
        const lyricScale = Math.min(140, Math.max(80, Number(appearance.lyricScale) || 100));
        const lyricAdd = (lyricScale - 100) * 0.18;
        root.style.setProperty('--lyric-main-add', lyricAdd.toFixed(2) + 'px');
        root.style.setProperty('--lyric-active-add', (lyricAdd * 1.1).toFixed(2) + 'px');
        root.style.setProperty('--lyric-trans-add', (lyricAdd * 0.45).toFixed(2) + 'px');
        root.dataset.lyricTrans = appearance.lyricTrans === 'off' ? 'off' : 'on';
        const lyricOffset = Math.max(-5, Math.min(5, Number(appearance.lyricOffset) || 0));
        root.style.setProperty('--lyric-offset', lyricOffset.toFixed(1) + 's');
        applyAccent(appearance.accent || preset.accent);
        try { localStorage.setItem('music-player-theme', preset.theme); } catch (e) {}
        syncThemeButtons(preset.theme);
        syncAppearanceControls();
        applyDesktopWindowPrefs();
        pushDesktopLyric();
    }

    // 桌面歌词只拿当前一句、译文和下一句，不把整份 LRC 传过去；主进程会缓存最后一份，
    // 所以先开小窗、后出歌词也不会空白。
    function pushDesktopLyric() {
        const api = window.electronAPI || {};
        if (appearance.desktopLyric !== 'on') return;
        if (!api.desktopLyric || !api.desktopLyric.update) return;
        let title = '听澜';
        let artist = '';
        let text = '正在等待播放';
        let trans = '';
        let next = '';
        let hasLyric = false;
        const hasSong = !!currentSong;
        if (hasSong) {
            title = currentSong.name || '听澜';
            artist = currentSong.artist || '';
            if (parsedLyric && parsedLyric.length) {
                hasLyric = true;
                const line = currentLyricIdx >= 0 ? parsedLyric[currentLyricIdx] : null;
                const nextLine = currentLyricIdx >= 0 ? parsedLyric[currentLyricIdx + 1] : parsedLyric[0];
                text = line ? (line.text || '♪') : '♪';
                trans = line ? (line.translation || '') : '';
                next = nextLine ? (nextLine.text || '') : '';
            } else {
                text = '这首歌暂无歌词';
            }
        }
        api.desktopLyric.update({
            title: title,
            artist: artist,
            text: text,
            trans: trans,
            next: next,
            playing: !!(audio && !audio.paused),
            hasSong: hasSong,
            hasLyric: hasLyric
        });
    }

    // 桌面歌词和置顶都落在主进程窗口状态里：只在值真的变了才发 IPC，拖字号/偏移时不会反复开关窗口。
    function applyDesktopWindowPrefs() {
        const api = window.electronAPI || {};
        const wantLyric = appearance.desktopLyric === 'on';
        if (wantLyric !== desktopLyricApplied && api.desktopLyric && api.desktopLyric.setEnabled) {
            desktopLyricApplied = wantLyric;
            api.desktopLyric.setEnabled(wantLyric).catch(function () {});
        }
        const wantPin = appearance.pinTop === 'on';
        if (wantPin !== pinTopApplied && api.window && api.window.setAlwaysOnTop) {
            pinTopApplied = wantPin;
            api.window.setAlwaysOnTop(wantPin).catch(function () {});
        }
    }

    function syncAppearanceControls() {
        if (!lookPresets) return;
        const preset = APPEARANCE_PRESETS[appearance.preset] || APPEARANCE_PRESETS.frost;
        lookPresets.querySelectorAll('[data-preset]').forEach(function (btn) {
            const active = btn.dataset.preset === appearance.preset;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (lookPresetBadge) lookPresetBadge.textContent = preset.label;
        const effectiveAccent = appearance.accent || preset.accent;
        if (accentSwatches) {
            accentSwatches.querySelectorAll('[data-accent]').forEach(function (btn) {
                btn.classList.toggle('active', btn.dataset.accent.toLowerCase() === effectiveAccent.toLowerCase());
            });
        }
        if (accentHex) {
            accentHex.value = appearance.accent || '';
            accentHex.placeholder = effectiveAccent;
            accentHex.classList.remove('is-bad');
        }
        if (uiScaleRange) uiScaleRange.value = String(appearance.zoom);
        if (uiScaleBadge) uiScaleBadge.textContent = appearance.zoom + '%';
        if (ambientRange) ambientRange.value = String(appearance.ambient);
        if (ambientBadge) ambientBadge.textContent = appearance.ambient + '%';
        if (lyricScaleRange) lyricScaleRange.value = String(appearance.lyricScale);
        if (lyricScaleRange) lyricScaleRange.setAttribute('aria-valuetext', appearance.lyricScale + '%');
        if (lyricScaleBadge) lyricScaleBadge.textContent = appearance.lyricScale + '%';
        if (lyricTransToggle) {
            const on = appearance.lyricTrans !== 'off';
            lyricTransToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
            const label = lyricTransToggle.querySelector('span');
            if (label) label.textContent = on ? '开' : '关';
        }
        if (lyricIdleToggle) {
            const on = appearance.lyricIdle === 'on';
            lyricIdleToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
            const label = lyricIdleToggle.querySelector('span');
            if (label) label.textContent = on ? '开' : '关';
        }
        const lyricOffset = Math.max(-5, Math.min(5, Number(appearance.lyricOffset) || 0));
        if (lyricOffsetRange) lyricOffsetRange.value = lyricOffset.toFixed(1);
        if (lyricOffsetBadge) lyricOffsetBadge.textContent = (lyricOffset > 0 ? '+' : '') + lyricOffset.toFixed(1) + 's';
        if (desktopLyricToggle) {
            const on = appearance.desktopLyric === 'on';
            desktopLyricToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
            const label = desktopLyricToggle.querySelector('span');
            if (label) label.textContent = on ? '开' : '关';
        }
        if (desktopLyricBadge) {
            const on = appearance.desktopLyric === 'on';
            desktopLyricBadge.textContent = on ? '开' : '关';
            desktopLyricBadge.classList.toggle('is-on', on);
        }
        if (winPinBtn) {
            const on = appearance.pinTop === 'on';
            winPinBtn.classList.toggle('is-on', on);
            winPinBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
            winPinBtn.title = on ? '取消窗口置顶' : '窗口置顶';
        }
        if (cornersGroup) {
            cornersGroup.querySelectorAll('[data-radius]').forEach(function (btn) {
                const active = Math.abs(Number(btn.dataset.radius) - appearance.radius) < 0.02;
                btn.classList.toggle('active', active);
                btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
        }
        if (glassToggle) {
            glassToggle.setAttribute('aria-pressed', appearance.glass === 'off' ? 'false' : 'true');
            const label = glassToggle.querySelector('span');
            if (label) label.textContent = appearance.glass === 'off' ? '关' : '开';
        }
        if (motionToggle) {
            motionToggle.setAttribute('aria-pressed', appearance.motion === 'off' ? 'false' : 'true');
            const label = motionToggle.querySelector('span');
            if (label) label.textContent = appearance.motion === 'off' ? '关' : '开';
        }
    }

    function saveAppearanceSoon() {
        if (appearanceSaveTimer) clearTimeout(appearanceSaveTimer);
        appearanceSaveTimer = setTimeout(function () {
            appearanceSaveTimer = null;
            if (!window.electronAPI || !window.electronAPI.setAppearance) return;
            window.electronAPI.setAppearance(appearance).catch(function () {});
        }, 320);
    }

    function updateAppearance(patch) {
        applyAppearance(Object.assign({}, appearance, patch));
        saveAppearanceSoon();
    }

    function applyPreset(name) {
        const preset = APPEARANCE_PRESETS[name];
        if (!preset) return;
        updateAppearance({
            preset: name,
            accent: '',
            glass: preset.glass,
            ambient: preset.ambient,
            radius: preset.radius
        });
    }

    function initAppearance() {
        if (lookPresets) {
            lookPresets.addEventListener('click', function (e) {
                const btn = e.target.closest('[data-preset]');
                if (btn) applyPreset(btn.dataset.preset);
            });
        }
        if (accentSwatches) {
            accentSwatches.addEventListener('click', function (e) {
                const btn = e.target.closest('[data-accent]');
                if (btn) updateAppearance({ accent: btn.dataset.accent });
            });
        }
        if (accentHex) {
            const commit = function () {
                const text = accentHex.value.trim();
                if (!text) { updateAppearance({ accent: '' }); return; }
                const value = text.charAt(0) === '#' ? text : '#' + text;
                if (!hexToRgb(value)) {
                    accentHex.classList.add('is-bad');
                    return;
                }
                accentHex.classList.remove('is-bad');
                updateAppearance({ accent: value.toLowerCase() });
            };
            accentHex.addEventListener('change', commit);
            accentHex.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') { e.preventDefault(); commit(); accentHex.blur(); }
            });
        }
        if (uiScaleRange) {
            uiScaleRange.addEventListener('input', function () {
                updateAppearance({ zoom: Number(uiScaleRange.value) });
            });
        }
        if (ambientRange) {
            ambientRange.addEventListener('input', function () {
                updateAppearance({ ambient: Number(ambientRange.value) });
            });
        }
        if (lyricScaleRange) {
            lyricScaleRange.addEventListener('input', function () {
                if (lyricScaleRange) lyricScaleRange.setAttribute('aria-valuetext', lyricScaleRange.value + '%');
                updateAppearance({ lyricScale: Number(lyricScaleRange.value) });
            });
        }
        if (lyricTransToggle) {
            lyricTransToggle.addEventListener('click', function () {
                updateAppearance({ lyricTrans: appearance.lyricTrans === 'off' ? 'on' : 'off' });
            });
        }
        if (lyricIdleToggle) {
            lyricIdleToggle.addEventListener('click', function () {
                updateAppearance({ lyricIdle: appearance.lyricIdle === 'on' ? 'off' : 'on' });
                if (appearance.lyricIdle === 'on') scheduleFsIdle();
                else clearFsIdleState();
            });
        }
        if (lyricOffsetRange) {
            lyricOffsetRange.addEventListener('input', function () {
                updateAppearance({ lyricOffset: Number(lyricOffsetRange.value) });
                if (lyricOffsetBadge) {
                    const v = Math.max(-5, Math.min(5, Number(lyricOffsetRange.value) || 0));
                    lyricOffsetBadge.textContent = (v > 0 ? '+' : '') + v.toFixed(1) + 's';
                }
                currentLyricIdx = -1;
                updateLyricHighlight();
            });
        }
        if (desktopLyricToggle) {
            desktopLyricToggle.addEventListener('click', function () {
                updateAppearance({ desktopLyric: appearance.desktopLyric === 'on' ? 'off' : 'on' });
            });
        }
        if (winPinBtn) {
            winPinBtn.addEventListener('click', function () {
                updateAppearance({ pinTop: appearance.pinTop === 'on' ? 'off' : 'on' });
            });
        }
        if (cornersGroup) {
            cornersGroup.addEventListener('click', function (e) {
                const btn = e.target.closest('[data-radius]');
                if (btn) updateAppearance({ radius: Number(btn.dataset.radius) });
            });
        }
        if (glassToggle) {
            glassToggle.addEventListener('click', function () {
                updateAppearance({ glass: appearance.glass === 'off' ? 'on' : 'off' });
            });
        }
        if (motionToggle) {
            motionToggle.addEventListener('click', function () {
                updateAppearance({ motion: appearance.motion === 'off' ? 'on' : 'off' });
            });
        }
        if (appearanceReset) {
            appearanceReset.addEventListener('click', function () {
                updateAppearance(Object.assign({}, APPEARANCE_DEFAULT));
            });
        }
        // 浅色/深色快捷按钮：跟着换到对应的预设，别让预设令牌把明暗按死。
        document.querySelectorAll('[data-theme-choice]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const target = btn.dataset.themeChoice === 'dark' ? 'vinyl' : 'frost';
                const preset = APPEARANCE_PRESETS[target];
                if ((preset.theme === 'dark') !== (appearance.preset === 'vinyl' || appearance.preset === 'midnight')) {
                    applyPreset(target);
                } else {
                    applyAppearance(Object.assign({}, appearance, { preset: target }));
                    saveAppearanceSoon();
                }
            });
        });
        if (window.electronAPI && window.electronAPI.desktopLyric && window.electronAPI.desktopLyric.onClosed) {
            window.electronAPI.desktopLyric.onClosed(function () {
                // 小窗自己点 × 关掉时，把设置里的开关也拉回「关」，避免下次启动又弹出来。
                desktopLyricApplied = false;
                if (appearance.desktopLyric === 'on') updateAppearance({ desktopLyric: 'off' });
            });
        }
    }


    // ============ 睡眠定时 ============
    let sleepEndAt = 0;
    let sleepTicker = 0;
    let sleepMinutes = 0;
    let sleepFadeFrom = 0;
    const SLEEP_FADE_MS = 10000;
    const SLEEP_NOTE_DEFAULT = '到点自动暂停播放，程序不会关。适合睡前听歌、放着音乐睡着的情况。';

    function formatCountdown(ms) {
        const total = Math.max(0, Math.ceil(ms / 1000));
        const m = Math.floor(total / 60);
        const s = total % 60;
        return m + ':' + (s < 10 ? '0' : '') + s;
    }

    function renderSleepUI() {
        sleepChips.forEach(chip => {
            const on = Number(chip.dataset.min) === sleepMinutes;
            chip.classList.toggle('is-active', on);
            chip.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        if (sleepBadge) sleepBadge.textContent = sleepMinutes ? formatCountdown(sleepEndAt - Date.now()) : '关闭';
    }

    function stopSleepTicker() {
        if (sleepTicker) {
            clearInterval(sleepTicker);
            sleepTicker = 0;
        }
    }

    function clearSleepTimer(silent) {
        stopSleepTicker();
        sleepMinutes = 0;
        sleepEndAt = 0;
        if (sleepFadeFrom > 0) applyVolume(sleepFadeFrom);
        sleepFadeFrom = 0;
        renderSleepUI();
        if (sleepNote) sleepNote.textContent = SLEEP_NOTE_DEFAULT;
        if (!silent) showToast('睡眠定时已关闭');
    }

    function setSleepTimer(minutes) {
        const mins = Math.max(0, Math.round(Number(minutes) || 0));
        if (mins <= 0) {
            clearSleepTimer(false);
            return;
        }
        sleepMinutes = mins;
        sleepEndAt = Date.now() + mins * 60000;
        sleepFadeFrom = Math.round(audio.volume * 100) || 100;
        stopSleepTicker();
        renderSleepUI();
        if (sleepNote) {
            const clock = new Date(sleepEndAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
            sleepNote.textContent = '将在 ' + clock + ' 自动暂停播放，最后 10 秒音量淡出，可以随时改时长或关闭。';
        }
        sleepTicker = setInterval(() => {
            const remain = sleepEndAt - Date.now();
            if (remain <= 0) {
                clearSleepTimer(true);
                if (!audio.paused) {
                    audio.pause();
                    setPlayIcon(false);
                }
                showToast('睡眠定时到，已暂停播放');
                return;
            }
            if (remain <= SLEEP_FADE_MS && !audio.paused && sleepFadeFrom > 0) {
                const target = Math.max(0.02, (remain / SLEEP_FADE_MS) * (sleepFadeFrom / 100));
                audio.volume = Math.min(audio.volume, target);
            }
            renderSleepUI();
        }, 1000);
        showToast('已设置睡眠定时 ' + mins + ' 分钟');
    }

    function openSettingsModal() {
        settingsFocusReturn = document.activeElement;
        settingsModal.classList.add('show');
        settingsBtn.setAttribute('aria-expanded', 'true');
        renderChangelog();
        loadSettings();
        renderSleepUI();
        refreshDiagInfo();
        pruneSearchCache();
        refreshSearchCacheInfo();
        setTimeout(() => settingsClose.focus(), 80);
    }


    // ============ 更新日志（设置里那一栏） ============
    // 只放一句话摘要；完整说明在项目的更新日志文档里。
    const VERSION_LOG = [
        ["v1.13.21","12-25","电脑端：第一次运行、且一个音源都没配时，会弹一次说明，讲清「听澜本身不带音源地址」以及怎么填，并给一个「打开配置文件位置」按钮直接定位到 data 目录；点「以后再说」或配置完成后不再打扰，未配置时搜索照旧提示。仓库侧：源码改为标准 MIT 许可，历史发布说明归档进 docs/releases。","Windows"],
        ["v1.13.20","12-23","电脑端：新增中英双语，设置页最上方可一键切换界面语言并记住选择；静态界面、动态提示、播放条、桌面歌词小窗和系统报错框全部跟随，连收集诊断时的失败原因也有英文；更新日志正文保留中文原文，英文界面在提示行里写明。仓库同时提供 README.en.md 英文说明。","Windows"],
        ["v1.13.19","12-21","电脑端：备份导出的版本号也改成从更新日志自动读取，不再写死；补上版本号一致性自检，CI 里八处对不上就红。","Windows"],
        ["v1.13.18","12-19","电脑端：界面上的版本号改成从更新日志自动读取，不再写死在页面里；修掉上一版界面仍显示 v1.13.16 的问题。"],
        ["v1.13.17","12-19","只有 C 盘的单分区电脑不再被拦在启动前：放在系统盘先弹一次风险提示，选「仍然继续」即以本文件夹 data 目录运行，选择会记住；解压在不可写目录时数据和缓存自动回落到 %LOCALAPPDATA%\\听澜。修掉报错框里写死的旧文件夹名，窗口图标在缺 png 时按实际存在的文件回落。"],
        ["v1.13.16","12-18","Pro 功能全部开放：3D 环绕和环绕速度调节不再需要授权码，免费可用；移除设置里的授权面板、机器码和激活流程，主进程不再保留授权校验代码。"],
        ["v1.13.15","12-14","彻底清掉代码里剩下的第三方来源代号：内部统一改成 a/b/c，界面、筛选按钮、列表角标、搜索缓存键全部跟着换。旧收藏、播放记录、续播位置在读取时自动迁移成新代号，不用手动清数据。顺带修掉「来源 B 备份结果把数组下标当成来源」的老问题。"],
        ["v1.13.14","12-13","电脑端：把第三方接口地址从代码里移出去，改由程序目录下的 data/sources.json 提供，留空则对应功能降级为「未配置音源」；三个检索位的显示名也在这份配置里改。"],
        ["v1.13.13","12-13","电脑端：全屏左上角关闭按钮重做。180×160 的透明点击区收回 44×44（上面那块空白不再误触退出全屏）；深色主题下按钮后面的淡色方块消失；控件自动隐藏时按钮不再跟着消失成幽灵热区。圆盘和叉号视觉位置不变。","Windows"],
        ["v1.13.12","12-13","电脑端：全屏关闭按钮的透明点击区从左上角 96×76 扩到 180×160，圆盘上方、左侧、下方都能点；圆盘和叉号视觉位置不变。","Windows"],
        ["v1.13.11","12-13","电脑端：补上漏掉的 1.5.1（音源并发测速）；并明确两处没有的版本：桌面端没有 1.13.3，也没有 1.6.4，1.6.3 之后直接到 1.7.0。现在从 v1.0.0 到本版共 106 个版本。","Windows"],
        ["v1.13.10","12-13","电脑端：设置里的更新日志补全到 v1.0.0 起，从首版到本版共 104 个版本，倒序排列，可滚动查看全部历史。","Windows"],
        ["v1.13.9","12-13","电脑端：设置里的更新日志先补到 1.10.3，共 12 条；关闭按钮点击区、舞台移除、平台筛选对比度和 Win7 完整特效的改动都能查到。","Windows"],
        ["v1.13.8","12-13","电脑端：全屏关闭按钮的点击区扩大到左上角 96×76，圆盘周围整块都能点；控件自动隐藏时关闭键仍可点。","Windows"],
        ["v1.13.7","12-13","电脑端：去掉整个歌词舞台（全屏「舞台」入口、18 款样式和舞台数据桥），全屏歌词保留。","Windows"],
        ["v1.13.6","12-13","电脑端：修复深色模式下平台筛选按钮文字看不清；去掉球面 3D 后保留 18 款 Folia 风格。","Windows"],
        ["v1.13.5","12-13","电脑端：去掉球面 3D 歌词舞台，恢复 18 款 Folia 风格；Win7/8 不再降级为轻量模式，完整特效与 Win10/11 一致。","Windows"],
        ["v1.13.4","12-12","电脑端：曾新增球面 3D 歌词舞台，歌词沿 X、Y、Z 球面环轨排布，样式增至 19 款；桌面端没有单独发布 1.13.3，安卓端有；球面 3D 已在 1.13.7 整个移除。","Windows"],
        ["v1.13.2","12-12","电脑端：图标统一成海螺标志（白底黑螺方块），窗口、任务栏、设置页和安装目录图标与安卓端对齐；替换 1.13.1 的双音符。","Windows"],
        ["v1.13.1","12-12","电脑端：图标恢复成最初提供的蓝色双音符，替换上一版误用的四根声波柱；窗口、任务栏和设置页图标同步换回。","Windows"],
        ["v1.13.0","12-12","电脑端：版本号跟安卓 1.13.0 对齐。电脑端原本就有下载当前歌曲、音质标准/较高/无损/3D 环绕、导入歌单、导入备份、3D 环绕速度、播放诊断；这轮安卓端把这些补齐，电脑端界面不改，双端能力齐平。","Windows"],
        ["v1.12.0","12-12","电脑端：更新日志改成「版本号 + 电脑端： + 内容」单段排版，去掉平台徽章和右侧日期；窗口和任务栏图标换成声波柱；与安卓 1.12.0 对齐。当时的 Win7/8 轻量检测已在 1.13.5 取消。","Windows"],
        ["v1.11.0","12-12","Windows 版新增「歌词舞台」：全屏右上角「舞台」入口，18 款 Folia 风格歌词视觉（流光/心象/云阶/浮名/群唱/倾诉/回环/莫奈/镜台/时计/商籁/凝彩/绘光/雾笺/隐喻/花火/町景/静止），逐字点亮、封面配色、6 秒自动收起按钮、进度拖动。当时的 Win7/8 轻量模式已在 1.13.5 取消，整个舞台在 1.13.7 移除。","Windows"],
        ["v1.10.3","12-12","新增桌面歌词：设置里打开后，屏幕底部出现一个独立置顶小窗，显示当前歌词、译文和下一句，可拖动换位置、点 × 关闭，切歌和暂停会同步。歌词偏移支持 -5 到 +5 秒微调，负数是歌词提前、正数是延后，全屏歌词和桌面歌词一起生效。标题栏加窗口置顶图钉，开启后听澜始终浮在其他窗口上面。","Windows"],
        ["v1.10.2","12-11","更新日志从这一版开始标注平台。Windows 版新增「歌词显示」一栏：全屏歌词字号可在 80%–140% 之间调，译文能单独关掉，打开自动隐藏后播放时 3 秒不动鼠标会收起顶栏和底栏，动一下鼠标立即回来。","Windows"],
        ["v1.10.1","12-11","全屏歌词底栏左侧的播放模式和下载按钮重做：从没有底色的 44px 点击区、17px 图标，改成 46px 圆形玻璃按钮、22px 图标，并补上悬停和禁用态；中央上一首/下一首抬到 42px、播放键 56px，下方控件统一到 44–56px 点击区。"],
        ["v1.10.0","12-11","界面控件重做：平台筛选从四枚独立胶囊收成一条分段轨道；搜索失败时的「重试 / 跳过这首 / 复制诊断」并成一组动作按钮，主动作统一用主色；搜索、弹窗和队列里的小按钮收成 28/36 高度、6/8 圆角，设置里的「恢复默认」也不再是下划线文字。"],
        ["v1.9.19","12-11","队列搜索支持引号短语了：`\"歌手 2\"` 会当成一整段匹配（英文双引号或中文引号都行），不再被空格拆开；`-\"歌手 2\"` 可以整段排除。普通不带引号的词仍然按空格分开。"],
        ["v1.9.18","12-11","队列搜索支持排除词了：在词前面加减号，例如「测试 -05」留下含测试的歌、把第 05 首排掉；只写「-05」也能单独排除。减号本身不参与搜索，高亮只标正常词。"],
        ["v1.9.17","12-11","队列筛选没结果时，空态里直接给一个「清空筛选」按钮，点一下恢复完整队列并把光标放回搜索框，不用再去点输入框右边的叉。"],
        ["v1.9.16","12-11","如果这首歌是靠专辑名才被筛出来的，歌手行会临时补上「专辑：…」并高亮命中词，不再出现“筛出来了却看不出为什么”；平时不显示，列表不会变长。"],
        ["v1.9.15","12-11","队列筛选的结果里，命中的词会用淡蓝底标出来——歌名和歌手行都能看到为什么这首歌被筛出，多词重叠也不会标成两层。"],
        ["v1.9.14","12-11","队列搜索可以空格拆词了：输入「测试 05」两个词都要命中，歌名、歌手、专辑可以混着组合，不用把完整歌名打全；多打几个空格也不影响。"],
        ["v1.9.13","12-11","队列筛选时如果正好把正在播放的歌筛掉了，搜索框下面会出现一条提示和「回到它」：点一下清空筛选并滚回当前这首歌，不用自己翻列表找。"],
        ["v1.9.12","12-11","播放队列里能直接找歌：输入歌名、歌手或专辑即时筛选，标题显示「共 N 首 · 筛出 M 首」；筛选时拖动和 Alt+↑↓ 暂时停用，清空搜索框就恢复排序。关掉队列会清空筛选，下次打开不会只剩几首。"],
        ["v1.9.11","12-11","播放队列拖过的顺序现在会写进 data：收藏（按当前筛选）和最近播放退出重开仍保留，列表里新出现的歌仍留在原位；队列底栏新增「恢复默认」，点一下把当前列表恢复成原始顺序并清掉这份记录。搜索顺序仍只在当前这次搜索内有效，重搜会清掉，避免下次搜同一个词时顺序错乱。"],
        ["v1.9.10","12-11","播放队列刷新时不再跳回顶部：切歌、翻页、拖动重绘都会保留你正在看的位置；当前这首歌被滚出视野或只剩一小截时，队列标题行右侧出现「回到当前」，点一下平滑滚回去，露出大半后自动收起。"],
        ["v1.9.9","12-11","播放队列拖动排序补上「边缘自动滚动」：按住一首歌拖到列表最上边或最下边约 30 多像素内，列表会自己往上/往下滚，越贴边滚得越快；滚的时候蓝线落点跟着鼠标走，手不用先滚轮再拖，长歌单也能一次拖到位。"],
        ["v1.9.8","12-11","播放队列的拖动顺序现在按「当前搜索 / 当前收藏筛选 / 最近播放」分别记住：切到别的页面再回来仍按你拖过的顺序，当前歌曲高亮不变。顺序只存在内存里，退出程序就恢复原样，不写盘，也不改搜索结果、收藏和播放历史的原始排列；列表里新出现的歌会留在自己原来的位置，不会把旧顺序打乱。"],
        ["v1.9.7","12-11","播放队列支持拖动排序：按住一首上下拖动就能调整这次播放顺序，拖到目标行上方或下方会显示一条蓝线，松手立即生效；当前播放的这首跟着新顺序走，蓝色高亮和「正在播放」标记不会丢。也能用 Alt+↑↓ 移动聚焦的那一首。只在当前队列内生效，不写回搜索结果、收藏和播放历史，重新搜索或切换页面后按那个列表的原始顺序重建。"],
        ["v1.9.6","12-11","播放条新增「播放队列」：右上角队列按钮打开当前歌单，显示每首歌的封面、歌手和平台，当前这首用蓝色高亮并标「正在播放」；点队列里的任意一首直接切过去，上一首/下一首切歌时队列同步移动，搜索筛选或切换收藏、最近播放后队列跟着当前列表更新"],
        ["v1.9.5","12-11","设置新增「搜索缓存」管理：能看到缓存了多少组关键词、占多大空间、最近和最旧的时间，可一键清理过期记录，也可两段式确认清空；启动时自动删掉超过 7 天的旧缓存，最多保留 20 组，清理范围只限搜索缓存，不动收藏和历史"],
        ["v1.9.4","12-11","搜索结果加本地缓存：同一个关键词 10 分钟内重搜直接出上次结果，不用等接口；再点一次「搜索」可强制刷新。断网或接口报错时自动回退到最近 7 天内的缓存，明确标注「离线结果」和时间，歌名、歌手、专辑、平台筛选都还能用"],
        ["v1.9.3","12-11","搜索结果新增平台筛选：全网搜出混合结果后，可点「音源 A / 音源 B / 音源 C」只看这一家，不重新请求；每个来源后面直接显示条数（如 B 20），计数和底部提示同步变成「筛选出 M / 共 N 首」，切歌只在筛出的列表里走"],
        ["v1.9.2","12-11","设置新增「数据备份 / 恢复」：收藏、播放历史、续播位置、最近搜索一键导出成 JSON 到 downloads，导入时先显示清单再合并，只补不覆盖、不删现有数据；备份只写本文件夹，不落系统盘"],
        ["v1.9.1","12-11","搜索框新增「最近搜索」：本地记住最近 10 个关键词，聚焦空输入框自动展开，点一条直接重搜；每条可单独删除，也能一键清空，不会把搜索词传到任何地方"],
        ["v1.9.0","12-11","我的收藏新增即时筛选：输入歌名、歌手或专辑即过滤列表，计数显示「共 N 首 · 筛选出 M 首」，无结果给提示；筛选状态按 Esc 或「清除」一键复原，筛选后播放/切歌在当前结果内进行"],
        ["v1.8.9","12-11","最近播放支持单条移除，移除后 4 秒内可「撤销」；「清空历史」改为按钮两段式确认（再点一次才清），不再弹系统对话框；清空时首页「接着听」同步消失，移除正在续播的那首歌也会清掉续播记录"],
        ["v1.8.8","12-11","新增「接着听」：记住上次播放的歌曲和进度（每 5 秒、暂停、关窗口时保存，保留 30 天），首页顶部出现续播卡片，一点就从上次的位置接着放；听到结尾的歌不再提示"],
        ["v1.8.7","12-11","设置里新增「播放诊断」一栏：显示日志真实路径和体积，可一键打开日志文件夹、两段式确认清空日志；买家发来诊断文字后可当场核对日志，不用再去猜 data/logs 在哪"],
        ["v1.8.6","12-11","3D 环绕兜底写进诊断：音源解不了码、拖不动 3D 时自动退回普通播放，同时往 play-diagnose.log 记一行 3d-fallback（歌曲、音质、音源域名、技术细节），弹提示后不再反复重试；「复制诊断」能直接看出是哪条音源不适配 3D"],
        ["v1.8.5","12-11","播放诊断上线：每次播放（成功或失败）都往程序目录 data/logs/play-diagnose.log 追加一行，记录歌曲、音质、候选域名、失败原因和用时，不记带签名的完整地址；失败面板新增「复制诊断」，一键把整段信息复制出来发我"],
        ["v1.8.4","12-11","播不出来时就地给下一步：失败原因不再挤成一行省略号，自动换行显示完整三条；右侧直接出现「重试」「跳过这首」两个按钮，点跳过立刻播下一首，不用回去重新搜索"],
        ["v1.8.3","12-10","换源加了总时限：整首歌从开始找音源到放弃最多 20 秒，慢音源再多也不会无限拖；播放条右侧新增「重试」按钮，一首歌彻底播不出来时可一键从头再换一轮音源，不用重新搜索"],
        ["v1.8.2","12-10","播放换源全程可见：每个音源最多等 9 秒，卡住就主动放弃换下一家，状态栏实时显示正在试第几家、失败原因（超时/格式不支持/网络错误/解码失败）；最后播不出来时列出最近三次失败原因，不再只有一句含糊提示"],
        ["v1.8.1","12-10","恢复会员曲的 VIP 标记：不再相信搜索接口的音质字段，改由主进程批量查官方详情接口拿到真实 fee，列表出来后再补标，不卡搜索；播放时一旦实际走了会员音源，也会即时补上标记，并让后续切歌直接走 VIP 链路"],
        ["v1.8.0","12-09","新增睡眠定时：15/30/60/90 分钟四档，到点自动暂停并在最后 10 秒把音量淡出，暂停后音量自动恢复；音量记忆（下次打开还是上次的响度）；键盘补齐 Shift+←→ 跳 30 秒、Ctrl+←→ 切歌、↑↓ 调音量，设置里加了快捷键对照表；修好中文输入法按回车直接触发搜索的问题"],
        ["v1.7.0","12-08","桌面端没有单独发布 1.6.4，1.6.3 之后直接到本版。早期版本曾区分免费版和 Pro 版；相关 Pro 专属功能在 v1.13.16 已对所有人免费开放，授权激活流程一并移除。"],
        ["v1.6.3","12-06","修好 3D 环绕在部分音源上一开就报「音频解码失败」的问题：不再给主播放器强制跨域（有些音源没开放跨域，会导致整首卡在 00:00），解码地址保留原有签名参数、失败自动退回普通音质，音质选择同步拨回「标准」，进度和歌词不再停住"],
        ["v1.6.2","12-06","推出安卓移动端：底部导航 + 全屏播放页，按钮和字号随屏幕宽度自适应，触控热区不小于 44px，刘海屏和平板都留了余量；桌面端和安卓端共用这一份更新日志"],
        ["v1.6.1","12-06","折叠按钮从标题栏挪到侧栏「浏览」这一行右侧，收起时就靠左边缘的小把手收回；设置齿轮放大到 38px，播放条右侧的循环、音质、音量整组放大一档"],
        ["v1.6.0","12-06","新增「素白」外观：纯白底、发丝线、#0057ff 主色、20 圆角搜索框，对齐豆包网页的克制感；同时收掉音源 A上的误标 VIP"],
        ["v1.5.3","12-06","标题栏左侧新增侧栏收起按钮，收起后左边缘保留一个滑动小把手可随时展开；状态会记住，Ctrl+B 也能切换"],
        ["v1.5.2","12-06","收藏和最近播放记住歌曲来自哪个平台，从这里点开 B / C 来源的歌不会再错播；首页歌单和推荐加缓存，断网也能秒开"],
        ["v1.5.1","12-06","音源并发测速：点一首歌时所有候选音源同时探测，哪条先能读出来就用哪条；实测会员曲 1.0 秒出声、试听片段 0.5 秒"],
        ["v1.5.0","12-06","全网搜索上线：音源 A + 音源 B + 音源 C三平台一次搜完，VIP 曲目多条音源自动轮换"],
        ["v1.4.2","12-06","换上新图标：黑白两版海螺方块，深色预设自动切黑底白标，浅色预设切白底黑标"],
        ["v1.4.1","12-06","去重：标题栏已经有图标和名字，删掉侧栏重复的 logo 块，侧栏直接从导航开始"],
        ["v1.4.0","12-06","专业级外壳改版：三区结构、整条贴底播放条、pill 导航、等宽卡片网格、面板扁平化"],
        ["v1.3.8","12-06","排版系统：小字统一放大一档、辅助文字对比度达标、标题上下留白 2:1、时间数字等宽"],
        ["v1.3.7","12-06","视觉精修：标题层级收紧、推荐卡去掉外框、侧栏选中态和播放键重做"],
        ["v1.3.6","12-06","设置里加了外观自定义：5 套预设、主色、缩放、氛围、圆角、毛玻璃、动效都能自己调"],
        ["v1.3.5","12-06","修好设置里下载位置读取失败：自动重试，还能点一下重读"],
        ["v1.3.4","12-05","设置齿轮移到窗口右上角，紧贴 − □ × 那一行的下沿"],
        ["v1.3.3","12-05","标识按圆盘中心重新居中，白卡里的主体不再偏左下"],
        ["v1.3.2","12-05","设置入口统一到内容区右上角，不再跟 − □ × 同一行"],
        ["v1.3.1","12-05","全屏关闭按钮的点击区收到 92×68，不再霸占左上整条"],
        ["v1.3.0","12-05","收尾版：exe 内嵌图标换新，更新日志和迁移说明补齐"],
        ["v1.2.35","12-05","侧栏标识瓦片放大到 42px、线条改回细版，小尺寸不再发黑"],
        ["v1.2.34","12-05","窗口标题栏用两圈简化标，侧栏用完整三圈标"],
        ["v1.2.33","12-05","图标去掉最内一圈、整体收紧留白，小尺寸线条加粗"],
        ["v1.2.32","12-05","图标改成统一的两圈半加粗螺旋，全尺寸一套画法"],
        ["v1.2.31","12-05","小尺寸 ico 改用两圈加粗螺旋，16–48px 不再糊成灰饼"],
        ["v1.2.30","12-05","标题栏小标换成简化螺旋，22px 不再糊成一团"],
        ["v1.2.29","12-05","品牌更名「听澜」，换螺旋波纹图标（白底黑线）"],
        ["v1.2.28","12-05","换新图标：白底黑螺（回声螺），窗口/侧栏标识同步换新"],
        ["v1.2.27","12-05","窄屏滚动时播放条自动让位，推荐卡片不再被切"],
        ["v1.2.26","12-05","设置里加了更新日志，可展开看全部版本"],
        ["v1.2.25","12-05","窄屏音量浮层：点喇叭弹滑块和静音键"],
        ["v1.2.24","12-05","窄屏播放条实底真正生效、贴死底栏、底栏提亮"],
        ["v1.2.23","12-05","窗口改按内容区算尺寸；验收改用真 Electron 渲染"],
        ["v1.2.22","12-05","窄屏胶囊收紧、播放条实底、推荐区上间距"],
        ["v1.2.21","12-05","修启动误弹「列表循环」提示"],
        ["v1.2.20","12-05","齿轮挪到内容区右上，与标题行对齐"],
        ["v1.2.19","12-05","设置入口从底栏移到标题栏右上"],
        ["v1.2.18","12-05","手机版导航栏沉到底部"],
        ["v1.2.17","12-05","窄屏保留喇叭按钮，不再整块砍掉音量"],
        ["v1.2.16","12-05","修深色播放条封面的白边"],
        ["v1.2.15","12-05","深色清空按钮提亮、窄屏按钮右移"],
        ["v1.2.14","12-05","搜索框清空按钮 + Esc 清空"],
        ["v1.2.13","11-30","品牌更名：音乐播放器 → 回响 / ECHO PLAYER"],
        ["v1.2.12","11-30","设置可改深浅主题、3D 环绕速度 5–8 秒"],
        ["v1.2.11","11-30","柔边视觉 + 3D 声像加宽、干湿比重调"],
        ["v1.2.10","11-29","全屏下拉与底栏状态同步"],
        ["v1.2.9","11-29","3D 环绕加整首歌绕头 360° 旋转"],
        ["v1.2.8","11-29","全屏关闭热区扩到整个左上角"],
        ["v1.2.7","11-29","3D 环绕支持实时流，并能导出 WAV"],
        ["v1.2.6","11-29","3D 环绕音上线（8 虚拟音箱 + HRTF）"],
        ["v1.2.5","11-29","全屏关闭按钮点击热区扩到 48px"],
        ["v1.2.4","11-29","修全屏音质 / 倍速下拉被底栏裁掉"],
        ["v1.2.3","11-29","下载托盘：进度、速度、取消、重试"],
        ["v1.2.2","11-29","设置弹层：下载目录可选择 / 打开 / 重置"],
        ["v1.2.1","11-29","数据清洗：本地存储和接口返回值按不可信输入处理"],
        ["v1.2.0","11-29","全套毛玻璃视觉定版，深浅双主题"],
        ["v1.1.0","11-29","搜索结果表头 + 匿名音源兜底"],
        ["v1.0.0","11-28","首版：搜索 / 播放 / 收藏 / 历史 / 下载 / 全屏歌词"],
    ];

    // 界面上的版本号一律取自更新日志首条，避免页面里写死后与版本脱节
    // 版本号的唯一来源：更新日志首条（VERSION_LOG[0][0]）。
    // 界面三处、备份导出、诊断文本全走这里，改版本只改 VERSION_LOG 一处。
    function appVersion() {
        var first = (typeof VERSION_LOG !== 'undefined' && VERSION_LOG[0]) ? VERSION_LOG[0][0] : '';
        return String(first || '').replace(/^v/, '');
    }

    function syncVersionLabels() {
        const cur = (VERSION_LOG[0] && VERSION_LOG[0][0]) || '';
        if (!cur) return;
        const badge = document.getElementById('versionBadge');
        if (badge) badge.textContent = cur;
        const foot = document.getElementById('settingsFooter');
        if (foot) foot.textContent = '版本 ' + cur + ' · 电脑端 · 播放记录和收藏仍保存在程序 data 目录';
        const cbadge = document.getElementById('changelogBadge');
        if (cbadge) cbadge.textContent = cur + ' · 电脑端';
    }

    function setChangelogExpanded(expanded) {
        const body = $('changelogBody');
        const toggle = $('changelogToggle');
        const hint = $('changelogHint');
        if (!body || !toggle) return;
        body.hidden = !expanded;
        toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        toggle.textContent = expanded ? '收起' : '展开';
        if (hint) hint.hidden = expanded;
        const section = body.closest('.changelog-section');
        if (section) section.classList.toggle('is-expanded', expanded);
        const narrow = window.matchMedia('(max-width: 760px)').matches;
        if (expanded && narrow) {
            // 展开后把日志顶到可见范围，别让人以为只加载了两行
            setTimeout(() => {
                const content = settingsModal.querySelector('.settings-content');
                if (content) {
                    const delta = body.getBoundingClientRect().top - content.getBoundingClientRect().top;
                    content.scrollTop = Math.max(0, content.scrollTop + delta - 64);
                }
            }, 30);
        }
    }

    function renderChangelog() {
        const list = $('changelogList');
        if (!list || list.dataset.ready === '1') return;
        list.innerHTML = VERSION_LOG.map(([ver, date, text, platform], i) => {
            const p = platform === 'Windows' ? '电脑端' : (platform === 'Android' ? '安卓端' : '');
            const body = String(text || '').replace(/^\s*(电脑端|Windows 版|安卓端|安卓版)\s*[：:]?\s*/, '');
            return '<div class="changelog-item' + (i === 0 ? ' is-current' : '') + '" role="listitem">' +
                '<span class="changelog-text"><span class="changelog-ver">' + ver + '</span>' +
                (p ? '<span class="changelog-platform is-' + platform.toLowerCase() + '">' + p + '：</span>' : '') +
                body + '</span>' +
            '</div>';
        }).join('');
        list.dataset.ready = '1';
        const hint = $('changelogHint');
        if (hint) hint.textContent = '从 ' + VERSION_LOG[VERSION_LOG.length - 1][0] + ' 到当前版，共 ' + VERSION_LOG.length + ' 个版本，倒序排列；按电脑端 / 安卓端标注。';
        const badge = $('changelogBadge');
        if (badge) {
            const platform = VERSION_LOG[0][3];
            badge.textContent = VERSION_LOG[0][0] + (platform ? ' · 电脑端' : '');
        }
    }

    const changelogToggle = $('changelogToggle');
    if (changelogToggle) {
        changelogToggle.addEventListener('click', () => {
            setChangelogExpanded(changelogToggle.getAttribute('aria-expanded') !== 'true');
        });
    }

    function closeSettingsModal() {
        settingsModal.classList.remove('show');
        settingsBtn.setAttribute('aria-expanded', 'false');
        if (settingsFocusReturn && typeof settingsFocusReturn.focus === 'function') {
            settingsFocusReturn.focus();
        }
    }

    async function selectDownloadDir() {
        if (!window.electronAPI || !window.electronAPI.chooseDownloadDir) {
            showToast('当前环境不支持自定义下载目录', true);
            return;
        }
        const label = chooseDownloadDirBtn.textContent;
        chooseDownloadDirBtn.disabled = true;
        chooseDownloadDirBtn.textContent = '选择中…';
        try {
            const result = await window.electronAPI.chooseDownloadDir();
            if (result && result.settings) renderSettings(result.settings);
            if (result && result.error) showToast(result.error, true);
            else if (result && !result.cancelled) showToast('下载位置已更新');
        } catch (e) {
            showToast('选择下载目录失败', true);
        } finally {
            chooseDownloadDirBtn.textContent = label;
            chooseDownloadDirBtn.disabled = !(window.electronAPI && window.electronAPI.getSettings);
        }
    }

    async function resetDownloadDir() {
        if (!window.electronAPI || !window.electronAPI.resetDownloadDir) return;
        resetDownloadDirBtn.disabled = true;
        try {
            const result = await window.electronAPI.resetDownloadDir();
            if (result && result.settings) renderSettings(result.settings);
            if (result && result.error) showToast(result.error, true);
            else showToast('已恢复默认下载位置');
        } catch (e) {
            showToast('恢复默认下载位置失败', true);
        }
    }

    function formatOrbitSpeed(value) {
        return value.toFixed(1) + ' 秒/圈';
    }

    function renderOrbitSpeed() {
        const pct = ((spatialOrbitPeriod - 5) / 3) * 100;
        if (orbitSpeedRange) {
            orbitSpeedRange.value = String(spatialOrbitPeriod);
            orbitSpeedRange.style.setProperty('--orbit-pct', pct.toFixed(2) + '%');
            orbitSpeedRange.setAttribute('aria-valuetext', formatOrbitSpeed(spatialOrbitPeriod));
        }
        if (orbitSpeedBadge) orbitSpeedBadge.textContent = formatOrbitSpeed(spatialOrbitPeriod);
    }

    function setOrbitSpeed(value, persist) {
        value = Math.round(Number(value) * 2) / 2;
        if (!Number.isFinite(value)) value = 6;
        spatialOrbitPeriod = Math.min(8, Math.max(5, value));
        if (persist) {
            try { localStorage.setItem(SPATIAL_PERIOD_KEY, String(spatialOrbitPeriod)); } catch (e) {}
        }
        renderOrbitSpeed();
    }

    async function openDownloadFolder() {
        if (!window.electronAPI || !window.electronAPI.openDownloadFolder) return;
        try {
            const result = await window.electronAPI.openDownloadFolder();
            if (result && result.error) showToast(result.error, true);
        } catch (e) {
            showToast('打开下载文件夹失败', true);
        }
    }

    if (settingsBtn) settingsBtn.addEventListener('click', openSettingsModal);
    if (mobileSettingsBtn) mobileSettingsBtn.addEventListener('click', openSettingsModal);
    sleepChips.forEach(chip => chip.addEventListener('click', () => setSleepTimer(chip.dataset.min)));
    renderSleepUI();
    if (settingsClose) settingsClose.addEventListener('click', closeSettingsModal);
    if (settingsModal) {
        settingsModal.addEventListener('click', e => {
            if (e.target === settingsModal) closeSettingsModal();
        });
    }
    if (chooseDownloadDirBtn) chooseDownloadDirBtn.addEventListener('click', selectDownloadDir);
    if (openDownloadDirBtn) openDownloadDirBtn.addEventListener('click', openDownloadFolder);
    if (resetDownloadDirBtn) resetDownloadDirBtn.addEventListener('click', resetDownloadDir);
    if (resumeCard) resumeCard.addEventListener('click', playResume);
    window.addEventListener('beforeunload', () => saveResumeState(true));
    if (openDiagDirBtn) openDiagDirBtn.addEventListener('click', openDiagFolder);
    if (clearDiagBtn) clearDiagBtn.addEventListener('click', clearDiagLog);
    if (pruneSearchCacheBtn) pruneSearchCacheBtn.addEventListener('click', pruneSearchCacheNow);
    if (clearSearchCacheBtn) clearSearchCacheBtn.addEventListener('click', clearSearchCache);
    if (orbitSpeedRange) {
        orbitSpeedRange.addEventListener('input', () => setOrbitSpeed(orbitSpeedRange.value, true));
    }
    renderOrbitSpeed();

    if (exportBackupBtn) exportBackupBtn.addEventListener('click', exportBackup);
    if (importBackupBtn) importBackupBtn.addEventListener('click', importBackup);
    if (backupCancelBtn) backupCancelBtn.addEventListener('click', closeBackupModal);
    if (backupConfirmBtn) backupConfirmBtn.addEventListener('click', mergeBackup);
    if (backupModal) backupModal.addEventListener('click', e => { if (e.target === backupModal) closeBackupModal(); });

    importPlaylistBtn.addEventListener('click', openImportModal);
    importCancel.addEventListener('click', closeImportModal);
    importModal.addEventListener('click', e => {
        if (e.target === importModal) closeImportModal();
    });
    playlistInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') importConfirm.click();
    });

    importConfirm.addEventListener('click', async () => {
        const id = parsePlaylistId(playlistInput.value);
        if (!id) { showToast('请输入有效的歌单 ID 或链接', true); return; }

        importConfirm.disabled = true;
        importConfirm.textContent = '导入中...';
        const mySearch = ++searchToken;

        try {
            const tracks = await window.MusicAPI.playlist(id);
            if (mySearch !== searchToken) return;
            const name = '歌单 ' + id;

            if (!tracks.length) throw new Error('歌单为空或接口不支持');

            const songs = tracks.map(t => ({
                id: t.id,
                name: t.name,
                ar: t.ar || t.artists || [],
                al: t.al || t.album || { picUrl: '' },
                fee: t.fee != null ? t.fee : 0,
                dt: t.dt || (t.duration || 0)
            }));

            closeImportModal();
            switchTab('search');
            setStatus(`已导入歌单「${name}」，共 ${songs.length} 首`);
            renderSearchResults(songs);
            setSearchList(currentList.slice());
            currentIndex = -1;
            highlightCurrent();
            updateNavButtons();
            searchKeyword = '';
            hasMoreResults = false;
            updateSearchFooter();
            showToast(`已导入 ${songs.length} 首歌`);
        } catch (e) {
            showToast('导入失败：' + e.message, true);
        } finally {
            importConfirm.disabled = false;
            importConfirm.textContent = '导入';
        }
    });

    // ============ 播放 ============
    async function playSong(song, forceRestart = false) {
        if (!forceRestart && currentSong && String(currentSong.id) === String(song.id)) {
            if (audio.paused) {
                playWithSpatial().catch(e => {
                    if (isAbortError(e)) return;
                });
            }
            return;
        }

        const myAttempt = ++playAttempt;
        showStatusActions(false);
        const songChanged = !currentSong || String(currentSong.id) !== String(song.id);
        currentSong = song;
        if (songChanged || forceRestart) {
            stopSpatialBuffer();
            spatialSyncToken++;
            spatialBuffer = null;
            spatialBufferUrl = '';
            spatialBufferRawUrl = '';
            spatialBufferPromise = null;
            spatialBufferPromiseUrl = '';
            currentPlayUrl = '';
            if (spatialEnabled) audio.muted = false;
        }
        song.triedVipFallback = false;
        song.refreshed = false;

        updateSongInfo(song);
        playPauseBtn.disabled = false;
        if (retryBtn) retryBtn.disabled = false;
        fsPlayPauseBtn.disabled = false;
        fsToggleBtn.disabled = false;
        downloadBtn.disabled = !!activeDownload || downloadBusy || !currentSong;
        fsDownloadBtn.disabled = !!activeDownload || downloadBusy || !currentSong;

        setPlayIcon(true);
        resetProgressUI();
        setPoster(coverUrl(song.cover, 500));

        addToHistory(song);

        if (songChanged || forceRestart) {
            clearLyricState();
            fetchLyric(song).then(({ lrc, tlyric }) => {
                if (myAttempt !== playAttempt) return;
                renderLyric(lrc, tlyric);
            });
        }

        const isVip = song.fee === 1 || song.fee === 4;
        const quality = getQuality();
        const playStartedAt = Date.now();
        lastPlayStartedAt = playStartedAt;

        if (isVip) {
            setStatus(`正在加载「${song.name}」（VIP 音源 · ${quality}）...`);
        } else {
            setStatus(`正在加载：${song.name}`);
        }

        const resolved = await resolveSongUrl(song);
        if (myAttempt !== playAttempt) return;

        const candidates = resolved.candidates || [];
        if (!candidates.length) {
            setPlayIcon(false);
            setStatus('所有音源都不可用：音源适配层没有返回地址', true);
            showStatusActions(true);
            recordPlayDiag('fail', song, quality, '', playStartedAt, ['音源适配层没有返回地址'], []);
            return;
        }
        const candidateHosts = candidates.map(c => hostLabel(c.url));

        isSwitching = true;
        try {
            try { audio.pause(); } catch (_) {}
            audio.currentTime = 0;

            let played = false;
            let budgetExhausted = false;
            const failures = [];
            const allHosts = candidateHosts.slice();
            const switchDeadline = Date.now() + AUDIO_SWITCH_BUDGET;
            const budgetLeft = () => switchDeadline - Date.now();

            for (let i = 0; i < candidates.length; i += 1) {
                const candidate = candidates[i];
                if (myAttempt !== playAttempt) return;
                const sourceName = candidate.source || ('音源 ' + (i + 1));
                if (budgetLeft() < 2000) { budgetExhausted = true; failures.push('换源总时长超过 ' + (AUDIO_SWITCH_BUDGET / 1000) + ' 秒'); break; }
                setStatus(`正在尝试 ${i + 1}/${candidates.length}：${sourceName}${isVip ? ' · ' + quality : ''}...`);
                try {
                    if (myAttempt !== playAttempt) return;
                    currentPlayUrl = candidate.url;
                    await playCandidate(candidate.url, budgetLeft());
                    played = true;
                    setStatus(`正在播放（${sourceName}${isVip ? ' · ' + quality : ''}）：${song.name}`);
                    recordPlayDiag('ok', song, quality, sourceName, playStartedAt, failures, allHosts);
                    break;
                } catch (e) {
                    if (isAbortError(e)) return;
                    const reason = describeAudioError(e);
                    failures.push(`${sourceName}：${reason}`);
                    if (i < candidates.length - 1) {
                        setStatus(`「${sourceName}」${reason}，换下一家...`);
                    }
                }
            }

            if (!played && budgetLeft() >= 2000) {
                try {
                    const extra = await window.MusicAPI.audioFallbacks(song, quality);
                    for (let i = 0; i < extra.length; i += 1) {
                        const candidate = extra[i];
                        if (myAttempt !== playAttempt) return;
                        const sourceName = candidate.source || ('备用音源 ' + (i + 1));
                        if (budgetLeft() < 2000) { budgetExhausted = true; failures.push('换源总时长超过 ' + (AUDIO_SWITCH_BUDGET / 1000) + ' 秒'); break; }
                        setStatus(`正在尝试备用 ${i + 1}/${extra.length}：${sourceName}...`);
                        allHosts.push(hostLabel(candidate.url));
                        try {
                            currentPlayUrl = candidate.url;
                            await playCandidate(candidate.url, budgetLeft());
                            played = true;
                            setStatus(`正在播放（${sourceName}${isVip ? ' · ' + quality : ''}）：${song.name}`);
                            recordPlayDiag('ok', song, quality, sourceName, playStartedAt, failures, allHosts);
                            break;
                        } catch (e) {
                            if (isAbortError(e)) return;
                            failures.push(`${sourceName}：${describeAudioError(e)}`);
                        }
                    }
                } catch (e) {
                    failures.push('备用音源：' + describeAudioError(e));
                }
            }

            if (!played) {
                setPlayIcon(false);
                const brief = failures.slice(-3).join('；');
                setStatus(brief ? `所有音源都不可用（${brief}）` : '所有音源都不可用（未知错误）', true);
                showStatusActions(true);
                recordPlayDiag('fail', song, quality, '', playStartedAt, failures, allHosts);
            }
        } finally {
            setTimeout(() => { isSwitching = false; }, 50);
        }
    }

    function playAtIndex(idx) {
        if (idx < 0 || idx >= currentList.length) return;
        currentIndex = idx;
        playSong(currentList[idx], true);
        highlightCurrent();
        updateNavButtons();
        refreshQueuePanelIfOpen(false);
        const el = document.querySelector(`.result-item[data-song-id="${currentList[idx].id}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function getNextIndex() {
        const len = currentList.length;
        if (!len) return -1;
        if (playMode === 'one') return currentIndex;
        if (playMode === 'shuffle') {
            if (len === 1) return 0;
            let next;
            do { next = Math.floor(Math.random() * len); } while (next === currentIndex);
            return next;
        }
        if (currentIndex < len - 1) return currentIndex + 1;
        return 0;
    }

    function getPrevIndex() {
        const len = currentList.length;
        if (!len) return -1;
        if (playMode === 'shuffle') {
            if (len === 1) return 0;
            let next;
            do { next = Math.floor(Math.random() * len); } while (next === currentIndex);
            return next;
        }
        if (currentIndex > 0) return currentIndex - 1;
        return len - 1;
    }

    // ============ 下载 ============
    let downloadBusy = false;
    let activeDownload = null;
    let downloadTask = null;
    const downloadProgressCache = new Map();
    const downloadDoneCache = new Map();

    function setDownloadButtons(disabled) {
        const off = !!disabled || !currentSong;
        downloadBtn.disabled = off;
        fsDownloadBtn.disabled = off;
    }

    function setDownloadTrayActions(cancel, retry, open, close) {
        if (downloadTrayCancel) downloadTrayCancel.hidden = !cancel;
        if (downloadTrayRetry) downloadTrayRetry.hidden = !retry;
        if (downloadTrayOpen) downloadTrayOpen.hidden = !open;
        if (downloadTrayClose) downloadTrayClose.hidden = !close;
    }

    function showDownloadTray(filename, mode) {
        if (!downloadTray) return;
        downloadTray.hidden = false;
        downloadTray.classList.toggle('is-error', mode === 'error');
        downloadTray.classList.toggle('is-done', mode === 'done');
        if (downloadTrayName) {
            downloadTrayName.textContent = filename || '正在下载';
            downloadTrayName.title = filename || '';
        }
        if (downloadTrayPercent) downloadTrayPercent.textContent = mode === 'done' ? '100%' : '—';
        if (downloadTrayBar) downloadTrayBar.style.width = mode === 'done' ? '100%' : '0%';
        if (downloadTrack) downloadTrack.classList.toggle('is-indeterminate', mode === 'preparing');
        if (downloadTrayState) downloadTrayState.textContent = mode === 'done' ? '已完成' : '准备下载';
        if (downloadTrayMeta) downloadTrayMeta.textContent = mode === 'done' ? '已保存到下载文件夹' : '正在获取下载地址…';
        setDownloadTrayActions(mode === 'progress', false, false, false);
        if (downloadTrayCancel) downloadTrayCancel.disabled = false;
        if (downloadTrayRetry) downloadTrayRetry.disabled = false;
        syncFsMenuTray();
    }

    function applyDownloadProgress(info) {
        if (!activeDownload || !info || info.id !== activeDownload.id) return;
        const received = Math.max(0, Number(info.receivedBytes) || 0);
        const total = Math.max(0, Number(info.totalBytes) || 0);
        const now = Date.now();
        let speed = Math.max(0, Number(info.bytesPerSecond) || 0);
        if (!speed && activeDownload.lastAt && now > activeDownload.lastAt && received >= activeDownload.lastBytes) {
            speed = Math.round((received - activeDownload.lastBytes) / ((now - activeDownload.lastAt) / 1000));
        }
        activeDownload.lastAt = now;
        activeDownload.lastBytes = received;
        activeDownload.receivedBytes = received;
        activeDownload.totalBytes = total;
        activeDownload.bytesPerSecond = speed;

        const percent = total > 0 ? Math.min(100, Math.round((received / total) * 100)) : 0;
        if (downloadTrayPercent) downloadTrayPercent.textContent = total > 0 ? percent + '%' : '—';
        if (downloadTrayBar) downloadTrayBar.style.width = total > 0 ? percent + '%' : '0%';
        if (downloadTrack) downloadTrack.classList.toggle('is-indeterminate', total <= 0);
        if (downloadTrayMeta) {
            const speedText = formatSpeed(speed);
            downloadTrayMeta.textContent = formatBytes(received) +
                (total > 0 ? ' / ' + formatBytes(total) : '') +
                (speedText ? ' · ' + speedText : '');
        }
        if (downloadTrayState) downloadTrayState.textContent = '下载中';
        setDownloadTrayActions(true, false, false, false);
    }

    function consumeDownloadEvents(id) {
        const progress = downloadProgressCache.get(id);
        if (progress) applyDownloadProgress(progress);
        const done = downloadDoneCache.get(id);
        if (done) finishDownload(done);
    }

    function finishDownload(info) {
        if (!info || !info.id) return;
        if (!downloadTask || downloadTask.id !== info.id) return;
        activeDownload = null;
        downloadBusy = false;
        downloadTask.state = info.state;
        const filename = info.filename || downloadTask.filename;
        const total = info.totalBytes || downloadTask.totalBytes || 0;
        const received = info.receivedBytes || downloadTask.receivedBytes || 0;

        downloadTray.hidden = false;
        downloadTray.classList.toggle('is-done', info.state === 'completed');
        downloadTray.classList.toggle('is-error', info.state === 'interrupted');
        if (downloadTrayName) {
            downloadTrayName.textContent = filename || '下载任务';
            downloadTrayName.title = filename || '';
        }
        if (downloadTrayBar) downloadTrayBar.style.width = info.state === 'completed' ? '100%' : (total > 0 ? Math.round((received / total) * 100) + '%' : '0%');
        if (downloadTrack) downloadTrack.classList.remove('is-indeterminate');
        if (downloadTrayPercent) {
            downloadTrayPercent.textContent = info.state === 'completed' ? '100%' : (total > 0 ? Math.round((received / total) * 100) + '%' : '—');
        }
        if (downloadTrayMeta) {
            downloadTrayMeta.textContent = formatBytes(received) + (total > 0 ? ' / ' + formatBytes(total) : '');
        }
        if (info.state === 'completed') {
            if (downloadTrayState) downloadTrayState.textContent = '已保存到下载文件夹';
            setDownloadTrayActions(false, false, true, true);
        } else if (info.state === 'cancelled') {
            if (downloadTrayState) downloadTrayState.textContent = '已取消';
            setDownloadTrayActions(false, false, false, true);
        } else {
            if (downloadTrayState) downloadTrayState.textContent = info.error || '下载中断';
            setDownloadTrayActions(false, true, false, true);
        }
        setDownloadButtons(false);
    }

    async function downloadSpatialVersion(song, sourceUrl) {
        if (!window.electronAPI || !window.electronAPI.saveAudioBuffer) {
            throw new Error('当前环境不支持保存 3D 音频');
        }
        setStatus('正在解码 3D 环绕音频…');
        if (downloadTrayState) downloadTrayState.textContent = '解码 3D 音频';
        if (downloadTrayMeta) downloadTrayMeta.textContent = '正在下载原始音频并解码…';
        const finalUrl = await resolveSpatialAudioUrl(sourceUrl);
        const res = await fetch(finalUrl, { cache: 'no-store' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.arrayBuffer();
        const tmpCtx = new (window.AudioContext || window.webkitAudioContext)();
        let decoded;
        try {
            decoded = await tmpCtx.decodeAudioData(data);
        } finally {
            try { tmpCtx.close(); } catch (_) {}
        }
        setStatus('正在渲染 3D 环绕，完成后自动保存…');
        if (downloadTrayState) downloadTrayState.textContent = '渲染 3D';
        if (downloadTrayMeta) downloadTrayMeta.textContent = '8 虚拟音箱 + HRTF 离线渲染中，请稍候…';
        const rendered = await renderSpatialAudio(decoded);
        const wav = audioBufferToWav(rendered);
        const filename = sanitizeFilename(`${song.artist} - ${song.name} (3D环绕).wav`);
        const result = await window.electronAPI.saveAudioBuffer(filename, wav);
        if (!result || result.ok === false) throw new Error((result && result.error) || '保存失败');
        if (downloadTray) downloadTray.hidden = true;
        downloadTask = null;
        activeDownload = null;
        setDownloadButtons(false);
        showToast(`已保存 3D 环绕版：${result.filename || filename}`);
    }

    async function downloadCurrent() {
        if (downloadBusy || activeDownload || !currentSong) return;
        const song = currentSong;
        downloadBusy = true;
        setDownloadButtons(true);
        downloadTask = { id: '', filename: '', state: 'preparing', receivedBytes: 0, totalBytes: 0 };
        showDownloadTray(`${song.artist} - ${song.name}`, 'preparing');

        try {
            const resolved = await resolveSongUrl(song);
            if (!resolved.url) throw new Error('无法获取下载链接');
            if (currentQuality === 'spatial') {
                await downloadSpatialVersion(song, resolved.url);
                return;
            }
            const filename = sanitizeFilename(`${song.artist} - ${song.name}`);

            if (window.electronAPI && window.electronAPI.download) {
                const result = await window.electronAPI.download(resolved.url, filename);
                if (!result || result.ok === false) throw new Error((result && result.error) || '下载请求被拒绝');
                if (!result.id) throw new Error('下载任务未创建');

                const task = {
                    id: String(result.id),
                    filename: result.filename || filename,
                    state: 'progress',
                    receivedBytes: 0,
                    totalBytes: 0,
                    bytesPerSecond: 0,
                    lastAt: 0,
                    lastBytes: 0
                };
                activeDownload = task;
                downloadTask = task;
                showDownloadTray(task.filename, 'progress');
                consumeDownloadEvents(task.id);
                return;
            }

            // 非 Electron 环境保底：浏览器直接触发下载，没有进度回调。
            let blobUrl = null;
            try {
                const res = await fetch(resolved.url, { mode: 'cors' });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const blob = await res.blob();
                if (blob.size < 1024) throw new Error('文件过小');
                blobUrl = URL.createObjectURL(blob);
            } catch (err) {}

            const a = document.createElement('a');
            const isElectron = /Electron/i.test(navigator.userAgent);
            if (blobUrl) {
                a.href = blobUrl;
                a.download = filename;
            } else {
                a.href = resolved.url;
                a.download = filename;
                if (!isElectron) {
                    a.target = '_blank';
                    a.rel = 'noopener';
                }
            }
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            if (blobUrl) setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
            showToast(blobUrl ? `已下载：${filename}` : '已打开音频链接，可右键另存为', !blobUrl);
            downloadTask = null;
            if (downloadTray) downloadTray.hidden = true;
        } catch (e) {
            activeDownload = null;
            downloadTask = null;
            if (downloadTray) downloadTray.hidden = true;
            showToast('下载失败：' + e.message, true);
        } finally {
            downloadBusy = false;
            setDownloadButtons(!!activeDownload);
        }
    }

    async function cancelActiveDownload() {
        if (!activeDownload || !window.electronAPI || !window.electronAPI.cancelDownload) return;
        const id = activeDownload.id;
        if (downloadTrayCancel) downloadTrayCancel.disabled = true;
        try {
            const result = await window.electronAPI.cancelDownload(id);
            if (!result || result.ok === false) {
                showToast((result && result.error) || '取消下载失败', true);
                if (downloadTrayCancel) downloadTrayCancel.disabled = false;
            }
        } catch (e) {
            if (downloadTrayCancel) downloadTrayCancel.disabled = false;
            showToast('取消下载失败', true);
        }
    }

    async function retryDownload() {
        if (activeDownload || !downloadTask || !downloadTask.id) return;
        if (!window.electronAPI || !window.electronAPI.retryDownload) return;
        if (downloadTrayRetry) downloadTrayRetry.disabled = true;
        try {
            const result = await window.electronAPI.retryDownload(downloadTask.id);
            if (!result || result.ok === false) {
                showToast((result && result.error) || '重试下载失败', true);
                if (downloadTrayRetry) downloadTrayRetry.disabled = false;
                return;
            }
            const task = {
                id: String(result.id),
                filename: result.filename || downloadTask.filename,
                state: 'progress',
                receivedBytes: 0,
                totalBytes: 0,
                bytesPerSecond: 0,
                lastAt: 0,
                lastBytes: 0
            };
            activeDownload = task;
            downloadTask = task;
            showDownloadTray(task.filename, 'progress');
            setDownloadButtons(true);
            consumeDownloadEvents(task.id);
        } catch (e) {
            showToast('重试下载失败', true);
            if (downloadTrayRetry) downloadTrayRetry.disabled = false;
        }
    }

    function closeDownloadTray() {
        if (activeDownload || downloadBusy) return;
        if (downloadTray) downloadTray.hidden = true;
        downloadTask = null;
    }

    downloadBtn.addEventListener('click', downloadCurrent);
    fsDownloadBtn.addEventListener('click', downloadCurrent);

    if (queueBtn) queueBtn.addEventListener('click', toggleQueuePanel);
    if (queueClose) queueClose.addEventListener('click', closeQueuePanel);
    if (queueCurrentBtn) {
        queueCurrentBtn.addEventListener('click', () => {
            if (!queueList) return;
            const active = queueList.querySelector('.queue-item.is-current');
            if (!active) return;
            active.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
    }
    if (queueResetOrderBtn) queueResetOrderBtn.addEventListener('click', resetCurrentQueueOrder);
    if (queueSearchInput) {
        queueSearchInput.addEventListener('input', () => setQueueFilter(queueSearchInput.value));
        queueSearchInput.addEventListener('keydown', e => {
            if (e.key !== 'Escape') return;
            e.preventDefault();
            e.stopPropagation();
            setQueueFilter('');
            queueSearchInput.blur();
        });
    }
    if (queueSearchClear) {
        queueSearchClear.addEventListener('click', clearQueueFilterAndFocus);
    }
    if (queueFilterLocate) {
        queueFilterLocate.addEventListener('click', () => {
            queueFilterQuery = '';
            if (queueSearchInput) queueSearchInput.value = '';
            syncQueueSearchClear();
            renderQueuePanel(true);
        });
    }
    if (queueList) {
        queueList.addEventListener('scroll', scheduleQueueCurrentButton, { passive: true });
        let queueDragFrom = -1;
        let queueDragMoved = false;
        let queueSuppressClickUntil = 0;
        let queueAutoScrollRaf = 0;
        let queueAutoScrollActive = false;
        let queueAutoScrollDir = 0;
        let queueAutoScrollSpeed = 0;
        let queueAutoScrollLastY = 0;

        function stopQueueAutoScroll() {
            queueAutoScrollActive = false;
            queueAutoScrollDir = 0;
            if (queueAutoScrollRaf) {
                cancelAnimationFrame(queueAutoScrollRaf);
                queueAutoScrollRaf = 0;
            }
        }

        // 鼠标停在列表上下边缘时，自己滚列表；滚完再按同一个鼠标坐标重算蓝线落点。
        function queueAutoScrollTick() {
            queueAutoScrollRaf = 0;
            if (!queueAutoScrollActive || queueDragFrom < 0 || !queueList) return;
            const maxScroll = queueList.scrollHeight - queueList.clientHeight;
            if (maxScroll > 0 && queueAutoScrollDir) {
                const before = queueList.scrollTop;
                const next = Math.max(0, Math.min(maxScroll, before + queueAutoScrollDir * queueAutoScrollSpeed));
                if (next !== before) {
                    queueList.scrollTop = next;
                    if (queueList.scrollTop !== before) {
                        // 滚到新的一行时，蓝线要跟着鼠标位置走，而不是留在原来那一行。
                        const pos = queueRowAtY(queueAutoScrollLastY);
                        if (pos) {
                            clearQueueDropMarks();
                            pos.row.classList.add(pos.after ? 'drop-after' : 'drop-before');
                        }
                    }
                }
                if (next <= 0 || next >= maxScroll) {
                    queueAutoScrollDir = 0;
                    queueAutoScrollActive = false;
                }
            }
            if (queueAutoScrollActive) queueAutoScrollRaf = requestAnimationFrame(queueAutoScrollTick);
        }

        function setQueueAutoScroll(clientY) {
            const rect = queueList.getBoundingClientRect();
            const edge = Math.min(44, Math.max(24, Math.round(rect.height * 0.14)));
            const topDist = clientY - rect.top;
            const bottomDist = rect.bottom - clientY;
            let dir = 0;
            let intensity = 0;
            if (topDist >= 0 && topDist < edge) {
                dir = -1;
                intensity = (edge - topDist) / edge;
            } else if (bottomDist >= 0 && bottomDist < edge) {
                dir = 1;
                intensity = (edge - bottomDist) / edge;
            }
            queueAutoScrollLastY = clientY;
            if (!dir) {
                stopQueueAutoScroll();
                return;
            }
            queueAutoScrollDir = dir;
            // 越贴边越快：约 4px/帧起步，贴边约 18px/帧（60fps 下约 1000px/秒）。
            queueAutoScrollSpeed = Math.max(4, Math.round(4 + 14 * Math.min(1, intensity)));
            queueAutoScrollActive = true;
            if (!queueAutoScrollRaf) queueAutoScrollRaf = requestAnimationFrame(queueAutoScrollTick);
        }

        queueList.addEventListener('click', e => {
            if (e.target.closest('.queue-empty-clear')) {
                e.preventDefault();
                clearQueueFilterAndFocus();
                return;
            }
            if (Date.now() < queueSuppressClickUntil) return;
            const row = e.target.closest('.queue-item');
            if (!row) return;
            const idx = Number(row.dataset.index);
            if (!Number.isInteger(idx) || idx < 0 || idx >= currentList.length) return;
            if (isQueueSongCurrent(currentList[idx]) && !audio.paused) return;
            playAtIndex(idx);
        });

        queueList.addEventListener('dragstart', e => {
            const row = e.target.closest('.queue-item');
            if (!row) return;
            stopQueueAutoScroll();
            queueDragFrom = Number(row.dataset.index);
            queueDragMoved = false;
            row.classList.add('is-dragging');
            if (e.dataTransfer) {
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', String(queueDragFrom));
            }
        });

        queueList.addEventListener('dragover', e => {
            if (queueDragFrom < 0) return;
            const pos = queueDropPosition(e);
            if (!pos) return;
            e.preventDefault();
            if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
            clearQueueDropMarks();
            pos.row.classList.add(pos.after ? 'drop-after' : 'drop-before');
            setQueueAutoScroll(e.clientY);
        });

        queueList.addEventListener('dragleave', e => {
            if (!queueList.contains(e.relatedTarget)) {
                clearQueueDropMarks();
                stopQueueAutoScroll();
            }
        });

        queueList.addEventListener('drop', e => {
            if (queueDragFrom < 0) return;
            const pos = queueDropPosition(e);
            if (!pos) return;
            e.preventDefault();
            stopQueueAutoScroll();
            const from = queueDragFrom;
            let to = pos.index + (pos.after ? 1 : 0);
            if (from < to) to -= 1;
            const movedTo = moveQueueItemTo(from, to);
            if (movedTo >= 0) queueDragMoved = true;
            clearQueueDropMarks();
            // 拖动后列表会整块重绘，源按钮可能已被移除；这里主动收尾，不能只等 dragend。
            if (queueDragMoved) queueSuppressClickUntil = Date.now() + 180;
            queueDragFrom = -1;
            queueDragMoved = false;
        });

        queueList.addEventListener('dragend', () => {
            stopQueueAutoScroll();
            clearQueueDropMarks();
            if (queueList) queueList.querySelectorAll('.queue-item.is-dragging').forEach(row => row.classList.remove('is-dragging'));
            if (queueDragMoved) queueSuppressClickUntil = Date.now() + 180;
            queueDragFrom = -1;
            queueDragMoved = false;
        });

        queueList.addEventListener('keydown', e => {
            if (queueFilterQuery.trim()) return;
            if (!e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
            const row = e.target.closest('.queue-item');
            if (!row) return;
            e.preventDefault();
            e.stopPropagation();
            const from = Number(row.dataset.index);
            const to = from + (e.key === 'ArrowUp' ? -1 : 1);
            const movedTo = moveQueueItemTo(from, to);
            if (movedTo < 0) return;
            const nextRow = queueList.querySelector(`.queue-item[data-index="${movedTo}"]`);
            if (nextRow) nextRow.focus();
        });
    }
    document.addEventListener('pointerdown', e => {
        if (!queuePanel || queuePanel.hidden) return;
        if (queuePanel.contains(e.target) || (queueBtn && queueBtn.contains(e.target))) return;
        closeQueuePanel();
    });
    if (downloadTrayCancel) downloadTrayCancel.addEventListener('click', cancelActiveDownload);
    if (downloadTrayRetry) downloadTrayRetry.addEventListener('click', retryDownload);
    if (downloadTrayOpen) downloadTrayOpen.addEventListener('click', openDownloadFolder);
    if (downloadTrayClose) downloadTrayClose.addEventListener('click', closeDownloadTray);

    if (window.electronAPI && window.electronAPI.onDownloadProgress) {
        window.electronAPI.onDownloadProgress(info => {
            if (!info || !info.id) return;
            downloadProgressCache.set(String(info.id), info);
            while (downloadProgressCache.size > 20) {
                downloadProgressCache.delete(downloadProgressCache.keys().next().value);
            }
            if (activeDownload && info.id === activeDownload.id) applyDownloadProgress(info);
        });
    }

    if (window.electronAPI && window.electronAPI.onDownloadDone) {
        window.electronAPI.onDownloadDone(info => {
            if (!info || !info.id) return;
            downloadDoneCache.set(String(info.id), info);
            while (downloadDoneCache.size > 20) {
                downloadDoneCache.delete(downloadDoneCache.keys().next().value);
            }
            if (activeDownload && info.id === activeDownload.id) finishDownload(info);
        });
    }

    // ============ 错误兜底 ============
    audio.addEventListener('error', async () => {
        if (!currentSong) return;
        // 主动换源期间由 playSong 的循环负责推进，这里不要再插一手，
        // 否则同一个地址失败会触发两套换源逻辑，互相抢播放器。
        if (isSwitching) return;
        const song = currentSong;
        const myAttempt = playAttempt;

        if (song.refreshed) {
            setStatus('该歌曲暂无可播放音源', true);
            setPlayIcon(false);
            return;
        }
        song.refreshed = true;

        const isVip = song.fee === 1 || song.fee === 4;
        const quality = getQuality();
        invalidateCache(song);

        isSwitching = true;
        try {
            if (isVip) {
                setStatus('当前音源播放失败，正在切换备用音源...');
                let extra = [];
                try {
                    extra = await window.MusicAPI.audioFallbacks(song, quality);
                } catch (e) {
                    extra = [];
                }
                if (myAttempt !== playAttempt) return;
                let played = false;
                let lastError = '';
                for (const candidate of extra) {
                    if (myAttempt !== playAttempt) return;
                    try {
                        const playUrl = candidate.url;
                        if (myAttempt !== playAttempt) return;
                        currentPlayUrl = playUrl;
                        setAudioSource(playUrl);
                        audio.playbackRate = getCurrentSpeed();
                        await playWithSpatial();
                        played = true;
                        setStatus(`已切换备用音源继续播放：${song.name}`);
                        break;
                    } catch (e) {
                        if (isAbortError(e)) return;
                        lastError = e.message || '播放失败';
                    }
                }
                if (!played) {
                    setStatus(`该歌曲暂无可播放音源${lastError ? '（' + lastError + '）' : ''}`, true);
                    setPlayIcon(false);
                }
            } else {
                setStatus('音频加载失败，尝试 VIP 音源...');
                const vip = await fetchVipUrl(song.id, quality);
                if (myAttempt !== playAttempt) return;
                if (vip.url) {
                    // 走到了会员音源，说明这首就是会员曲：补上标记，后续切歌也直接走 VIP 链路。
                    song.fee = 4;
                    applyRowVip(song);
                    urlCache.set(cacheKey(song, quality, true), { url: vip.url, ts: Date.now() });
                    const playUrl = vip.url;
                    if (myAttempt !== playAttempt) return;
                    currentPlayUrl = playUrl;
                    setAudioSource(playUrl);
                    audio.playbackRate = getCurrentSpeed();
                    playWithSpatial().catch((e) => {
                        if (isAbortError(e)) return;
                        setStatus('该歌曲暂无可播放音源', true);
                        setPlayIcon(false);
                    });
                } else {
                    setStatus(`音频加载失败：${vip.reason}`, true);
                    setPlayIcon(false);
                }
            }
        } finally {
            setTimeout(() => { isSwitching = false; }, 50);
        }
    });

    // ============ 事件绑定 ============
    prevBtn.addEventListener('click', () => {
        const idx = getPrevIndex();
        if (idx >= 0) playAtIndex(idx);
    });
    fsPrevBtn.addEventListener('click', () => {
        const idx = getPrevIndex();
        if (idx >= 0) playAtIndex(idx);
    });
    nextBtn.addEventListener('click', () => {
        const idx = getNextIndex();
        if (idx >= 0) playAtIndex(idx);
    });
    fsNextBtn.addEventListener('click', () => {
        const idx = getNextIndex();
        if (idx >= 0) playAtIndex(idx);
    });

    function playPrevTrack() {
        const idx = getPrevIndex();
        if (idx >= 0) playAtIndex(idx);
    }

    function playNextTrack() {
        const idx = getNextIndex();
        if (idx >= 0) playAtIndex(idx);
    }

    function onPlayPause() {
        if (!currentSong) return;
        if (audio.paused) {
            playWithSpatial().catch(e => {
                if (isAbortError(e)) return;
                setStatus('播放失败：' + e.message, true);
            });
        } else {
            audio.pause();
        }
    }
    playPauseBtn.addEventListener('click', onPlayPause);
    fsPlayPauseBtn.addEventListener('click', onPlayPause);

    audio.addEventListener('play', () => {
        setPlayIcon(true);
        scheduleFsIdle();
        if (spatialEnabled) {
            if (spatialCtx && spatialCtx.state === 'suspended') spatialCtx.resume().catch(() => {});
            syncSpatialPlayback();
        }
    });
    audio.addEventListener('pause', () => {
        saveResumeState(true);
        stopSpatialBuffer();
        stopSpatialStreamPlayback();
        if (isSwitching) return;
        setPlayIcon(false);
        clearFsIdleState();
    });
    audio.addEventListener('seeking', () => {
        stopSpatialBuffer();
        stopSpatialStreamPlayback();
    });
    audio.addEventListener('seeked', () => {
        if (!spatialEnabled || audio.paused) return;
        syncSpatialPlayback();
    });
    audio.addEventListener('ratechange', () => {
        if (spatialBufferSource) spatialBufferSource.playbackRate.value = audio.playbackRate || 1;
        if (spatialStreamAudio) spatialStreamAudio.playbackRate = audio.playbackRate || 1;
    });
    audio.addEventListener('ended', () => {
        stopSpatialBuffer();
        stopSpatialStreamPlayback();
    });

    audio.addEventListener('volumechange', () => {
        const pct = Math.round(audio.volume * 100);
        if (spatialMaster) {
            const target = spatialEnabled ? Math.max(0, Math.min(1, audio.volume)) : 0;
            spatialMaster.gain.setTargetAtTime(target, spatialCtx.currentTime, 0.04);
        }
        if (pct > 0) lastVolume = pct;
        volumeBar.value = pct;
        volumeBar.style.setProperty('--vol-pct', pct + '%');
        fsVolumeBar.value = pct;
        fsVolumeBar.style.setProperty('--vol-pct', pct + '%');
        updateVolIcon();
    });

    audio.addEventListener('loadedmetadata', () => {
        if (resumeSeekSeconds > 0 && isFinite(audio.duration) && audio.duration > 0) {
            const target = Math.min(resumeSeekSeconds, Math.max(0, audio.duration - 1));
            resumeSeekSeconds = 0;
            try { audio.currentTime = target; } catch (_) {}
        }
        if (isFinite(audio.duration) && audio.duration > 0) {
            durationEl.textContent = formatTime(audio.duration);
            fsDuration.textContent = formatTime(audio.duration);
            progressBar.disabled = false;
            fsProgressBar.disabled = false;
        }
    });

    audio.addEventListener('timeupdate', () => {
        saveResumeState(false);
        if (!isDraggingProgress) {
            currentTimeEl.textContent = formatTime(audio.currentTime);
            fsCurrentTime.textContent = formatTime(audio.currentTime);
            if (isFinite(audio.duration) && audio.duration > 0) {
                setProgressUI((audio.currentTime / audio.duration) * 1000, 1000);
            }
        }
        updateLyricHighlight();
    });

    audio.addEventListener('ended', () => {
        if (playMode === 'one') {
            audio.currentTime = 0;
            playWithSpatial().catch(() => setPlayIcon(false));
            return;
        }
        setPlayIcon(false);
        setProgressUI(0, 1000);
        currentTimeEl.textContent = '00:00';
        fsCurrentTime.textContent = '00:00';
        const idx = getNextIndex();
        if (idx >= 0) playAtIndex(idx);
    });

    // ============ 滑块拖动 ============
    function bindSliderDrag(bar, options) {
        options = options || {};
        const isProgress = options.isProgress !== false;

        bar.addEventListener('input', () => {
            const min = Number(bar.min) || 0;
            const max = Number(bar.max) || 100;
            const ratio = (Number(bar.value) - min) / (max - min);

            if (isProgress) {
                isDraggingProgress = true;
                bar.style.setProperty('--progress-pct', (ratio * 100) + '%');
                if (currentSong && isFinite(audio.duration) && audio.duration > 0) {
                    const t = ratio * audio.duration;
                    const txt = formatTime(t);
                    currentTimeEl.textContent = txt;
                    fsCurrentTime.textContent = txt;
                }
            } else {
                applyVolume(ratio * 100);
            }
        });

        bar.addEventListener('change', () => {
            if (!isProgress) return;
            isDraggingProgress = false;
            if (!currentSong || !isFinite(audio.duration) || audio.duration <= 0) return;
            const min = Number(bar.min) || 0;
            const max = Number(bar.max) || 100;
            const ratio = (Number(bar.value) - min) / (max - min);
            audio.currentTime = ratio * audio.duration;
        });

        bar.addEventListener('pointerup', () => {
            if (isProgress) isDraggingProgress = false;
        });
    }

    bindSliderDrag(progressBar, { isProgress: true });
    bindSliderDrag(fsProgressBar, { isProgress: true });
    bindSliderDrag(volumeBar, { isProgress: false });
    if (volPopoverBar) bindSliderDrag(volPopoverBar, { isProgress: false });
    bindSliderDrag(fsVolumeBar, { isProgress: false });

    // ============ 全屏 ============
    let fsIdleTimer = null;

    function clearFsIdleState() {
        if (fsIdleTimer) {
            clearTimeout(fsIdleTimer);
            fsIdleTimer = null;
        }
        fullscreen.classList.remove('is-idle');
    }

    function scheduleFsIdle() {
        clearFsIdleState();
        if (!fullscreen.classList.contains('show')) return;
        if (appearance.lyricIdle !== 'on') return;
        if (!audio || audio.paused) return;
        fsIdleTimer = setTimeout(function () {
            fsIdleTimer = null;
            if (!fullscreen.classList.contains('show')) return;
            if (appearance.lyricIdle !== 'on' || audio.paused) return;
            if (mvOpened || fsSpeedMenu.classList.contains('show') || fsQualityMenu.classList.contains('show')) return;
            fullscreen.classList.add('is-idle');
        }, 3000);
    }

    function openFullscreen() {
        if (!currentSong) {
            showToast('先播放一首歌再打开全屏', true);
            return;
        }
        if (document.activeElement && typeof document.activeElement.blur === 'function') document.activeElement.blur();
        fullscreen.classList.add('show');
        document.body.classList.add('fs-open');
        scheduleFsIdle();
    }
    function closeFullscreen() {
        fullscreen.classList.remove('show');
        document.body.classList.remove('fs-open');
        clearFsIdleState();
        fsSpeedMenu.classList.remove('show');
        fsQualityMenu.classList.remove('show');
        fsSpeedBtn.classList.remove('open');
        fsQualityBtn.classList.remove('open');
        syncFsMenuTray();
        closeMv();
    }
    openFsBtn.addEventListener('click', openFullscreen);
    fsToggleBtn.addEventListener('click', openFullscreen);
    fsClose.addEventListener('click', closeFullscreen);
    fullscreen.addEventListener('pointermove', scheduleFsIdle, { passive: true });
    fullscreen.addEventListener('pointerdown', scheduleFsIdle, { passive: true });
    fullscreen.addEventListener('wheel', scheduleFsIdle, { passive: true });

    // ============ MV ============
    let mvOpened = false;
    let mvTouchStartX = 0;
    let mvTouchStartY = 0;

    function openMv() {
        if (mvOpened) return;
        if (!currentSong) return;
        mvOpened = true;
        fsMvLayer.classList.add('show');
        fsMvLayer.classList.remove('closing');

        mvHint.classList.add('show');
        mvHint.textContent = '正在查找 MV...';
        mvVideo.style.display = 'none';

        fetchMvUrl(currentSong.id);
    }

    function closeMv() {
        if (!mvOpened) return;
        mvOpened = false;
        fsMvLayer.classList.add('closing');
        setTimeout(() => {
            fsMvLayer.classList.remove('show');
            fsMvLayer.classList.remove('closing');
            mvVideo.pause();
            mvVideo.src = '';
            mvHint.classList.remove('show');
        }, 250);
    }

    async function fetchMvUrl(songId) {
        // 原 MV 接口（song/detail + mv/url）随 apis.netstart.cn 一起关服；
        // 目前没有稳定的 CORS 可用 MV 源，先明确提示，避免请求死接口。
        mvVideo.removeAttribute('src');
        mvVideo.style.display = 'none';
        mvHint.textContent = 'MV 接口暂不可用（原 API 已关服）';
        mvHint.classList.add('show');
    }

    mvClose.addEventListener('click', closeMv);

    fsBody.addEventListener('touchstart', e => {
        if (!mvOpened && e.touches.length === 1) {
            mvTouchStartX = e.touches[0].clientX;
            mvTouchStartY = e.touches[0].clientY;
        }
    }, { passive: true });

    fsBody.addEventListener('touchend', e => {
        if (mvOpened || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - mvTouchStartX;
        const dy = e.changedTouches[0].clientY - mvTouchStartY;
        if (dx < -80 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            openMv();
        }
    }, { passive: true });

    fsMvLayer.addEventListener('touchstart', e => {
        if (mvOpened && e.touches.length === 1) {
            mvTouchStartX = e.touches[0].clientX;
            mvTouchStartY = e.touches[0].clientY;
        }
    }, { passive: true });

    fsMvLayer.addEventListener('touchend', e => {
        if (!mvOpened || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - mvTouchStartX;
        const dy = e.changedTouches[0].clientY - mvTouchStartY;
        if (dx > 80 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            closeMv();
        }
    }, { passive: true });

    // ============ 键盘快捷键 ============
    document.addEventListener('keydown', e => {
        const tag = (e.target.tagName || '').toLowerCase();
        const typing = tag === 'input' || tag === 'textarea' || tag === 'select';
        if (settingsModal && settingsModal.classList.contains('show')) {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeSettingsModal();
            }
            return;
        }
        if (e.key === 'Escape') {
            if (mvOpened) { closeMv(); return; }
            if (queuePanel && !queuePanel.hidden) { closeQueuePanel(); return; }
            if (fsSpeedMenu.classList.contains('show') || fsQualityMenu.classList.contains('show')) {
                fsSpeedMenu.classList.remove('show');
                fsQualityMenu.classList.remove('show');
                fsSpeedBtn.classList.remove('open');
                fsQualityBtn.classList.remove('open');
                return;
            }
            if (backupModal && backupModal.classList.contains('show')) { closeBackupModal(); return; }
            if (importModal.classList.contains('show')) { closeImportModal(); return; }
            if (fullscreen.classList.contains('show')) closeFullscreen();
        }
        if (typing) return;
        if (e.isComposing) return;
        if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) {
            if (fullscreen.classList.contains('show')) closeFullscreen();
            else openFullscreen();
        }
        if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey && !e.altKey) toggleMute();
        if ((e.key === 'd' || e.key === 'D') && !e.ctrlKey && !e.metaKey && !e.altKey) {
            if (currentSong && !downloading) downloadCurrent();
        }
        if ((e.key === ' ' || e.key === 'Space') && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            onPlayPause();
        }
        if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.altKey) {
            if (e.ctrlKey || e.metaKey) {
                e.preventDefault();
                if (e.key === 'ArrowLeft') playPrevTrack();
                else playNextTrack();
            } else if (currentSong) {
                e.preventDefault();
                const back = e.key === 'ArrowLeft';
                const step = e.shiftKey ? 30 : 5;
                const delta = back ? -step : step;
                const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
                audio.currentTime = Math.max(0, Math.min(dur || 1e9, audio.currentTime + delta));
            }
        }
        if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            const current = Math.round(audio.volume * 100);
            applyVolume(current + (e.key === 'ArrowUp' ? 5 : -5));
        }
        if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        }
    });

    // 搜索平台切换：立即重搜当前关键词
    const sourceSwitch = $('sourceSwitch');
    function syncSourceButtons() {
        if (!sourceSwitch) return;
        sourceSwitch.querySelectorAll('.source-btn').forEach(btn => {
            const on = btn.dataset.source === searchSource;
            btn.classList.toggle('is-active', on);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    }
    syncSourceButtons();
    if (sourceSwitch) {
        sourceSwitch.addEventListener('click', e => {
            const btn = e.target.closest('.source-btn');
            if (!btn) return;
            const next = btn.dataset.source;
            if (!next || next === searchSource) return;
            searchSource = next;
            try { localStorage.setItem('tl_search_source', searchSource); } catch (err) {}
            syncSourceButtons();
            if (searchInput.value.trim()) doSearch();
        });
    }

    // 侧栏收起 / 展开：标题栏按钮收起，左边缘浮标展开，状态会记住
    const appShell = document.getElementById('appShell');
    const sideToggleBtn = $('sideToggleBtn');
    const sideReopenBtn = $('sideReopenBtn');
    let sidebarCollapsed = false;
    try { sidebarCollapsed = localStorage.getItem('tl_side_collapsed') === '1'; } catch (e) {}

    function applySidebarState(animate) {
        if (!appShell) return;
        appShell.classList.toggle('is-side-collapsed', sidebarCollapsed);
        if (sideToggleBtn) {
            sideToggleBtn.title = sidebarCollapsed ? '展开侧栏' : '收起侧栏';
            sideToggleBtn.setAttribute('aria-label', sidebarCollapsed ? '展开侧栏' : '收起侧栏');
            sideToggleBtn.setAttribute('aria-expanded', sidebarCollapsed ? 'false' : 'true');
        }
        try { localStorage.setItem('tl_side_collapsed', sidebarCollapsed ? '1' : '0'); } catch (e) {}
    }

    applySidebarState(false);

    if (sideToggleBtn) {
        sideToggleBtn.addEventListener('click', () => {
            sidebarCollapsed = !sidebarCollapsed;
            applySidebarState(true);
        });
    }
    if (sideReopenBtn) {
        sideReopenBtn.addEventListener('click', () => {
            sidebarCollapsed = false;
            applySidebarState(true);
        });
    }
    document.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'b') {
            e.preventDefault();
            sidebarCollapsed = !sidebarCollapsed;
            applySidebarState(true);
        }
    });

    searchBtn.addEventListener('click', doSearch);
    searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.isComposing) doSearch();
        if (e.key === 'Escape') {
            if (searchInput.value) {
                e.preventDefault();
                searchInput.value = '';
                syncSearchClear();
                showHome();
                maybeShowRecentSearches();
            } else {
                hideRecentSearches();
            }
        }
    });
    document.addEventListener('click', e => {
        if (!searchRecent || searchRecent.hidden) return;
        if (searchInput.contains(e.target) || searchRecent.contains(e.target)) return;
        hideRecentSearches();
    });
    if ($('clearRecentSearch')) {
        $('clearRecentSearch').addEventListener('click', e => {
            e.stopPropagation();
            if (!recentSearches.length) return;
            recentSearches = [];
            saveRecentSearches();
            hideRecentSearches();
            showToast('已清空最近搜索');
            searchInput.focus();
        });
    }
    clearHistoryBtn.addEventListener('click', clearHistory);

    // ============ 鼠标按住拖动列表滚动 ============
    function enableDragScroll(el) {
        if (!el) return;
        let isDown = false;
        let startY = 0;
        let startScrollY = 0;
        let moved = false;

        function onMove(e) {
            if (!isDown) return;
            const dy = e.clientY - startY;
            if (!moved && Math.abs(dy) > 4) moved = true;
            if (moved) {
                window.scrollTo(0, startScrollY - dy);
                if (e.cancelable) e.preventDefault();
            }
        }

        function onUp() {
            if (!isDown) return;
            isDown = false;
            document.removeEventListener('pointermove', onMove);
            document.removeEventListener('pointerup', onUp);
            document.removeEventListener('pointercancel', onUp);

            if (moved) {
                const stopClick = ev => {
                    ev.stopPropagation();
                    ev.preventDefault();
                    document.removeEventListener('click', stopClick, true);
                };
                document.addEventListener('click', stopClick, true);
                setTimeout(() => document.removeEventListener('click', stopClick, true), 300);
            }
            moved = false;
        }

        el.addEventListener('pointerdown', e => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            if (e.target.closest('button')) return;

            isDown = true;
            moved = false;
            startY = e.clientY;
            startScrollY = window.scrollY || document.documentElement.scrollTop;

            document.addEventListener('pointermove', onMove);
            document.addEventListener('pointerup', onUp);
            document.addEventListener('pointercancel', onUp);
        });
    }

    enableDragScroll(searchResults);
    const searchSourceFilterEl = $('searchSourceFilter');
    if (searchSourceFilterEl) {
        searchSourceFilterEl.addEventListener('click', e => {
            const btn = e.target.closest('.source-chip');
            if (!btn) return;
            const key = btn.dataset.source;
            if (!key || key === searchSourceFilter) return;
            searchSourceFilter = key;
            paintSearchResults();
            applySearchStatus();
        });
    }
    enableDragScroll(favoritesList);
    if (favFilter) {
        favFilter.addEventListener('input', e => applyFavFilter(e.target.value));
        favFilter.addEventListener('keydown', e => {
            if (e.key === 'Escape') { e.target.value = ''; applyFavFilter(''); e.target.blur(); }
        });
    }
    if (favFilterClear) {
        favFilterClear.addEventListener('click', () => {
            if (favFilter) { favFilter.value = ''; favFilter.focus(); }
            applyFavFilter('');
        });
    }
    enableDragScroll(historyList);


    // 系统能力（各版本统一完整特效）
    if (window.electronAPI && window.electronAPI.systemInfo) {
        window.electronAPI.systemInfo().then(function (info) {
            window.TL_SYS = info || {};
            document.documentElement.dataset.osTier = (info && info.tier) || 'other';
        }).catch(function () { window.TL_SYS = { tier: 'other', lite: false }; });
    }
    // ============ 初始化 ============
    syncVersionLabels();
    pruneSearchCache();
    refreshSearchCacheInfo();
    renderFavorites();
    renderHistory();
    currentListType = 'search';
    currentList = [];
    updateNavButtons();
    setPlayMode('list', true);   // 启动时只恢复状态，不弹提示
    applySpeed(1);
    initAppearance();
    loadSettings();
    renderResumeCard();
    loadHomeData();
    searchInput.focus();
})();

/* 音源首启引导：一个端点都没配时，第一次运行就把「为什么搜不了歌」说清楚。
 * 点过任一按钮就记住，不再打扰；以后仍能从搜索时的状态提示找到线索。 */
(function sourcesGuide() {
    try {
        if (localStorage.getItem('tinglan-sources-guide-seen') === '1') return;
        var configured = true;
        try {
            configured = window.MusicAPI && typeof window.MusicAPI.configured === 'function'
                ? !!window.MusicAPI.configured() : true;
        } catch (e) { configured = true; }
        if (configured) return;
        var modal = document.getElementById('sourcesGuideModal');
        if (!modal) return;
        var close = function () {
            modal.classList.remove('show');
            try { localStorage.setItem('tinglan-sources-guide-seen', '1'); } catch (e) {}
        };
        var btnLater = document.getElementById('sourcesGuideLater');
        var btnOpen = document.getElementById('sourcesGuideOpen');
        if (btnLater) btnLater.addEventListener('click', close);
        if (btnOpen) btnOpen.addEventListener('click', function () {
            try {
                if (window.electronAPI && electronAPI.openDataFolder) electronAPI.openDataFolder();
            } catch (e) {}
            close();
        });
        setTimeout(function () { modal.classList.add('show'); }, 700);
    } catch (e) {}
})();