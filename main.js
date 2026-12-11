/* ==========================================================================
   Jandel L. Escalera — portfolio interactions
   Plain JavaScript, no dependencies.
   ========================================================================== */
(function () {
    'use strict';

    var root = document.documentElement;

    /* Theme toggle ------------------------------------------------------- */
    var toggle = document.getElementById('theme-toggle');

    function syncToggleLabel() {
        if (!toggle) return;
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        toggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    }

    function setTheme(theme) {
        root.setAttribute('data-theme', theme);
        try { localStorage.setItem('theme', theme); } catch (e) { /* storage unavailable */ }
        syncToggleLabel();
    }

    if (toggle) {
        toggle.addEventListener('click', function () {
            setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
        });
        syncToggleLabel();
    }

    // Follow system changes until the visitor picks a theme explicitly.
    var media = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemChange = function (e) {
        var saved = null;
        try { saved = localStorage.getItem('theme'); } catch (err) { }
        if (saved !== 'light' && saved !== 'dark') {
            root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
            syncToggleLabel();
        }
    };
    if (media.addEventListener) media.addEventListener('change', onSystemChange);

    /* Live Philippine time ---------------------------------------------- */
    var clocks = document.querySelectorAll('[data-clock]');
    var formatter = null;
    try {
        formatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit' });
    } catch (e) { /* Intl timezone unsupported: leave placeholder */ }

    function tick() {
        if (!formatter) return;
        var text = formatter.format(new Date());
        for (var i = 0; i < clocks.length; i++) clocks[i].textContent = text;
    }
    tick();
    window.setInterval(tick, 30000);

    /* Copy email --------------------------------------------------------- */
    var copyButton = document.getElementById('copy-email');
    var status = document.getElementById('copy-status');
    var copyTimer = null;

    if (copyButton) {
        var label = copyButton.querySelector('.copy-label');

        var report = function (ok) {
            if (label) label.textContent = ok ? 'Copied ✓' : 'Copy failed';
            if (status) status.textContent = ok ? 'Email address copied to clipboard.' : 'Could not copy the email address.';
            window.clearTimeout(copyTimer);
            copyTimer = window.setTimeout(function () {
                if (label) label.textContent = 'Copy email';
                if (status) status.textContent = '';
            }, 2000);
        };

        var legacyCopy = function (text) {
            var field = document.createElement('textarea');
            field.value = text;
            field.setAttribute('readonly', '');
            field.style.position = 'fixed';
            field.style.top = '-1000px';
            document.body.appendChild(field);
            field.select();
            var ok = false;
            try { ok = document.execCommand('copy'); } catch (e) { }
            document.body.removeChild(field);
            report(ok);
        };

        copyButton.addEventListener('click', function () {
            var email = copyButton.getAttribute('data-email') || '';
            if (!email) return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(function () { report(true); }, function () { legacyCopy(email); });
            } else {
                legacyCopy(email);
            }
        });
    }

    /* Footer year -------------------------------------------------------- */
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
})();
