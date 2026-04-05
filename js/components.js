'use strict';

(async function () {

    function resolveBase() {
        const protocol = window.location.protocol;
        if (protocol === 'http:' || protocol === 'https:') {
            return '/components/';
        }
        const depth = window.location.pathname.split('/').filter(Boolean).length;
        const prefix = depth <= 1 ? '' : '../'.repeat(depth - 1);
        return prefix + 'components/';
    }

    const BASE = resolveBase();

    async function fetchHTML(filename) {
        try {
            const res = await fetch(BASE + filename);
            if (!res.ok) throw new Error(`HTTP ${res.status} for ${filename}`);
            return await res.text();
        } catch (err) {
            console.error(`[MAS Auto] Could not load component "${filename}":`, err);
            return '';
        }
    }

    async function loadComponents() {
        const [navHTML, footHTML] = await Promise.all([
            fetchHTML('navbar.html'),
            fetchHTML('footer.html')
        ]);

        const navSlot = document.getElementById('navbar-placeholder');
        const footSlot = document.getElementById('footer-placeholder');

        if (navSlot) navSlot.innerHTML = navHTML;
        if (footSlot) footSlot.innerHTML = footHTML;
    }

    function setActiveLink() {
        const path = window.location.pathname;

        const filename = path === '/' || path === ''
            ? 'index.html'
            : path.split('/').pop() || 'index.html';

        const allNavLinks = document.querySelectorAll(
            '.nav-links a, .nav-mobile a'
        );

        allNavLinks.forEach(link => {
            link.classList.remove('active');

            const linkFile = (link.getAttribute('href') || '')
                .split('/').pop()
                .split('#')[0];

            if (linkFile === filename) {
                link.classList.add('active');
            }
        });
    }

    function initNavScroll() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        const THRESHOLD = 60;

        function onScroll() {
            navbar.classList.toggle('scrolled', window.scrollY > THRESHOLD);
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    function initHamburger() {
        const hamburger = document.getElementById('hamburger');
        const mobileNav = document.getElementById('mobileNav');
        if (!hamburger || !mobileNav) return;

        function openMenu() {
            mobileNav.classList.add('open');
            hamburger.setAttribute('aria-expanded', 'true');
            const [s0, s1, s2] = hamburger.querySelectorAll('span');
            s0.style.transform = 'rotate(45deg) translate(5px, 5px)';
            s1.style.opacity = '0';
            s2.style.transform = 'rotate(-45deg) translate(5px, -5px)';
        }

        function closeMenu() {
            mobileNav.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
            const [s0, s1, s2] = hamburger.querySelectorAll('span');
            s0.style.transform = '';
            s1.style.opacity = '';
            s2.style.transform = '';
        }

        function toggleMenu() {
            mobileNav.classList.contains('open') ? closeMenu() : openMenu();
        }

        hamburger.addEventListener('click', toggleMenu);

        hamburger.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu();
            }
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', e => {
            if (
                mobileNav.classList.contains('open') &&
                !mobileNav.contains(e.target) &&
                !hamburger.contains(e.target)
            ) {
                closeMenu();
            }
        });
    }

    function initFooterYear() {
        const yearEl = document.getElementById('footer-year');
        if (yearEl) yearEl.textContent = new Date().getFullYear();
    }

    await loadComponents();
    setActiveLink();
    initNavScroll();
    initHamburger();
    initFooterYear();

})();