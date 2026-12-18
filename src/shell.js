(function () {
    'use strict';

    const bar = document.getElementById('windowBar');
    const minBtn = document.getElementById('winMinBtn');
    const maxBtn = document.getElementById('winMaxBtn');
    const closeBtn = document.getElementById('winCloseBtn');
    const api = window.electronAPI && window.electronAPI.window;

    function setMaximized(maximized) {
        document.body.classList.toggle('window-maximized', !!maximized);
        if (maxBtn) maxBtn.setAttribute('aria-label', maximized ? '还原窗口' : '最大化');
    }

    if (api) {
        if (minBtn) minBtn.addEventListener('click', () => api.minimize());
        if (maxBtn) maxBtn.addEventListener('click', () => api.toggleMaximize());
        if (closeBtn) closeBtn.addEventListener('click', () => api.close());

        if (bar) {
            bar.addEventListener('dblclick', (event) => {
                if (event.target.closest('.win-btn')) return;
                api.toggleMaximize();
            });
        }

        setMaximized(api.isMaximized ? api.isMaximized() : false);
        if (api.onMaximized) api.onMaximized(setMaximized);
    } else {
        // 网页预览时没有窗口控制，按钮保持可见但不做无效操作。
        [minBtn, maxBtn, closeBtn].forEach(btn => {
            if (btn) btn.addEventListener('click', () => {});
        });
    }
})();
