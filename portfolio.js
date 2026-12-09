/**
 * PORTFOLIO - Cinematic Ecosystem
 * Responsive navigation, accessible modal trays, and interactive sub-apps
 */

if (typeof gsap !== 'undefined' && gsap.registerPlugin) {
    gsap.registerPlugin();
}

// ============================================
// CONFIG & INLINE SVG ICONS (ZERO MISSING GLYPHS)
// ============================================
const EASE = {
    out: 'expo.out',
    inOut: 'power4.inOut'
};

const SECTIONS = ['home', 'about', 'projects', 'education', 'contact'];
const SECTION_NAMES = ['Home', 'About', 'Projects', 'Education', 'Contact'];

const ICON_STAR = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg>';
const ICON_PLAY = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>';
const ICON_PAUSE = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';

// ============================================
// STATE
// ============================================
const state = {
    currentSection: 0,
    scrollSpyLockUntil: 0,
    lastTrayTrigger: null,
    lastLightboxTrigger: null
};

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const DOM = {};

function cacheDom() {
    DOM.app = $('.app');
    DOM.cursor = $('.cursor');
    DOM.cursorLabel = $('.cursor-label');
    DOM.heroBg = $('.hero-bg');
    DOM.dock = $('.dock');
    DOM.dockItems = $$('.dock-item');
    DOM.sections = $$('.section');
    DOM.navIsland = $('#nav-island');
    DOM.islandScrim = $('#island-scrim');
    DOM.islandExpanded = $('#island-expanded');
    DOM.islandTrigger = $('#island-trigger');
    DOM.islandCloseBtn = $('#island-close-btn');
    DOM.islandItems = $$('.island-item');
    DOM.islandPrev = $('#island-prev');
    DOM.islandNext = $('#island-next');
    DOM.islandCount = $('.island-count');
    DOM.islandTag = $('.island-tag');
}

function isTouchDevice() {
    return window.matchMedia('(hover: none), (pointer: coarse)').matches;
}

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    cacheDom();
    initCursor();
    initParallax();
    initNavigation();
    initIslandNav();
    initHashRouter();
    initTouch();
    initTrays();
    initMusicOS();
    initVisualGallery();
    initCarPredictor();
    initCertificates();
    initTelemetry();
    startClock();
    runIntro();
});

// ============================================
// INTRO / LOADING SEQUENCE
// ============================================
let introTl = null;
let introDone = false;

function runIntro() {
    const introEl = document.getElementById('portfolio-intro');
    if (!introEl) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof gsap === 'undefined') {
        introDone = true;
        introEl.classList.add('is-done');
        return;
    }

    const percentEl = document.getElementById('intro-percent');
    const statusEl = document.getElementById('intro-status-text');
    const counter = { val: 0 };

    const onKeySkip = e => {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            skipIntro();
        }
    };

    const cleanup = () => {
        introEl.removeEventListener('click', skipIntro);
        introEl.removeEventListener('touchstart', skipIntro);
        document.removeEventListener('keydown', onKeySkip);
    };

    function finishIntro(immediate = false) {
        if (introDone) return;
        introDone = true;
        cleanup();
        if (immediate && introTl) introTl.kill();
        introEl.classList.add('is-done');
        revealAppAfterIntro();
    }

    function skipIntro() {
        if (introDone) return;
        finishIntro(true);
    }

    introEl.addEventListener('click', skipIntro);
    introEl.addEventListener('touchstart', skipIntro, { passive: true });
    document.addEventListener('keydown', onKeySkip);

    const speed = isTouchDevice() ? 0.8 : 1;
    introTl = gsap.timeline({
        onComplete: () => finishIntro(false)
    });

    // 1. Diagonal hairline + VK badge & rotating precision ring
    introTl.to('.intro-diagonal', { opacity: 1, duration: 0.4 * speed, ease: 'power2.out' }, 0);
    introTl.to('.intro-vk-badge', {
        opacity: 1,
        scale: 1,
        duration: 0.45 * speed,
        ease: 'back.out(1.8)'
    }, 0.06);
    introTl.to('.intro-ring', {
        opacity: 1,
        scale: 1,
        duration: 0.55 * speed,
        ease: 'expo.out'
    }, 0.12);

    // 2. Name & role tags slide up
    introTl.to('.intro-name span', {
        y: 0,
        duration: 0.65 * speed,
        ease: EASE.out
    }, 0.22 * speed);
    introTl.to('.intro-roles', {
        y: 0,
        duration: 0.55 * speed,
        ease: EASE.out
    }, 0.34 * speed);

    // 3. Telemetry bar + percentage readout
    introTl.to('.intro-loader', {
        opacity: 1,
        y: 0,
        duration: 0.35 * speed,
        ease: 'power2.out'
    }, 0.35 * speed);
    introTl.to('.intro-skip', {
        opacity: 1,
        duration: 0.4 * speed,
        ease: 'power2.out'
    }, 0.45 * speed);

    introTl.to('.intro-progress-bar', {
        width: '100%',
        duration: 1.15 * speed,
        ease: 'power2.inOut'
    }, 0.42 * speed);

    introTl.to(counter, {
        val: 100,
        duration: 1.15 * speed,
        ease: 'power2.inOut',
        onUpdate: () => {
            const p = Math.round(counter.val);
            if (percentEl) percentEl.textContent = `${String(p).padStart(2, '0')}%`;
            if (statusEl) {
                if (p >= 95) statusEl.textContent = 'SYSTEMS READY';
                else if (p >= 45) statusEl.textContent = 'CALIBRATING UI';
            }
        }
    }, 0.42 * speed);

    // 4. Crisp exit curtain wipe
    introTl.to(['.intro-center', '.intro-skip'], {
        y: -18,
        opacity: 0,
        duration: 0.28 * speed,
        ease: 'power3.in'
    }, `+=${0.15 * speed}`);

    introTl.to(introEl, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.52 * speed,
        ease: EASE.inOut
    }, '-=0.1');
}

