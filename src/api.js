/* 音乐检索适配层：多来源聚合搜索 + 多音源兜底。
   所有第三方接口地址都不写在代码里，运行时从 data/sources.json 读
   （主进程读文件，preload 同步注入到 window.tinglanSources）。
   留空则对应能力自动降级，程序照常可用，只是搜不到东西。
   每个请求都带超时、重试和响应体上限，任何一家挂掉都不影响整体。 */
(function () {
    'use strict';

    const SRC = (window.tinglanSources && typeof window.tinglanSources === 'object') ? window.tinglanSources : {};
    const EP = (SRC.endpoints && typeof SRC.endpoints === 'object') ? SRC.endpoints : {};
    const LB = (SRC.labels && typeof SRC.labels === 'object') ? SRC.labels : {};

    function endpoint(name) {
        const value = EP[name];
        return typeof value === 'string' ? value.replace(/\s+/g, '').replace(/\/+$/, '') : '';
    }

    const CONFIG = {
        searchA: endpoint('searchA'),
        searchB: endpoint('searchB'),
        meting: (function () {
            const primary = endpoint('meting');
            const backup = endpoint('metingAlt');
            return primary || backup;
        })(),
        metingAlt: (function () {
            const primary = endpoint('meting');
            const backup = endpoint('metingAlt');
            return backup || primary;
        })(),
        extraA: endpoint('extraA'),
        extraB: endpoint('extraB'),
        outer: endpoint('outer'),
        feeApi: endpoint('feeApi'),
        timeout: 9000,
        audioTimeout: 6000,
        maxTextBytes: 4 * 1024 * 1024
    };

    // 三个检索位的显示名可在 sources.json 的 labels 里改，默认中性编号。
    function label(key, fallback) {
        const value = LB[key];
        return typeof value === 'string' && value.trim() ? value.trim().slice(0, 12) : fallback;
    }

    const SOURCES = {
        all: { name: label('all', '全网'), short: label('all', '全网') },
        a: { name: label('a', '音源 A'), short: label('a', 'A') },
        b: { name: label('b', '音源 B'), short: label('b', 'B') },
        c: { name: label('c', '音源 C'), short: label('c', 'C') }
    };

    // Meting 协议自己那套 server 名（不在代码里写死，随配置给）。
    const SERVERS = (SRC.servers && typeof SRC.servers === 'object') ? SRC.servers : {};
    function serverName(key) {
        const value = SERVERS[key];
        return typeof value === 'string' ? value.trim() : '';
    }

    // 至少配了一个检索接口才算能用；app.js 用这个决定是否提示去填配置。
    function configured() {
        return !!(CONFIG.searchA || CONFIG.searchB || CONFIG.meting || CONFIG.metingAlt);
    }

    // 热搜改为本地词条，避免再依赖一个容易关服的 hot 接口。
    const HOT_KEYWORDS = [
        '晴天', '稻香', '起风了', '后来', '孤勇者',
        '夜曲', '演员', '平凡之路', '光年之外', '漠河舞厅',
        '唯一', '如果可以'
    ];

    // 首页卡片用固定的歌单 ID 生成；内容通过 Meting 兼容接口读取。
    const HOME_PLAYLISTS = [
        { id: '3778678', name: '热歌榜', playCount: 128000000 },
        { id: '3779629', name: '新歌榜', playCount: 96000000 },
        { id: '2884035', name: '原创榜', playCount: 53000000 },
        { id: '19723756', name: '飙升榜', playCount: 87000000 },
        { id: '71384707', name: '华语金曲', playCount: 46000000 }
    ];
    const NEW_SONG_PLAYLIST = '3779629';

    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

    async function fetchText(url, timeout) {
        if (!url) throw new Error('未配置音源，请检查 data/sources.json');
        const ms = timeout || CONFIG.timeout;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), ms);
        try {
            const response = await fetch(url, { cache: 'no-store', signal: controller.signal });
            if (!response.ok) throw new Error('HTTP ' + response.status);
            const length = Number(response.headers.get('content-length') || 0);
            if (length && length > CONFIG.maxTextBytes) throw new Error('响应过大');
            const text = await response.text();
            if (text.length > CONFIG.maxTextBytes) throw new Error('响应过大');
            return text;
        } catch (e) {
            if (e && e.name === 'AbortError') throw new Error('请求超时');
            throw e;
        } finally {
            clearTimeout(timer);
        }
    }

    async function fetchJSON(url, timeout) {
        let lastError = null;
        for (let attempt = 0; attempt < 2; attempt += 1) {
            try {
                return JSON.parse(await fetchText(url, timeout));
            } catch (e) {
                lastError = e;
                const message = String((e && e.message) || '');
                if (attempt === 0 && !/HTTP 4\d\d/.test(message)) await sleep(400);
            }
        }
        throw lastError || new Error('请求失败');
    }

    function safeUrl(url) {
        const raw = String(url || '').trim();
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

    function songIdFromUrl(url) {
        try {
            return new URL(url, location.href).searchParams.get('id') || '';
        } catch (e) {
            const m = String(url || '').match(/[?&]id=([^&]+)/);
            return m ? decodeURIComponent(m[1]) : '';
        }
    }

    function clampId(value) {
        const id = String(value == null ? '' : value).trim();
        return /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(id) ? id : '';
    }

    // “晴天 (Live)” 和 “晴天” 视为同一首，避免聚合后被同名结果挤满。
    function dedupeKey(name, artist) {
        const n = String(name || '').toLowerCase()
            .replace(/[（(【\[][^）)】\]]*[）)】\]]/g, '')
            .replace(/[^\p{L}\p{N}]/gu, '');
        const a = String(artist || '').toLowerCase().split(/[\/、,&]/)[0].replace(/[^\p{L}\p{N}]/gu, '');
        return n + '|' + a;
    }

    function normalizeSourceA(item) {
        // 搜索接口回的 quality 基本是固定文案，拿它判断会员会误标，
        // 因此这一侧不标会员；会员曲目靠播放失败后的兜底链路解决。
        const fee = 0;
        const id = clampId(item.id);
        if (!/^\d{1,20}$/.test(id)) return null;
        return {
            id: id,
            name: item.song || item.name || '未知歌曲',
            ar: [{ name: item.singer || '未知' }],
            al: { name: item.album || '', picUrl: safeUrl(item.cover) },
            fee: fee,
            dt: 0,
            source: 'a'
        };
    }

    function normalizeSourceB(item) {
        const id = clampId(item.mid || item.id);
        if (!id) return null;
        const pay = String(item.pay || '');
        const fee = /付费|VIP|会员/i.test(pay) ? 4 : 0;
        let dt = 0;
        const m = String(item.interval || '').match(/(\d+)\s*分\s*(\d+)\s*秒/);
        if (m) dt = (Number(m[1]) * 60 + Number(m[2])) * 1000;
        return {
            id: id,
            name: item.song || item.name || '未知歌曲',
            ar: [{ name: item.singer || '未知' }],
            al: { name: item.album || '', picUrl: safeUrl(item.cover) },
            fee: fee,
            dt: dt,
            source: 'b',
            play: safeUrl(item.url) || ''
        };
    }

    function normalizeSourceC(item) {
        const id = clampId(songIdFromUrl(item.url));
        if (!id) return null;
        return {
            id: id,
            name: item.name || '未知歌曲',
            ar: [{ name: item.artist || '未知' }],
            al: { name: '', picUrl: safeUrl(item.pic) },
            fee: 0,
            dt: 0,
            source: 'c'
        };
    }

    function normalizeMeting(item) {
        const id = songIdFromUrl(item.url);
        if (!/^\d{1,20}$/.test(String(id || ''))) return null;
        return {
            id: id,
            name: item.name || '未知歌曲',
            ar: [{ name: item.artist || '未知' }],
            al: { name: '', picUrl: safeUrl(item.pic) },
            fee: 0,
            dt: 0,
            source: 'a'
        };
    }

    // ---------- 各平台搜索 ----------

    // Meting 兼容接口也能搜，作为主检索限流 / 故障时的第二来源。
    async function metingSearch(sourceKey, keyword, page, num) {
        const url = CONFIG.metingAlt + '?server=' + serverName(sourceKey) + '&type=search&id=' + encodeURIComponent(keyword);
        const data = await fetchJSON(url);
        if (!Array.isArray(data)) return [];
        const start = Math.max(0, (page - 1) * num);
        return data.slice(start, start + num);
    }

    async function searchSourceA(keyword, page, num) {
        if (!CONFIG.searchA && !CONFIG.metingAlt) return [];
        let list = [];
        try {
            if (!CONFIG.searchA) throw new Error('未配置 searchA');
            const url = CONFIG.searchA + '?word=' + encodeURIComponent(keyword) +
                '&page=' + page + '&num=' + num;
            const data = await fetchJSON(url);
            if (data && data.code === 200 && Array.isArray(data.data)) {
                list = data.data.map(normalizeSourceA).filter(Boolean);
            }
        } catch (e) {}
        if (list.length) return list;

        const backup = await metingSearch('a', keyword, page, num);
        return backup.map(item => {
            const id = songIdFromUrl(item.url);
            if (!/^\d{1,20}$/.test(String(id || ''))) return null;
            return {
                id: id,
                name: item.name || '未知歌曲',
                ar: [{ name: item.artist || '未知' }],
                al: { name: '', picUrl: safeUrl(item.pic) },
                fee: 0,
                dt: 0,
                source: 'a'
            };
        }).filter(Boolean);
    }

    async function searchSourceB(keyword, page, num) {
        if (!CONFIG.searchB && !CONFIG.metingAlt) return [];
        let list = [];
        try {
            if (!CONFIG.searchB) throw new Error('未配置 searchB');
            const url = CONFIG.searchB + '?word=' + encodeURIComponent(keyword) +
                '&page=' + page + '&num=' + num;
            const data = await fetchJSON(url);
            if (data && data.code === 200 && Array.isArray(data.data)) {
                list = data.data.map(normalizeSourceB).filter(Boolean);
            }
        } catch (e) {}
        if (list.length) return list;

        const backup = await metingSearch('b', keyword, page, num);
        return backup.map(normalizeItemB).filter(Boolean);
    }

    function normalizeItemB(item) {
        const id = clampId(songIdFromUrl(item.url));
        if (!id) return null;
        return {
            id: id,
            name: item.name || '未知歌曲',
            ar: [{ name: item.artist || '未知' }],
            al: { name: '', picUrl: safeUrl(item.pic) },
            fee: 0,
            dt: 0,
            source: 'b'
        };
    }

    async function searchSourceC(keyword, page, num) {
        if (!CONFIG.metingAlt || !serverName('c')) return [];
        const url = CONFIG.metingAlt + '?server=' + serverName('c') + '&type=search&id=' + encodeURIComponent(keyword);
        const data = await fetchJSON(url);
        if (!Array.isArray(data)) throw new Error('检索接口返回异常');
        const start = Math.max(0, (page - 1) * num);
        return data.slice(start, start + num).map(normalizeSourceC).filter(Boolean);
    }

    let seenKeyword = '';
    const seenKeys = new Set();

    async function search(keyword, page, num, source) {
        const p = Math.max(1, Number(page) || 1);
        const n = Math.max(1, Number(num) || 20);
        const key = String(source || 'all');
        const pick = key === 'a' || key === 'b' || key === 'c' ? key : 'all';

        // 每次重新搜（第 1 页）或换关键词都清空去重记录，否则同一关键词换个平台会搜不到东西。
        if (seenKeyword !== keyword || p === 1) {
            seenKeyword = keyword;
            seenKeys.clear();
        }

        const tasks = [];
        if (pick === 'all' || pick === 'a') tasks.push(searchSourceA);
        if (pick === 'all' || pick === 'b') tasks.push(searchSourceB);
        if (pick === 'all' || pick === 'c') tasks.push(searchSourceC);

        const settled = await Promise.allSettled(tasks.map(fn => fn(keyword, p, n)));
        let out = [];
        let anyMore = false;
        settled.forEach(res => {
            if (res.status !== 'fulfilled') return;
            const list = res.value || [];
            if (list.length >= n) anyMore = true;
            out = out.concat(list);
        });

        // 去重：同名词曲只保留先出现的一条（排在前面的源音源最全）。
        const merged = [];
        out.forEach(song => {
            const k = dedupeKey(song.name, (song.ar && song.ar[0] && song.ar[0].name) || '');
            if (seenKeys.has(k)) return;
            seenKeys.add(k);
            merged.push(song);
        });

        merged.sort((a, b) => {
            const w = { a: 0, c: 1, b: 2 };
            const wa = w[a.source] == null ? 9 : w[a.source];
            const wb = w[b.source] == null ? 9 : w[b.source];
            return wa - wb;
        });

        merged.hasMore = anyMore;
        return merged;
    }

    // ---------- 歌单 / 新歌 ----------

    async function playlist(id) {
        const url = CONFIG.metingAlt + '?server=' + serverName('a') + '&type=playlist&id=' + encodeURIComponent(id);
        const data = await fetchJSON(url);
        if (!Array.isArray(data)) throw new Error('歌单接口返回异常');
        return data.map(normalizeMeting).filter(song => song.id);
    }

    async function lyric(target) {
        const song = typeof target === 'object' && target ? target : { id: target, source: 'a' };
        const id = String(song.id || '');

        if (!song.source || song.source === 'a') {
            try {
                const data = await fetchJSON(CONFIG.searchA + '/lyric?id=' + encodeURIComponent(id));
                if (data && data.code === 200 && data.data && data.data.lrc) {
                    return { lrc: data.data.lrc || '', tlyric: data.data.trans || '' };
                }
            } catch (e) {}

            try {
                const url = CONFIG.metingAlt + '?server=' + serverName('a') + '&type=lrc&id=' + encodeURIComponent(id);
                return { lrc: await fetchText(url, CONFIG.timeout), tlyric: '' };
            } catch (e) {}
            try {
                const url = CONFIG.metingAlt + '?server=' + serverName('a') + '&type=lrc&id=' + encodeURIComponent(id);
                return { lrc: await fetchText(url, CONFIG.timeout), tlyric: '' };
            } catch (e) {}
            return { lrc: '', tlyric: '' };
        }

        const server = serverName(song.source === 'b' ? 'b' : 'c');
        try {
            const url = CONFIG.metingAlt + '?server=' + server + '&type=lrc&id=' + encodeURIComponent(id);
            const text = await fetchText(url, CONFIG.timeout);
            return { lrc: text || '', tlyric: '' };
        } catch (e) {}
        return { lrc: '', tlyric: '' };
    }

    // ---------- 音源 ----------

    // 未配置的端点会生成空地址，进候选队列前统一下掉，避免播放器去请求 ""。
    function cleanCandidates(list) {
        return (list || []).filter(item => item && item.url);
    }

    function metingUrl(sourceKey, type, id) {
        if (!CONFIG.meting) return '';
        return CONFIG.metingAlt + '?server=' + serverName(sourceKey) + '&type=' + type + '&id=' + encodeURIComponent(id);
    }

    function makeOuterAudioUrl(id) {
        const tpl = CONFIG.outer;
        if (!tpl) return '';
        return tpl.replace('{id}', encodeURIComponent(id));
    }

    async function fetchExtraAUrl(id) {
        try {
            const data = await fetchJSON(CONFIG.extraA + '/song/url?id=' + encodeURIComponent(id) +
                '&br=320000', CONFIG.audioTimeout);
            const item = data && Array.isArray(data.data) ? data.data[0] : null;
            const safe = item ? safeUrl(item.url) : '';
            if (safe) return { url: safe, source: '音源 A' };
        } catch (e) {}
        return null;
    }

    async function fetchExtraBUrl(id, quality) {
        try {
            const url = CONFIG.extraB + '?id=' + encodeURIComponent(id) +
                '&quality=' + encodeURIComponent(quality || 'standard');
            const data = await fetchJSON(url, CONFIG.audioTimeout);
            const safe = data && data.code === 200 ? safeUrl(data.url) : '';
            if (safe) return { url: safe, source: '音源 B' };
        } catch (e) {}
        return null;
    }

    async function fetchSourceBPlayUrl(id) {
        try {
            const data = await fetchJSON(CONFIG.searchB + '?mid=' + encodeURIComponent(id) + '&quality=4',
                CONFIG.audioTimeout);
            const inData = data && data.code === 200 ? data.data : null;
            const safe = inData ? safeUrl(inData.url) : '';
            if (safe) return { url: safe, quality: String(inData.quality || '') };
        } catch (e) {}
        return null;
    }

    async function audioCandidates(song) {
        const source = song && song.source ? song.source : 'a';

        if (source === 'b') {
            const list = [];
            let trial = song.play || '';
            if (!trial) {
                const detail = await fetchSourceBPlayUrl(song.id);
                trial = detail ? detail.url : '';
                if (detail && detail.quality) song.trialQuality = detail.quality;
            }
            if (trial) list.push({ url: trial, source: '试听片段' });
            list.push({ url: metingUrl('b', 'url', song.id), source: '音源 B' });
            return cleanCandidates(list);
        }

        if (source === 'c') {
            return cleanCandidates([{ url: metingUrl('c', 'url', song.id), source: '音源 C' }]);
        }

        // 会员曲目先走第三方直出，普通曲目先走外链模板（最快最稳）。
        if (song.fee === 1 || song.fee === 4) {
            return cleanCandidates([
                { url: metingUrl('a', 'url', song.id), source: '会员音源' },
                { url: CONFIG.metingAlt ? CONFIG.metingAlt + '?server=' + serverName('a') + '&type=url&id=' + encodeURIComponent(song.id) : '', source: '备用会员音源' },
                { url: makeOuterAudioUrl(song.id), source: '外链' }
            ]);
        }
        return cleanCandidates([
            { url: makeOuterAudioUrl(song.id), source: '外链' },
            { url: metingUrl('a', 'url', song.id), source: '音源 A' },
            { url: CONFIG.metingAlt ? CONFIG.metingAlt + '?server=' + serverName('a') + '&type=url&id=' + encodeURIComponent(song.id) : '', source: '音源 B' }
        ]);
    }

    async function platformBackups(source, song) {
        try {
            const items = await metingSearch(source, song.name, 1, 6);
            return items.map(item => {
                const id = clampId(songIdFromUrl(item.url));
                return id ? { url: metingUrl(source, 'url', id), source: '备选音源' } : null;
            }).filter(Boolean).slice(0, 3);
        } catch (e) {
            return [];
        }
    }

    async function crossSearchA(song) {
        // 版权受限时的最后一条：用同名歌曲去另一个源找一条能播的。
        try {
            const pool = await searchSourceA(song.name, 1, 8);
            const want = dedupeKey(song.name, song.ar && song.ar[0] && song.ar[0].name);
            const hit = pool.find(x => dedupeKey(x.name, x.ar[0].name) === want) || pool[0];
            if (!hit || !hit.id) return [];
            const chain = await audioCandidates(hit);
            return chain.slice(0, 2).map(c => ({ url: c.url, source: '跨来源 · ' + c.source }));
        } catch (e) {
            return [];
        }
    }

    async function audioFallbacks(song, quality) {
        const source = song && song.source ? song.source : 'a';
        const list = [];

        if (source === 'c' || source === 'b') {
            const backups = await platformBackups(source, song);
            list.push(...backups);
            const cross = await crossSearchA(song);
            list.push(...cross);
            return list.slice(0, 4);
        }

        const tk = await fetchExtraAUrl(song.id);
        if (tk) list.push(tk);
        const ff = await fetchExtraBUrl(song.id, quality);
        if (ff) list.push(ff);
        return list.slice(0, 3);
    }

    async function homePlaylists() {
        const list = await Promise.all(HOME_PLAYLISTS.map(async seed => {
            try {
                const songs = await playlist(seed.id);
                return {
                    id: seed.id,
                    name: seed.name,
                    playCount: seed.playCount,
                    picUrl: (songs[0] && songs[0].al && songs[0].al.picUrl) || ''
                };
            } catch (e) {
                return { id: seed.id, name: seed.name, playCount: seed.playCount, picUrl: '' };
            }
        }));
        return list;
    }

    async function newSongs() {
        const songs = await playlist(NEW_SONG_PLAYLIST);
        if (!songs.length) throw new Error('新歌歌单为空');
        return songs.slice(0, 12).map(song => ({
            name: song.name,
            picUrl: song.al && song.al.picUrl || '',
            song: {
                name: song.name,
                artists: song.ar,
                album: { picUrl: song.al && song.al.picUrl || '' }
            }
        }));
    }

    window.MusicAPI = {
        config: CONFIG,
        sources: SOURCES,
        hotKeywords: HOT_KEYWORDS,
        configured: configured,
        search: search,
        playlist: playlist,
        lyric: lyric,
        audioCandidates: audioCandidates,
        audioFallbacks: audioFallbacks,
        homePlaylists: homePlaylists,
        newSongs: newSongs
    };
})();
