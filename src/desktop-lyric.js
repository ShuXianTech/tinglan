(function () {
    const titleEl = document.getElementById('dlTitle');
    const artistEl = document.getElementById('dlArtist');
    const textEl = document.getElementById('dlText');
    const transEl = document.getElementById('dlTrans');
    const nextEl = document.getElementById('dlNext');
    const closeBtn = document.getElementById('dlClose');
    let last = null;

    function render(payload) {
        if (!payload || typeof payload !== 'object') return;
        last = payload;
        titleEl.textContent = payload.title || '听澜';
        artistEl.textContent = payload.artist || '';
        document.body.classList.toggle('is-paused', !payload.playing);
        if (!payload.hasSong) {
            textEl.textContent = '正在等待播放';
            transEl.textContent = '';
            nextEl.textContent = '';
            return;
        }
        if (!payload.hasLyric) {
            textEl.textContent = payload.playing ? '这首歌暂无歌词' : '已暂停';
            transEl.textContent = '';
            nextEl.textContent = '';
            return;
        }
        textEl.textContent = payload.text || '♪';
        transEl.textContent = payload.trans || '';
        nextEl.textContent = payload.next ? '下一句  ' + payload.next : '';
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
