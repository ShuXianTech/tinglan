(function () {
    'use strict';
    var KEY = 'music-player-theme';
    var root = document.documentElement;

    function current() {
        return root.dataset.theme === 'dark' ? 'dark' : 'light';
    }

    function syncButtons(theme) {
        var next = theme === 'dark' ? '浅色' : '深色';
        document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
            btn.setAttribute('aria-label', '切换' + next + '模式');
            btn.title = '切换' + next + '模式';
            btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
        });
    }

    function syncChoices(theme) {
        document.querySelectorAll('[data-theme-choice]').forEach(function (btn) {
            var active = btn.dataset.themeChoice === theme;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        var badge = document.getElementById('themeBadge');
        if (badge) badge.textContent = theme === 'dark' ? '深色' : '浅色';
    }

    function apply(theme, persist) {
        theme = theme === 'dark' ? 'dark' : 'light';
        root.dataset.theme = theme;
        if (persist) {
            try { localStorage.setItem(KEY, theme); } catch (e) {}
        }
        syncButtons(theme);
        syncChoices(theme);
    }

    function toggle() {
        apply(current() === 'dark' ? 'light' : 'dark', true);
    }

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            toggle();
        });
    });

    document.querySelectorAll('[data-theme-choice]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            apply(btn.dataset.themeChoice, true);
        });
    });

    syncButtons(current());
    syncChoices(current());
})();
