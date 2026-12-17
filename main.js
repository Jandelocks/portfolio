/* ==========================================================================
   Jandel L. Escalera, portfolio interactions
   Plain JavaScript, no dependencies.
   ========================================================================== */
(function () {
    'use strict';

    var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
    var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

    /* Copy buttons (git clone line, email) ------------------------------- */
    var status = $('#copy-status');

    function flash(btn, ok) {
        var label = $('.copy-text', btn);
        var original = btn.getAttribute('data-label') || (label ? label.textContent : 'Copy');
        btn.setAttribute('data-label', original);
        btn.classList.toggle('is-copied', ok);
        if (label) label.textContent = ok ? 'Copied' : 'Press Ctrl+C';
        if (status) status.textContent = ok ? 'Copied to clipboard' : 'Select the text and copy it manually';
        window.clearTimeout(btn._t);
        btn._t = window.setTimeout(function () {
            btn.classList.remove('is-copied');
            if (label) label.textContent = original;
            if (status) status.textContent = '';
        }, 2200);
    }

    function fallbackCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
        return ok;
    }

    $$('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var text = btn.getAttribute('data-copy');
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(
                    function () { flash(btn, true); },
                    function () { flash(btn, fallbackCopy(text)); }
                );
            } else {
                flash(btn, fallbackCopy(text));
            }
        });
    });

    /* Scroll spy: mark the nav link of the section in view -------------- */
    var links = $$('.nav a');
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

    /* Footer year -------------------------------------------------------- */
    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
})();
