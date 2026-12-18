(function () {
    'use strict';
    try {
        var t = localStorage.getItem('music-player-theme');
        document.documentElement.dataset.theme = t === 'dark' ? 'dark' : 'light';
    } catch (e) {
        document.documentElement.dataset.theme = 'light';
    }
})();
