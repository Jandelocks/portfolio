/* ==========================================================================
   Jandel L. Escalera, portfolio interactions
   Plain JavaScript, no dependencies.
   ========================================================================== */
(function () {
    'use strict';

    var root = document.documentElement;
    var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
    var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

    /* Theme toggle ------------------------------------------------------- */
    var toggle = $('#theme-toggle');
    var themeMeta = $('meta[name="theme-color"]');

    function syncTheme() {
        var dark = root.getAttribute('data-theme') === 'dark';
        if (toggle) toggle.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' theme');
        if (themeMeta) themeMeta.setAttribute('content', dark ? '#0b0f12' : '#f6f8f8');
    }

    if (toggle) {
        toggle.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
            syncTheme();
        });
    }
    syncTheme();

    /* Mobile menu -------------------------------------------------------- */
    var menuToggle = $('#menu-toggle');
    var mobileNav = $('#mobile-nav');

    function setMenu(open) {
        if (!menuToggle || !mobileNav) return;
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        mobileNav.classList.toggle('hidden', !open);
    }
    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
        });
        $$('a', mobileNav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
                setMenu(false);
                menuToggle.focus();
            }
        });
    }

    /* Project filter ----------------------------------------------------- */
    var filters = $$('.filter-btn');
    var projects = $$('#project-list .project');

    filters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var group = btn.getAttribute('data-filter');
            filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
            projects.forEach(function (p) {
                p.hidden = !(group === 'all' || p.getAttribute('data-group') === group);
            });
            // The first visible project loses its top rule/padding via :first-child only when it is
            // the first DOM child, so mark the visible first explicitly.
            var first = true;
            projects.forEach(function (p) {
                if (p.hidden) return;
                p.classList.toggle('is-first', first);
                first = false;
            });
        });
    });

    /* Scroll spy: mark the nav link of the section in view -------------- */
    var links = $$('#site-nav .nav-link');
    if ('IntersectionObserver' in window && links.length) {
        var map = {};
        links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                links.forEach(function (a) { a.removeAttribute('aria-current'); });
                var a = map[entry.target.id];
                if (a) a.setAttribute('aria-current', 'true');
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        Object.keys(map).forEach(function (id) {
            var el = document.getElementById(id);
            if (el) spy.observe(el);
        });
    }

    /* Live Philippine time ---------------------------------------------- */
    var clocks = $$('[data-clock]');
    var formatter = null;
    try {
        formatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit' });
    } catch (e) { /* Intl timezone unsupported: leave placeholder */ }

    function tick() {
        if (!formatter) return;
        var text = formatter.format(new Date());
        clocks.forEach(function (c) { c.textContent = text; });
    }
    tick();
    window.setInterval(tick, 30000);

    /* Copy email --------------------------------------------------------- */
    var copyButton = $('#copy-email');
    var status = $('#copy-status');

    function announce(label, message) {
        var span = $('.copy-label', copyButton);
        if (span) span.textContent = label;
        if (status) status.textContent = message;
        window.setTimeout(function () {
            if (span) span.textContent = 'Copy email';
            if (status) status.textContent = '';
        }, 2200);
    }

    if (copyButton) {
        copyButton.addEventListener('click', function () {
            var email = copyButton.getAttribute('data-email');
            var done = function () { announce('Copied', 'Email address copied to clipboard'); };
            var fail = function () { announce('Press Ctrl+C', 'Select the address above and copy it'); };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(done, fail);
            } else {
                fail();
            }
        });
    }

    /* Footer year -------------------------------------------------------- */
    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
})();