function revealAppAfterIntro() {
    if (typeof gsap === 'undefined') return;
    const activePanel = document.querySelector('.section.active .hero-content, .section.active .glass-panel');
    if (activePanel) {
        gsap.fromTo(
            activePanel,
            { opacity: 0, y: 18, scale: 0.985 },
            { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: EASE.out, clearProps: 'transform' }
        );
    }
}

// ============================================
// SECTION NAVIGATION & SCROLL SPY
// ============================================
function initNavigation() {
    // Floating right-side nav rail
    DOM.dockItems.forEach((item, i) => {
        item.addEventListener('click', e => {
            e.preventDefault();
            const targetIdx = parseInt(item.getAttribute('data-nav-target'), 10);
            goToSection(Number.isNaN(targetIdx) ? i : targetIdx);
        });
    });

    // Hero CTAs & scroll cue (excluding dock items to avoid duplicate binding)
    document.querySelectorAll('[data-nav-target]').forEach(btn => {
        if (btn.classList.contains('dock-item')) return;
        btn.addEventListener('click', e => {
            e.preventDefault();
            const idx = parseInt(btn.getAttribute('data-nav-target'), 10);
            if (!Number.isNaN(idx)) goToSection(idx);
        });
    });

    // Copy-to-clipboard buttons in Contact
    document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            const text = btn.getAttribute('data-copy');
            if (!text) return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text)
                    .then(() => showToast(`Copied: ${text}`))
                    .catch(() => showToast(`Value: ${text}`));
            } else {
                showToast(`Value: ${text}`);
            }
        });
    });

    // Global keyboard handler (single Esc source of truth)
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            const lb = document.getElementById('lightbox');
            if (lb && lb.classList.contains('active')) {
                e.preventDefault();
                closeLightbox();
                return;
            }
            const activeTray = document.querySelector('.tray-overlay.active');
            if (activeTray) {
                e.preventDefault();
                closeTray(activeTray.id);
                return;
            }
            if (DOM.navIsland && DOM.navIsland.classList.contains('expanded')) {
                e.preventDefault();
                toggleIsland(false);
                if (DOM.islandTrigger) DOM.islandTrigger.focus();
            }
            return;
        }

        // Ignore Arrow/Page navigation while modal/lightbox open or interacting with form inputs
        if (document.querySelector('.tray-overlay.active, .lightbox-modal.active')) return;
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        if (e.key === 'PageDown') {
            if (state.currentSection < SECTIONS.length - 1) {
                e.preventDefault();
                goToSection(state.currentSection + 1);
            }
        } else if (e.key === 'PageUp') {
            if (state.currentSection > 0) {
                e.preventDefault();
                goToSection(state.currentSection - 1);
            }
        }
    });

    updateDockActive();
}

function goToSection(index, options = {}) {
    if (index < 0 || index >= SECTIONS.length) return;

    const { updateHash = true, animate = true } = options;

    const lb = document.getElementById('lightbox');
    if (lb && lb.classList.contains('active')) closeLightbox();
    const activeTray = document.querySelector('.tray-overlay.active');
    if (activeTray) closeTray(activeTray.id);

    const prevSec = document.querySelector('.section.active');
    const prevIdx = prevSec ? Array.from(DOM.sections).indexOf(prevSec) : -1;

    state.routeToken = (state.routeToken || 0) + 1;
    const token = state.routeToken;
    state.currentSection = index;

    updateDockActive();

    if (DOM.navIsland && DOM.navIsland.classList.contains('expanded')) {
        toggleIsland(false);
    }

    if (updateHash) {
        const targetHash = `#${SECTIONS[index]}`;
        if (window.location.hash !== targetHash) {
            history.pushState(null, '', targetHash);
        }
    }

    const activateNext = (shouldFadeIn) => {
        if (token !== state.routeToken) return;

        DOM.sections.forEach((sec, i) => {
            const isTarget = i === index;
            sec.classList.toggle('active', isTarget);
            sec.setAttribute('aria-hidden', isTarget ? 'false' : 'true');
            const p = sec.querySelector('.hero-content, .glass-panel');
            if (p && typeof gsap !== 'undefined') {
                gsap.killTweensOf(p);
                if (!isTarget) gsap.set(p, { clearProps: 'opacity,transform' });
            }
        });

        // Lazy-load Drive certificates iframe only when Education view is opened
        if (index === 3) {
            const certFrame = document.getElementById('certs-drive-frame');
            if (certFrame && !certFrame.getAttribute('src') && certFrame.dataset.src) {
                certFrame.setAttribute('src', certFrame.dataset.src);
            }
        }

        window.scrollTo({ top: 0, behavior: 'instant' });

        const activePanel = DOM.sections[index]?.querySelector('.hero-content, .glass-panel');
        if (shouldFadeIn && activePanel && typeof gsap !== 'undefined') {
            gsap.fromTo(activePanel,
                { opacity: 0, y: 14, scale: 0.988 },
                { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: 'expo.out', clearProps: 'transform' }
            );
        }
    };

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prevPanel = prevSec?.querySelector('.hero-content, .glass-panel');

    if (animate && !reducedMotion && prevSec && prevIdx !== index && prevPanel && typeof gsap !== 'undefined') {
        gsap.killTweensOf(prevPanel);
        gsap.to(prevPanel, {
            opacity: 0,
            y: -10,
            scale: 0.988,
            duration: 0.18,
            ease: 'power2.in',
            onComplete: () => activateNext(true)
        });
    } else {
        activateNext(animate && !reducedMotion);
    }
}

