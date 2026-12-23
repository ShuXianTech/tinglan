(function () {
    const params = new URLSearchParams(location.search);
    const hasLang = params.has('lang');
    const LANG = hasLang
        ? (params.get('lang') === 'en' ? 'en' : 'zh')
        : ((String(navigator.language || 'zh').toLowerCase().indexOf('zh') === 0) ? 'zh' : 'en');

    const L = LANG === 'en'
        ? {
            brand: 'TingLan',
            waiting: 'Waiting for playback',
            noLyric: 'No lyrics for this track',
            paused: 'Paused',
            next: 'Next  ',
            title: 'TingLan · Desktop lyrics',
            close: 'Close desktop lyrics'
        }
        : {
            brand: '听澜',
            waiting: '正在等待播放',
            noLyric: '这首歌暂无歌词',
            paused: '已暂停',
            next: '下一句  ',
            title: '听澜 · 桌面歌词',
            close: '关闭桌面歌词'
        };

    const titleEl = document.getElementById('dlTitle');
    const artistEl = document.getElementById('dlArtist');
    const textEl = document.getElementById('dlText');
    const transEl = document.getElementById('dlTrans');
    const nextEl = document.getElementById('dlNext');
    const closeBtn = document.getElementById('dlClose');
    let last = null;

    document.documentElement.lang = LANG === 'en' ? 'en' : 'zh-CN';
    document.title = L.title;
    if (closeBtn) {
        closeBtn.title = L.close;
        closeBtn.setAttribute('aria-label', L.close);
    }
    if (titleEl) titleEl.textContent = L.brand;
    if (textEl) textEl.textContent = L.waiting;

    function render(payload) {
        if (!payload || typeof payload !== 'object') return;
        last = payload;
        titleEl.textContent = payload.title || L.brand;
        artistEl.textContent = payload.artist || '';
        document.body.classList.toggle('is-paused', !payload.playing);
        if (!payload.hasSong) {
            textEl.textContent = L.waiting;
            transEl.textContent = '';
            nextEl.textContent = '';
            return;
        }
        if (!payload.hasLyric) {
            textEl.textContent = payload.playing ? L.noLyric : L.paused;
            transEl.textContent = '';
            nextEl.textContent = '';
            return;
        }
        textEl.textContent = payload.text || '♪';
        transEl.textContent = payload.trans || '';
        nextEl.textContent = payload.next ? L.next + payload.next : '';
    }

    if (window.electronAPI && window.electronAPI.desktopLyric) {
        window.electronAPI.desktopLyric.onUpdate(render);
        closeBtn.addEventListener('click', function () {
            window.electronAPI.desktopLyric.close();
        });
    } else {
        closeBtn.addEventListener('click', function () { window.close(); });
    }

    // 小窗没有系统边框，双击歌词区也允许关闭，方便触屏/远程操作。
    document.querySelector('.dl-main').addEventListener('dblclick', function () {
        if (window.electronAPI && window.electronAPI.desktopLyric) window.electronAPI.desktopLyric.close();
    });
})();
