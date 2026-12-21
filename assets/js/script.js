document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu
    var nav = document.querySelector('.site-nav');
    var toggle = document.querySelector('.menu-toggle');
    if (nav && toggle) {
        toggle.addEventListener('click', function () {
            var open = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        nav.querySelectorAll('.nav-links a').forEach(function (a) {
            a.addEventListener('click', function () {
                nav.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Shadow on the nav once the page scrolls
    function onScroll() {
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Justified galleries: each photo gets a width proportional to its aspect ratio,
    // and the row is capped so small photos are never blown up past a sensible height.
    document.querySelectorAll('.image-gallery').forEach(function (gallery) {
        var figs = Array.prototype.slice.call(gallery.querySelectorAll('figure'));
        var rowHeight = (parseFloat(getComputedStyle(gallery).getPropertyValue('--gallery-height')) || 300) * 1.35;
        function layout() {
            var total = 0, ready = true;
            figs.forEach(function (fig) {
                var img = fig.querySelector('img');
                if (!img.naturalWidth) { ready = false; return; }
                var ar = img.naturalWidth / img.naturalHeight;
                total += ar;
                fig.style.flexGrow = ar.toFixed(4);
                fig.style.setProperty('--ar', img.naturalWidth + ' / ' + img.naturalHeight);
            });
            if (ready) gallery.style.setProperty('--row-max', Math.round(total * rowHeight + 12 * (figs.length - 1)) + 'px');
        }
        figs.forEach(function (fig) {
            var img = fig.querySelector('img');
            if (!img.complete) img.addEventListener('load', layout);
        });
        layout();
    });

    // Fade-in on scroll
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
            });
        }, { rootMargin: '0px 0px -40px 0px' });
        document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    } else {
        document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    }
});