function updateDockActive() {
    DOM.dockItems.forEach((item, i) => {
        const isActive = i === state.currentSection;
        item.classList.toggle('active', isActive);
        if (isActive) {
            item.setAttribute('aria-current', 'true');
        } else {
            item.removeAttribute('aria-current');
        }
    });
    updateIslandState();
}

function resolveHashIndex(hashStr) {
    const clean = (hashStr || '').replace(/^#/, '').replace(/^section-/, '').toLowerCase();
    const idx = SECTIONS.indexOf(clean);
    return idx !== -1 ? idx : 0;
}

function initHashRouter() {
    const initialIdx = resolveHashIndex(window.location.hash);
    goToSection(initialIdx, { updateHash: false, animate: false });

    window.addEventListener('hashchange', () => {
        const idx = resolveHashIndex(window.location.hash);
        if (idx !== state.currentSection) {
            goToSection(idx, { updateHash: false, animate: true });
        }
    });
}

// ============================================
// DYNAMIC ISLAND MOBILE NAVIGATION
// ============================================
function initIslandNav() {
    if (!DOM.navIsland) return;

    if (DOM.islandTrigger) {
        DOM.islandTrigger.addEventListener('click', () => toggleIsland());
    }

    if (DOM.islandCloseBtn) {
        DOM.islandCloseBtn.addEventListener('click', () => {
            toggleIsland(false);
            if (DOM.islandTrigger) DOM.islandTrigger.focus();
        });
    }

    if (DOM.islandScrim) {
        DOM.islandScrim.addEventListener('click', () => toggleIsland(false));
    }

    if (DOM.islandPrev) {
        DOM.islandPrev.addEventListener('click', () => {
            if (state.currentSection > 0) goToSection(state.currentSection - 1);
        });
    }

    if (DOM.islandNext) {
        DOM.islandNext.addEventListener('click', () => {
            if (state.currentSection < SECTIONS.length - 1) goToSection(state.currentSection + 1);
        });
    }

    DOM.islandItems.forEach((item, i) => {
        item.addEventListener('click', () => {
            const idx = parseInt(item.getAttribute('data-index'), 10);
            goToSection(Number.isNaN(idx) ? i : idx);
        });
    });

    updateIslandState();
}

function toggleIsland(forceState) {
    if (!DOM.navIsland) return;
    const isExpanded = DOM.navIsland.classList.contains('expanded');
    const willExpand = typeof forceState === 'boolean' ? forceState : !isExpanded;

    if (willExpand) {
        DOM.navIsland.classList.add('expanded');
        if (DOM.islandScrim) DOM.islandScrim.classList.add('visible');
        if (DOM.islandExpanded) {
            DOM.islandExpanded.setAttribute('aria-hidden', 'false');
            DOM.islandExpanded.inert = false;
            DOM.islandExpanded.removeAttribute('inert');
        }
        if (DOM.islandTrigger) DOM.islandTrigger.setAttribute('aria-expanded', 'true');
    } else {
        DOM.navIsland.classList.remove('expanded');
        if (DOM.islandScrim) DOM.islandScrim.classList.remove('visible');
        if (DOM.islandExpanded) {
            DOM.islandExpanded.setAttribute('aria-hidden', 'true');
            DOM.islandExpanded.inert = true;
        }
        if (DOM.islandTrigger) DOM.islandTrigger.setAttribute('aria-expanded', 'false');
    }
}

function updateIslandState() {
    const curIdx = state.currentSection;
    const n = String(curIdx + 1).padStart(2, '0');
    const total = String(SECTIONS.length).padStart(2, '0');
    const name = SECTION_NAMES[curIdx] || 'Home';

    if (DOM.islandCount) DOM.islandCount.textContent = `${n} — ${total}`;
    if (DOM.islandTag) DOM.islandTag.textContent = name;

    DOM.islandItems.forEach((item, i) => {
        item.classList.toggle('active', i === curIdx);
    });

    if (DOM.islandPrev) {
        DOM.islandPrev.disabled = curIdx === 0;
    }
    if (DOM.islandNext) {
        DOM.islandNext.disabled = curIdx === SECTIONS.length - 1;
    }
}

// ============================================
// CLOCK & TOAST
// ============================================
function startClock() {
    const el = document.getElementById('header-clock');
    if (!el) return;
    const update = () => {
        const now = new Date();
        const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false };
        el.textContent = `${now.toLocaleTimeString('en-GB', options)} IST`;
    };
    update();
    setInterval(update, 30000);
}

