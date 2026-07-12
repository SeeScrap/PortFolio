/* Dark / Light theme toggle */
(function () {
    var root = document.documentElement;

    // Icons (24x24). Moon = light theme is off (dark). Sun = light theme on.
    var MOON = '<path d="M21.75 15.32a.75.75 0 0 0-1.075-.854 7 7 0 0 1-9.96-7.969.75.75 0 0 0-1.068-.854A8.5 8.5 0 1 0 21.75 15.32Z"/>';
    var SUN = '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">'
        + '<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>'
        + '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'
        + '</g>';

    // 1) Decide the initial theme: saved choice > system preference > dark.
    var saved = localStorage.getItem('theme');
    var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    var theme = saved || (prefersLight ? 'light' : 'dark');
    root.setAttribute('data-theme', theme);

    // 2) Wire up the toggle button once the nav exists.
    function setIcon(btn, theme) {
        btn.innerHTML = theme === 'light' ? MOON : SUN;
        btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
        btn.setAttribute('title', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    }

    document.addEventListener('DOMContentLoaded', function () {
        var btn = document.querySelector('.auth-links svg');
        if (!btn) return;
        btn.setAttribute('role', 'button');
        btn.setAttribute('tabindex', '0');
        setIcon(btn, root.getAttribute('data-theme'));

        function toggle() {
            var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            root.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            setIcon(btn, next);
        }

        btn.addEventListener('click', toggle);
        btn.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
        });
    });
})();