function showToast(msg) {
    let toast = document.getElementById('glass-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'glass-toast';
        toast.className = 'glass-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove('visible');
    }, 2200);
}

// ============================================
// CURSOR & PARALLAX (ACTIVE ONLY WHEN MOVING)
// ============================================
function initCursor() {
    if (isTouchDevice() || !DOM.cursor) return;

    let idleTimer = null;

    const setCursor = (x, y) => {
        DOM.cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        if (!DOM.cursor.classList.contains('visible')) {
            DOM.cursor.classList.add('visible');
        }
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => {
            DOM.cursor.classList.remove('visible', 'link');
        }, 1200);
    };

    window.addEventListener('mousemove', e => {
        setCursor(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('mousedown', () => {
        DOM.cursor.classList.remove('visible');
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        clearTimeout(idleTimer);
        DOM.cursor.classList.remove('visible', 'link');
    });

    document.addEventListener('mouseover', e => {
        if (!(e.target instanceof Element)) return;
        const interactive = e.target.closest('a, button, .project-card, .contact-card, .dock-item, .hero-cta-btn, .scroll-cue-link, .stat-pill, [data-open-tray], [data-nav-target], .artifact-card');
        DOM.cursor.classList.toggle('link', Boolean(interactive));
    });
}

function initParallax() {
    if (isTouchDevice()) return;

    let pActive = false;
    let px = 0;
    let py = 0;

    window.addEventListener('mousemove', e => {
        px = (e.clientX / window.innerWidth - 0.5) * 18;
        py = (e.clientY / window.innerHeight - 0.5) * 18;

        if (!pActive) {
            pActive = true;
            requestAnimationFrame(() => {
                if (DOM.heroBg) {
                    DOM.heroBg.style.transform = `translate3d(${px}px, ${py}px, 0)`;
                }
                const brandLetter = document.querySelector('.brand-letter');
                if (brandLetter) {
                    brandLetter.style.transform = `translate3d(${px * -0.4}px, ${py * -0.4}px, 0)`;
                }
                pActive = false;
            });
        }
    }, { passive: true });
}

// ============================================
// TOUCH / SWIPE (SAFE INSIDE MODALS & SLIDERS)
// ============================================
function initTouch() {
    if (!isTouchDevice()) return;

    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    let ignoreSwipe = false;

    document.addEventListener('touchstart', e => {
        const t = e.touches[0];
        touchStartX = t.clientX;
        touchStartY = t.clientY;
        touchStartTime = Date.now();
        ignoreSwipe = Boolean(
            document.querySelector('.tray-overlay.active, .lightbox-modal.active') ||
            (e.target instanceof Element && e.target.closest('input[type="range"], .gallery-tabs-bar, .music-sidebar, .chips-row'))
        );
    }, { passive: true });

    document.addEventListener('touchend', e => {
        if (ignoreSwipe) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        const dt = Date.now() - touchStartTime;

        if (Math.abs(dy) < 60 && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6 && dt < 450) {
            if (dx < 0 && state.currentSection < SECTIONS.length - 1) {
                goToSection(state.currentSection + 1);
            } else if (dx > 0 && state.currentSection > 0) {
                goToSection(state.currentSection - 1);
            }
        }
    }, { passive: true });
}

// ============================================
// ARCHIVES & SUB-APP DATA
// ============================================
const CLOUDINARY_PHOTOS = {
    nature: [
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469979/vashaya_portfolio/6.jpg', title: 'Forest Study I', tag: 'Nature' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469982/vashaya_portfolio/7.jpg', title: 'Highland Mist & Tea', tag: 'Nature' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469984/vashaya_portfolio/8.jpg', title: 'Earth Texture', tag: 'Nature' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469985/vashaya_portfolio/9.jpg', title: 'Prismatic Flora', tag: 'Nature' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469921/vashaya_portfolio/10.jpg', title: 'Granite & Foliage', tag: 'Nature' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469928/vashaya_portfolio/11.jpg', title: 'Highland Light', tag: 'Nature' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469952/vashaya_portfolio/22.jpg', title: 'Verdant Mist', tag: 'Nature' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469954/vashaya_portfolio/23.jpg', title: 'Misty Pass', tag: 'Nature' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469955/vashaya_portfolio/24.jpg', title: 'Sunbeam Veil', tag: 'Nature' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469956/vashaya_portfolio/25.jpg', title: 'Wild Horizon', tag: 'Nature' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469964/vashaya_portfolio/29.jpg', title: 'Root Architecture', tag: 'Nature' }
    ],
    night: [
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469940/vashaya_portfolio/17.jpg', title: 'Obsidian Dusk', tag: 'Night' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469933/vashaya_portfolio/14.jpg', title: 'Nocturne Spectrum', tag: 'Night' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469943/vashaya_portfolio/19.jpg', title: 'Midnight Solitude', tag: 'Night' }
    ],
    landscape: [
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469933/vashaya_portfolio/14.jpg', title: 'Vast Plains', tag: 'Landscape' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469943/vashaya_portfolio/19.jpg', title: 'Valley Shadow', tag: 'Landscape' }
    ],
    eclectic: [
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469930/vashaya_portfolio/12.jpg', title: 'Chromatic Study', tag: 'Eclectic' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469935/vashaya_portfolio/15.jpg', title: 'Geometric Shadow', tag: 'Eclectic' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469941/vashaya_portfolio/18.jpg', title: 'Prismatic Lens', tag: 'Eclectic' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469949/vashaya_portfolio/20.jpg', title: 'Subsurface Flare', tag: 'Eclectic' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469938/vashaya_portfolio/16.jpg', title: 'Abstract Rhythm', tag: 'Eclectic' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469950/vashaya_portfolio/21.jpg', title: 'Analog Grain', tag: 'Eclectic' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469958/vashaya_portfolio/26.jpg', title: 'Surface Dispersion', tag: 'Eclectic' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469960/vashaya_portfolio/27.jpg', title: 'Reflective Glass', tag: 'Eclectic' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469961/vashaya_portfolio/28.jpg', title: 'Edge Contrast', tag: 'Eclectic' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469969/vashaya_portfolio/30.jpg', title: 'Negative Space', tag: 'Eclectic' },
        { url: 'https://res.cloudinary.com/kymqk229/image/upload/v1794469970/vashaya_portfolio/31.jpg', title: 'Final Exposure', tag: 'Eclectic' }
    ]
};

const MUSIC_PLAYLISTS = [
    {
        id: 'global-50',
        title: 'Top 50 · Global',
        tag: 'HIGH VELOCITY',
        desc: 'Realtime pulse of global electronic rhythms and synthesized melodies.',
        cover: 'https://picsum.photos/300/300?random=11',
        songs: [
            { title: 'Liquid Frequency', artist: 'Vansh Khanna', duration: '3:12' },
            { title: 'Global Hit Simulation', artist: 'The Algorithm', duration: '2:50' },
            { title: 'Digital Mirage', artist: 'VASHAYA Audio', duration: '3:45' }
        ]
    },
    {
        id: 'study-flow',
        title: 'Study & Flow State',
        tag: 'DEEP WORK',
        desc: 'Neutral-tone ambient textures calibrated for deep intellectual work.',
        cover: 'https://picsum.photos/300/300?random=12',
        songs: [
            { title: 'Deep Work Loop', artist: 'Focus Engine', duration: '3:42' },
            { title: 'Neural Flow', artist: 'Brainwave State', duration: '4:05' },
            { title: 'Lofi Study Session', artist: 'Chill Beats Co.', duration: '5:10' }
        ]
    },
    {
        id: 'throwback',
        title: 'Throwback Haze',
        tag: 'ANALOG WARMTH',
        desc: 'Analog nostalgia for late-night engineering and architecture sessions.',
        cover: 'https://picsum.photos/300/300?random=13',
        songs: [
            { title: '90s Synth Odyssey', artist: 'The Vintage Boys', duration: '4:15' },
            { title: 'Cassette Tape Reverb', artist: 'Tape Deck Co.', duration: '3:30' }
        ]
    },
    {
        id: 'voltage-run',
        title: 'Voltage Run',
        tag: 'PEAK VELOCITY',
        desc: 'Overdriven electronic pulse for high-intensity problem solving.',
        cover: 'https://picsum.photos/300/300?random=14',
        songs: [
            { title: 'Electric Rush', artist: 'Bass Blaster', duration: '3:05' },
            { title: 'Overdrive Pulse', artist: 'Circuit Breaker', duration: '2:48' }
        ]
    }
];

const subAppState = {
    activePlaylistIdx: 0,
    isPlayingMusic: false,
    musicProgressSec: 0,
    musicTimer: null,
    activeVisualCategory: 'nature',
    activeImagesList: [],
    lightboxIndex: 0
};

// ============================================
// ACCESSIBLE TRAY OPEN / CLOSE ENGINE
// ============================================
function initTrays() {
    $$('[data-open-tray]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            const trayId = btn.getAttribute('data-open-tray');
            openTray(trayId, btn);
        });
    });

    // Allow clicking anywhere on an interactive project card surface
    $$('[data-card-tray]').forEach(card => {
        card.addEventListener('click', e => {
            if (e.target instanceof Element && e.target.closest('a, button')) return;
            const trayId = card.getAttribute('data-card-tray');
            const trigger = card.querySelector('[data-open-tray]') || card;
            openTray(trayId, trigger);
        });
    });

    $$('[data-close-tray]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            const overlay = btn.closest('.tray-overlay');
            if (overlay) closeTray(overlay.id);
        });
    });

    // Guarantee initial closed trays cannot receive focus
    $$('.tray-overlay').forEach(tray => {
        if (!tray.classList.contains('active')) {
            tray.setAttribute('aria-hidden', 'true');
            tray.inert = true;
            tray.style.display = 'none';
        }
    });
}

function openTray(id, triggerEl) {
    const tray = document.getElementById(id);
    if (!tray) return;

    // Close any already-active tray silently first
    document.querySelectorAll('.tray-overlay.active').forEach(openEl => {
        if (openEl.id !== id) {
            openEl.classList.remove('active');
            openEl.setAttribute('aria-hidden', 'true');
            openEl.inert = true;
            openEl.style.display = 'none';
        }
    });

    state.lastTrayTrigger = triggerEl || document.activeElement;
    delete tray.dataset.closing;

    tray.style.display = 'flex';
    tray.inert = false;
    tray.removeAttribute('inert');
    tray.setAttribute('aria-hidden', 'false');
    // Force layout flush before adding active so transition/animation is clean
    void tray.offsetWidth;
    tray.classList.add('active');

    document.body.style.overflow = 'hidden';
    if (DOM.app) DOM.app.classList.add('modal-open');

    if (id === 'tray-system') {
        updateTelemetryValues();
    }

    if (id === 'tray-certificates') {
        const trayFrame = document.getElementById('tray-certs-frame');
        if (trayFrame && !trayFrame.getAttribute('src') && trayFrame.dataset.src) {
            trayFrame.setAttribute('src', trayFrame.dataset.src);
        }
    }

    const modal = tray.querySelector('.tray-modal');
    if (modal && typeof gsap !== 'undefined') {
        gsap.killTweensOf(modal);
        gsap.fromTo(modal,
            { scale: 0.96, y: 14, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, duration: 0.28, ease: 'expo.out' }
        );
    }

    const focusTarget = tray.querySelector('.tray-close-btn') || modal;
    if (focusTarget) {
        requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
    }
}

function closeTray(id) {
    const tray = document.getElementById(id);
    if (!tray || tray.dataset.closing === 'true' || !tray.classList.contains('active')) return;

    tray.dataset.closing = 'true';

    if (id === 'tray-music' && subAppState.isPlayingMusic) {
        pauseMusicPlayback();
    }

    const finalize = () => {
        tray.classList.remove('active');
        tray.setAttribute('aria-hidden', 'true');
        tray.inert = true;
        tray.style.display = 'none';
        delete tray.dataset.closing;
        document.body.style.overflow = '';
        if (DOM.app) DOM.app.classList.remove('modal-open');

        if (state.lastTrayTrigger && typeof state.lastTrayTrigger.focus === 'function' && document.contains(state.lastTrayTrigger)) {
            state.lastTrayTrigger.focus({ preventScroll: true });
        }
    };

    const modal = tray.querySelector('.tray-modal');
    if (modal && typeof gsap !== 'undefined') {
        gsap.killTweensOf(modal);
        gsap.to(modal, {
            scale: 0.96,
            y: 12,
            opacity: 0,
            duration: 0.18,
            ease: 'power2.in',
            onComplete: finalize
        });
    } else {
        finalize();
    }
}

// ============================================
// MUSIC OS ENGINE
// ============================================
let musicControlsRef = {};

function pauseMusicPlayback() {
    subAppState.isPlayingMusic = false;
    clearInterval(subAppState.musicTimer);
    if (musicControlsRef.playBtn) {
        musicControlsRef.playBtn.innerHTML = ICON_PLAY;
        musicControlsRef.playBtn.setAttribute('aria-label', 'Play preview');
    }
    if (musicControlsRef.discEl) {
        musicControlsRef.discEl.classList.remove('spinning');
    }
}

function initMusicOS() {
    const playlistNav = document.getElementById('music-playlist-list');
    const songQueue = document.getElementById('music-song-queue');
    const activeCover = document.getElementById('music-active-cover');
    const activeTitle = document.getElementById('music-active-title');
    const activeDesc = document.getElementById('music-active-desc');
    const activeTag = document.getElementById('music-active-tag');
    const nowTitle = document.getElementById('player-now-title');
    const nowArtist = document.getElementById('player-now-artist');
    const playBtn = document.getElementById('player-play-btn');
    const discEl = document.getElementById('player-disc');
    const scrubFill = document.getElementById('player-progress');
    const curTimeEl = document.getElementById('player-current-time');

    musicControlsRef = { playBtn, discEl };

    if (!playlistNav) return;

    playlistNav.innerHTML = MUSIC_PLAYLISTS.map((pl, i) => `
        <li>
            <button type="button" class="stack-btn ${i === 0 ? 'active' : ''}" data-idx="${i}">
                <span class="stack-btn-icon">${ICON_STAR}</span>
                <span class="stack-btn-label">${pl.title}</span>
            </button>
        </li>
    `).join('');

    playlistNav.querySelectorAll('.stack-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            loadPlaylist(idx);
        });
    });

    function loadPlaylist(idx) {
        subAppState.activePlaylistIdx = idx;
        const pl = MUSIC_PLAYLISTS[idx];

        playlistNav.querySelectorAll('.stack-btn').forEach((b, i) => {
            b.classList.toggle('active', i === idx);
        });

        if (activeCover) activeCover.src = pl.cover;
        if (activeTitle) activeTitle.textContent = pl.title;
        if (activeDesc) activeDesc.textContent = pl.desc;
        if (activeTag) activeTag.textContent = pl.tag;

        if (songQueue) {
            songQueue.innerHTML = pl.songs.map((s, si) => `
                <tr class="music-row">
                    <td>${si + 1}</td>
                    <td><strong>${s.title}</strong></td>
                    <td>${s.artist}</td>
                    <td>${s.duration}</td>
                    <td>
                        <button type="button" class="track-play-btn" data-track="${s.title}" data-artist="${s.artist}" aria-label="Play ${s.title}">${ICON_PLAY}</button>
                    </td>
                </tr>
            `).join('');

            songQueue.querySelectorAll('.track-play-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    playTrack(btn.getAttribute('data-track'), btn.getAttribute('data-artist'));
                });
            });
        }
    }

    loadPlaylist(0);

    function playTrack(title, artist) {
        if (nowTitle) nowTitle.textContent = title;
        if (nowArtist) nowArtist.textContent = artist;
        subAppState.isPlayingMusic = true;
        if (playBtn) {
            playBtn.innerHTML = ICON_PAUSE;
            playBtn.setAttribute('aria-label', 'Pause preview');
        }
        if (discEl) discEl.classList.add('spinning');
        startScrubber();
    }

    function togglePlay() {
        if (subAppState.isPlayingMusic) {
            pauseMusicPlayback();
        } else {
            subAppState.isPlayingMusic = true;
            if (playBtn) {
                playBtn.innerHTML = ICON_PAUSE;
                playBtn.setAttribute('aria-label', 'Pause preview');
            }
            if (discEl) discEl.classList.add('spinning');
            startScrubber();
        }
    }

    if (playBtn) playBtn.addEventListener('click', togglePlay);

    function startScrubber() {
        clearInterval(subAppState.musicTimer);
        subAppState.musicTimer = setInterval(() => {
            subAppState.musicProgressSec = (subAppState.musicProgressSec + 1) % 210;
            const mins = Math.floor(subAppState.musicProgressSec / 60);
            const secs = String(subAppState.musicProgressSec % 60).padStart(2, '0');
            if (curTimeEl) curTimeEl.textContent = `${mins}:${secs}`;
            if (scrubFill) scrubFill.style.width = `${(subAppState.musicProgressSec / 210) * 100}%`;
        }, 1000);
    }
}

// ============================================
// VISUAL SPACE & ACCESSIBLE LIGHTBOX
// ============================================
function getOptimizedImageUrl(url, width = 500) {
    if (!url || typeof url !== 'string') return url;
    if (url.includes('cloudinary.com') && url.includes('/upload/')) {
        return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width},c_scale/`);
    }
    return url;
}

function initVisualGallery() {
    const grid = document.getElementById('visual-photo-grid');
    const tabs = document.querySelectorAll('#gallery-category-tabs .gallery-tab');

    function renderCategory(cat) {
        subAppState.activeVisualCategory = cat;
        tabs.forEach(t => {
            const isActive = t.getAttribute('data-category') === cat;
            t.classList.toggle('active', isActive);
            t.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        let photos = [];
        if (cat === 'all') {
            photos = [
                ...CLOUDINARY_PHOTOS.nature,
                ...CLOUDINARY_PHOTOS.night,
                ...CLOUDINARY_PHOTOS.landscape,
                ...CLOUDINARY_PHOTOS.eclectic
            ];
        } else {
            photos = CLOUDINARY_PHOTOS[cat] || CLOUDINARY_PHOTOS.nature;
        }

        subAppState.activeImagesList = photos;

        if (grid) {
            grid.innerHTML = photos.map((p, i) => `
                <button type="button" class="gallery-item" data-idx="${i}" aria-label="View ${p.title} (${p.tag})">
                    <img src="${getOptimizedImageUrl(p.url, 500)}" alt="${p.title}" class="gallery-img" loading="lazy" decoding="async" />
                    <div class="gallery-caption">${p.title} · ${p.tag}</div>
                </button>
            `).join('');

            grid.querySelectorAll('.gallery-item').forEach(cell => {
                cell.addEventListener('click', () => {
                    const idx = parseInt(cell.getAttribute('data-idx'), 10);
                    openLightbox(photos, idx, cell);
                });
            });
        }
    }

    renderCategory('nature');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            renderCategory(tab.getAttribute('data-category'));
        });
    });

    initLightboxControls();
}

function openLightbox(photosList, index, triggerEl) {
    subAppState.activeImagesList = photosList;
    subAppState.lightboxIndex = index;
    state.lastLightboxTrigger = triggerEl || document.activeElement;

    const lb = document.getElementById('lightbox');
    if (!lb) return;

    updateLightboxView();
    lb.style.display = 'flex';
    lb.inert = false;
    lb.removeAttribute('inert');
    lb.setAttribute('aria-hidden', 'false');
    void lb.offsetWidth;
    lb.classList.add('active');

    const closeBtn = document.getElementById('lightbox-close');
    if (closeBtn) requestAnimationFrame(() => closeBtn.focus({ preventScroll: true }));
}

function updateLightboxView() {
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    const item = subAppState.activeImagesList[subAppState.lightboxIndex];
    if (item && img) {
        img.src = getOptimizedImageUrl(item.url, 1600);
        img.alt = item.title;
        if (cap) cap.textContent = `${item.title} — ${item.tag}`;
    }
}

function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb || !lb.classList.contains('active')) return;

    lb.classList.remove('active');
    lb.setAttribute('aria-hidden', 'true');
    lb.inert = true;
    lb.style.display = 'none';

    if (state.lastLightboxTrigger && typeof state.lastLightboxTrigger.focus === 'function' && document.contains(state.lastLightboxTrigger)) {
        state.lastLightboxTrigger.focus({ preventScroll: true });
    }
}

function initLightboxControls() {
    const closeBtn = document.getElementById('lightbox-close');
    const backdrop = document.getElementById('lightbox-backdrop');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const lb = document.getElementById('lightbox');

    if (lb && !lb.classList.contains('active')) {
        lb.setAttribute('aria-hidden', 'true');
        lb.inert = true;
        lb.style.display = 'none';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (subAppState.activeImagesList.length) {
                subAppState.lightboxIndex = (subAppState.lightboxIndex - 1 + subAppState.activeImagesList.length) % subAppState.activeImagesList.length;
                updateLightboxView();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (subAppState.activeImagesList.length) {
                subAppState.lightboxIndex = (subAppState.lightboxIndex + 1) % subAppState.activeImagesList.length;
                updateLightboxView();
            }
        });
    }

    document.addEventListener('keydown', e => {
        if (!lb || !lb.classList.contains('active') || !subAppState.activeImagesList.length) return;
        if (e.key === 'ArrowLeft') {
            subAppState.lightboxIndex = (subAppState.lightboxIndex - 1 + subAppState.activeImagesList.length) % subAppState.activeImagesList.length;
            updateLightboxView();
        } else if (e.key === 'ArrowRight') {
            subAppState.lightboxIndex = (subAppState.lightboxIndex + 1) % subAppState.activeImagesList.length;
            updateLightboxView();
        }
    });
}

// ============================================
// CAR PRICE PREDICTOR (CLIENT-SIDE APPROXIMATION)
// ============================================
function initCarPredictor() {
    const brandChips = document.querySelectorAll('#car-brand-pills .choice-chip');
    const fuelChips = document.querySelectorAll('#car-fuel-pills .choice-chip');
    const sliderYear = document.getElementById('slider-year');
    const sliderKm = document.getElementById('slider-km');
    const displayYear = document.getElementById('val-year-display');
    const displayKm = document.getElementById('val-km-display');
    const priceOutput = document.getElementById('car-estimated-price');

    let activeBrandMult = 1.3;
    let activeFuelMult = 1.0;

    brandChips.forEach(chip => {
        chip.addEventListener('click', () => {
            brandChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            activeBrandMult = parseFloat(chip.getAttribute('data-mult') || '1.0');
            calculatePrice();
        });
    });

    fuelChips.forEach(chip => {
        chip.addEventListener('click', () => {
            fuelChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            activeFuelMult = parseFloat(chip.getAttribute('data-mult') || '1.0');
            calculatePrice();
        });
    });

    if (sliderYear) {
        sliderYear.addEventListener('input', () => {
            if (displayYear) displayYear.textContent = sliderYear.value;
            calculatePrice();
        });
    }

    if (sliderKm) {
        sliderKm.addEventListener('input', () => {
            if (displayKm) displayKm.textContent = parseInt(sliderKm.value, 10).toLocaleString('en-IN');
            calculatePrice();
        });
    }

    function calculatePrice() {
        const year = sliderYear ? parseInt(sliderYear.value, 10) : 2021;
        const km = sliderKm ? parseInt(sliderKm.value, 10) : 42000;

        const age = 2026 - year;
        const basePrice = 14.5;
        const ageFactor = Math.pow(0.91, age);
        const kmFactor = Math.max(0.65, 1 - (km / 250000));

        let estimated = basePrice * ageFactor * kmFactor * activeBrandMult * activeFuelMult;
        estimated = Math.max(1.85, estimated);

        if (priceOutput) {
            priceOutput.textContent = estimated.toFixed(2);
        }
    }

    calculatePrice();
}

// ============================================
// SYSTEM TELEMETRY
// ============================================
function updateTelemetryValues() {
    const vpEl = document.getElementById('telemetry-viewport');
    const navEl = document.getElementById('telemetry-nav-mode');
    if (vpEl) vpEl.textContent = `${window.innerWidth} × ${window.innerHeight} px`;
    if (navEl) navEl.textContent = window.innerWidth <= 900 ? 'Dynamic Island' : 'Right Rail Dock';
}

function initTelemetry() {
    updateTelemetryValues();
    window.addEventListener('resize', updateTelemetryValues, { passive: true });
}

// ============================================
// CERTIFICATES DRIVE PREVIEW (GRID / LIST)
// ============================================
function initCertificates() {
    const DRIVE_FOLDER_ID = '1wFRH8H2lwrtnhro4XehpF6EbiDaY9jz7';
    document.querySelectorAll('[data-cert-view]').forEach(btn => {
        btn.addEventListener('click', () => {
            const viewMode = btn.getAttribute('data-cert-view') === 'list' ? 'list' : 'grid';
            const targetId = btn.getAttribute('data-cert-target') || 'certs-drive-frame';
            const frame = document.getElementById(targetId);

            document.querySelectorAll(`[data-cert-target="${targetId}"][data-cert-view]`).forEach(sibling => {
                const active = sibling === btn;
                sibling.classList.toggle('active', active);
                sibling.setAttribute('aria-pressed', active ? 'true' : 'false');
            });

            if (frame) {
                const nextUrl = `https://drive.google.com/embeddedfolderview?id=${DRIVE_FOLDER_ID}#${viewMode}`;
                frame.dataset.src = nextUrl;
                frame.setAttribute('src', nextUrl);
            }
        });
    });
}
