/**
 * VANSH KHANNA — PORTFOLIO V2
 * Signature VK Intro, Lenis Smooth Scroll + GSAP ScrollTrigger choreography,
 * VK wireframe + silk-ribbon canvas, stardust cursor trail, Devicon 3D carousel,
 * dual circular orbits (Portfolios & Certificates), and interactive modals.
 */

(function () {
  "use strict";

  const THEME_KEY = "vk-v2-theme";
  const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const params = new URLSearchParams(window.location.search);
  const skipIntro = reducedMotion || params.has("nointro");

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // =========================================================
  // DATA: FULL-COLOR DEVICON TECH STACK CAROUSEL
  // =========================================================
  const TECH_STACK = [
    { name: "Python", kind: "ML & Daemon", brand: "#3776AB", icon: "python/python-original" },
    { name: "Scikit-Learn", kind: "ML Pipelines", brand: "#F7931E", icon: "scikitlearn/scikitlearn-original" },
    { name: "Rust", kind: "Tauri 2 Core", brand: "#DEA584", icon: "rust/rust-original" },
    { name: "Java", kind: "OOP & SOLID", brand: "#EA2D2E", icon: "java/java-original" },
    { name: "JavaScript", kind: "Frontend", brand: "#F7DF1E", icon: "javascript/javascript-original" },
    { name: "HTML5", kind: "Semantic UI", brand: "#E34F26", icon: "html5/html5-original" },
    { name: "CSS3", kind: "Motion & Grid", brand: "#1572B6", icon: "css3/css3-original" },
    { name: "Flask", kind: "Cloud API", brand: "#3BA776", icon: "flask/flask-original" },
    { name: "SQLite", kind: "Knowledge Vault", brand: "#0F80CC", icon: "sqlite/sqlite-original" },
    { name: "PyTest", kind: "55/55 Suite", brand: "#0A9EDC", icon: "pytest/pytest-original" },
    { name: "Google Cloud", kind: "Gemini & Colab", brand: "#4285F4", icon: "googlecloud/googlecloud-original" },
    { name: "Git", kind: "Version Control", brand: "#F05032", icon: "git/git-original" },
    { name: "GitHub", kind: "Deployment", brand: "#8B949E", icon: "github/github-original" },
    { name: "VS Code", kind: "Environment", brand: "#007ACC", icon: "vscode/vscode-original" }
  ];

  const SKILL_WORDS = [
    "Zero-Leakage ML",
    "Feature Reduction",
    "Tauri 2 & Rust",
    "Local LLMs (Llama & Qwen)",
    "Java SOLID & OOP",
    "Python & PyTest",
    "SQLite & Obsidian",
    "Windows Automation",
    "DBMS & SQL",
    "Responsive Design",
    "GridSearchCV",
    "Embedded RFID",
    "Visual Curation",
    "Stage Operations",
    "Technical Writing",
    "Event Coordination",
    "Problem Solving",
    "Data Structures"
  ];

  // =========================================================
  // DATA: VASHAYA CLOUDINARY PHOTOGRAPHY ARCHIVE
  // =========================================================
  const CLOUDINARY_PHOTOS = {
    nature: [
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469979/vashaya_portfolio/6.jpg", title: "Forest Study I", tag: "Nature" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469982/vashaya_portfolio/7.jpg", title: "Highland Mist & Tea", tag: "Nature" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469984/vashaya_portfolio/8.jpg", title: "Earth Texture", tag: "Nature" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469985/vashaya_portfolio/9.jpg", title: "Prismatic Flora", tag: "Nature" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469921/vashaya_portfolio/10.jpg", title: "Granite & Foliage", tag: "Nature" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469928/vashaya_portfolio/11.jpg", title: "Highland Light", tag: "Nature" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469952/vashaya_portfolio/22.jpg", title: "Verdant Mist", tag: "Nature" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469954/vashaya_portfolio/23.jpg", title: "Misty Pass", tag: "Nature" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469955/vashaya_portfolio/24.jpg", title: "Sunbeam Veil", tag: "Nature" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469956/vashaya_portfolio/25.jpg", title: "Wild Horizon", tag: "Nature" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469964/vashaya_portfolio/29.jpg", title: "Root Architecture", tag: "Nature" }
    ],
    night: [
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469940/vashaya_portfolio/17.jpg", title: "Obsidian Dusk", tag: "Night" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469933/vashaya_portfolio/14.jpg", title: "Nocturne Spectrum", tag: "Night" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469943/vashaya_portfolio/19.jpg", title: "Midnight Solitude", tag: "Night" }
    ],
    landscape: [
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469933/vashaya_portfolio/14.jpg", title: "Vast Plains", tag: "Landscape" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469943/vashaya_portfolio/19.jpg", title: "Valley Shadow", tag: "Landscape" }
    ],
    eclectic: [
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469930/vashaya_portfolio/12.jpg", title: "Chromatic Study", tag: "Eclectic" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469935/vashaya_portfolio/15.jpg", title: "Geometric Shadow", tag: "Eclectic" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469941/vashaya_portfolio/18.jpg", title: "Prismatic Lens", tag: "Eclectic" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469949/vashaya_portfolio/20.jpg", title: "Subsurface Flare", tag: "Eclectic" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469938/vashaya_portfolio/16.jpg", title: "Abstract Rhythm", tag: "Eclectic" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469950/vashaya_portfolio/21.jpg", title: "Analog Grain", tag: "Eclectic" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469958/vashaya_portfolio/26.jpg", title: "Surface Dispersion", tag: "Eclectic" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469960/vashaya_portfolio/27.jpg", title: "Reflective Glass", tag: "Eclectic" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469961/vashaya_portfolio/28.jpg", title: "Edge Contrast", tag: "Eclectic" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469969/vashaya_portfolio/30.jpg", title: "Negative Space", tag: "Eclectic" },
      { url: "https://res.cloudinary.com/kymqk229/image/upload/v1794469970/vashaya_portfolio/31.jpg", title: "Final Exposure", tag: "Eclectic" }
    ]
  };

  // =========================================================
  // DATA: HIGHLIGHTS & PLACEHOLDER EVENT GALLERIES
  // =========================================================
  const EVENTS_DATA = [
    {
      id: "vashaya-studies",
      short: "VASHAYA",
      kicker: "Visual Direction · Photography",
      title: "VASHAYA Visual Studies",
      venue: "Cloudinary Archive",
      text: "Selected stills exploring light, botanical textures, dusk architecture, and negative space across nature and eclectic series.",
      photos: [
        CLOUDINARY_PHOTOS.nature[0].url,
        CLOUDINARY_PHOTOS.night[0].url,
        CLOUDINARY_PHOTOS.eclectic[0].url,
        CLOUDINARY_PHOTOS.nature[1].url
      ]
    },
    {
      id: "foundation",
      short: "MRU Media",
      kicker: "Leadership · Media Coordinator",
      title: "Dr. O.P. Bhalla Foundation",
      venue: "Manav Rachna University",
      text: "Directing photographic documentation, visual storytelling, and digital media coverage for foundation initiatives and campus events. (Placeholder slots ready for event stills.)",
      photos: []
    },
    {
      id: "techno",
      short: "Techno Club",
      kicker: "Leadership · Stage Operations",
      title: "Techno Club & Student Council",
      venue: "Modern Delhi International School",
      text: "Coordinated stage operations, multi-event technical run-of-show, scheduling, and presenter coordination. (Placeholder slots ready for event stills.)",
      photos: []
    }
  ];

  const EXTRA_EVENT_GALLERIES = {
    rfid: {
      id: "rfid",
      short: "RFID Build",
      kicker: "Hardware · Embedded Systems",
      title: "RFID Door Lock & Attendance System",
      venue: "Hardware Prototype Lab",
      text: "Embedded RFID authentication and door-lock module paired with automated real-time attendance logging. (Placeholder slots ready for circuit & hardware photos.)",
      photos: []
    }
  };

  // =========================================================
  // DATA: VERIFIED GOOGLE DRIVE CERTIFICATES (31 ENTRIES)
  // =========================================================
  const DRIVE_CERTIFICATES = [
    { id: "12r0OyiRdfyaTKl4hgBZDuYYIiowoUvsY", title: "Applied Machine Learning: Feature Engineering", issuer: "LinkedIn Learning", cat: "ml" },
    { id: "1pkTthgBybL1S1tQkLoNW0otttfY1kcSx", title: "Applied Machine Learning: Value Estimation", issuer: "LinkedIn Learning", cat: "ml" },
    { id: "1NJp2N6Ybn40DRA5Q_PypXczxFkPa5akN", title: "AI Foundations: Machine Learning", issuer: "LinkedIn Learning", cat: "ml" },
    { id: "1Wcn2LWVwRXlZmERXO4wnAfiUcjZz2Z3m", title: "Java Design Patterns: Creational, Behavioral & Structural", issuer: "LinkedIn Learning", cat: "java" },
    { id: "1sGGaQwEmq7F7m6kHakZeKVc-ecIYwaeD", title: "Learning SOLID Programming Principles", issuer: "LinkedIn Learning", cat: "java" },
    { id: "1_3uWTQh1y7no6NYDqtrdsOZcwVBls0gf", title: "Java Object-Oriented Programming", issuer: "LinkedIn Learning", cat: "java" },
    { id: "1dDZoT78rKarWvgxQOivTmJcAE9-D3vCO", title: "Java Exception Handling", issuer: "LinkedIn Learning", cat: "java" },
    { id: "1Ul_qESVfH2G7XjgP8ruxbuSVmVFt0wd0", title: "Java Threads & Concurrency", issuer: "LinkedIn Learning", cat: "java" },
    { id: "1kmJTUyb4qEFQinxSfseRao2oFphJ0aQy", title: "Data Structures using Python (Part 1)", issuer: "Infosys Springboard", cat: "java" },
    { id: "1uDfMZ077JBWkBdZ0Zq5WIUW9l0zFRrij", title: "Data Structures using Python (Part 2)", issuer: "Infosys Springboard", cat: "java" },
    { id: "1S-YEGnhT1kRhUbK1UNKWvTWccpiwR8o-", title: "Mahindra Rise National Quiz", issuer: "Mahindra Rise", cat: "honors" },
    { id: "17qe4dZ5IPAiboF_mC3tN58LVkzX2dQ2W", title: "Blood Donation Recognition Certificate", issuer: "Community Honor", cat: "honors" },
    { id: "13kbWO0jfvX2Z6Pn9A2MCRl_zScD6zBsM", title: "Drishti Competition Certificate", issuer: "Event Credential", cat: "honors" },
    { id: "1e-BhNIxvcia46jRphOOVF3yXFxhG-x7a", title: "Competition Credential #01", issuer: "Verified Drive File", cat: "honors" },
    { id: "1K152g9tW7gn-Sr7Ft8d_yvbgR0XNC9VZ", title: "Competition Credential #02", issuer: "Verified Drive File", cat: "honors" },
    { id: "1t3LpIKVSLAQrtHtmbyNuyDKP7OZMXeyH", title: "Merit & Appreciation Credential", issuer: "MRU / Honors", cat: "honors" },
    { id: "18pqVY_hbwq_L4svNy8-1lzqaRhJdtFWJ", title: "Verified Certificate Scan #01", issuer: "Drive Archive", cat: "honors" },
    { id: "1nq51JW9K75Ly2Co0r4bOV4fJUtBoDcuK", title: "Verified Certificate Scan #02", issuer: "Drive Archive", cat: "honors" },
    { id: "1b6TzfYAfYtDZo6jH7tqDPJq4GDZW05_I", title: "Verified Certificate Scan #03", issuer: "Drive Archive", cat: "honors" },
    { id: "1oM8zsYDt4vp0-XNv75so2y4-kvqX-Q38", title: "Verified Certificate Scan #04", issuer: "Drive Archive", cat: "honors" },
    { id: "1rl8qMRxOe-XMk_ecjUIWd42SYtIFoHnI", title: "Verified Certificate Scan #05", issuer: "Drive Archive", cat: "honors" },
    { id: "1pYHPl4bTk-j7YbKN5GCwUkKMwQEe2wO4", title: "Verified Certificate Scan #06", issuer: "Drive Archive", cat: "honors" },
    { id: "1mr0yW8qEDfWjcUteMw6kEzh8uB_CiGsQ", title: "Verified Certificate Scan #07", issuer: "Drive Archive", cat: "honors" },
    { id: "1rajg87Smh1YEqV7JDthhEhwocyxN9CpS", title: "Verified Certificate Scan #08", issuer: "Drive Archive", cat: "honors" },
    { id: "13RDTZM9AgrlvyjUAlh-DTSn2zJn93UOJ", title: "Verified Certificate Scan #09", issuer: "Drive Archive", cat: "honors" },
    { id: "1nfXlnJ_qKwRXPUg1gI0lGbA7SGI5_JzR", title: "Verified Certificate Scan #10", issuer: "Drive Archive", cat: "honors" },
    { id: "1kChtA0d0HQU6XC3kdcUjggQXxNuQ3fFy", title: "Verified Certificate Scan #11", issuer: "Drive Archive", cat: "honors" },
    { id: "1uqVEA_xjuEEBOpIja2rg0z6RsX_pfLKm", title: "Verified Certificate Scan #12", issuer: "Drive Archive", cat: "honors" },
    { id: "101Zlh5gA6k17-1J8GM7XuF0BNBdrEDrJ", title: "Verified Certificate Scan #13", issuer: "Drive Archive", cat: "honors" },
    { id: "1gIklp3YKlzHxwTb2z_aQqyCtM7wY54kU", title: "Verified Certificate Scan #14", issuer: "Drive Archive", cat: "honors" },
    { id: "1XHWRWrU5G62fLvtbbNKLc78P5tIdDg4e", title: "Verified Certificate Scan #15", issuer: "Drive Archive", cat: "honors" }
  ];

  function cloudinaryThumb(url, w = 600) {
    if (!url || !url.includes("/upload/")) return url;
    return url.replace("/upload/", `/upload/f_auto,q_auto,w_${w},c_scale/`);
  }

  // =========================================================
  // SMOOTH SCROLL (LENIS) + GSAP SCROLL CHOREOGRAPHY
  // =========================================================
  let lenis = null;

  function lockScroll(on) {
    if (lenis) {
      if (on) lenis.stop();
      else lenis.start();
    }
    document.body.style.overflow = on ? "hidden" : "";
  }

  function scrollToSection(hash) {
    const target = $(hash);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -64, duration: 1.45 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  }

  function initSmoothScroll() {
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    if (window.Lenis && !reducedMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95
      });

      if (typeof ScrollTrigger !== "undefined") {
        lenis.on("scroll", ScrollTrigger.update);
      }

      if (typeof gsap !== "undefined") {
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (t) => {
          lenis.raf(t);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
      lenis.stop();
    }

    document.addEventListener("click", (e) => {
      if (!(e.target instanceof Element)) return;
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      e.preventDefault();
      if (drawerOpen) setDrawerState(false);
      scrollToSection(href);
    });
  }

  // =========================================================
  // SIGNATURE VK LOADING INTRO
  // =========================================================
  let introDone = false;
  let introTl = null;

  function runVKIntro() {
    const introEl = $("#vk-intro");
    if (!introEl) {
      document.body.classList.remove("is-loading");
      if (lenis) lenis.start();
      return;
    }

    const barEl = $("#vk-intro-bar");
    const pctEl = $("#vk-intro-pct");
    const statusEl = $("#vk-intro-status");
    const skipBtn = $("#vk-intro-skip");

    const finishIntro = (immediate = false) => {
      if (introDone) return;
      introDone = true;
      document.removeEventListener("keydown", onKeySkip);
      introEl.removeEventListener("click", onClickSkip);
      if (immediate && introTl) introTl.kill();
      introEl.classList.add("is-done");
      document.body.classList.remove("is-loading");
      if (lenis) lenis.start();
      revealHeroAfterIntro(immediate);
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
    };

    const onKeySkip = () => finishIntro(true);
    const onClickSkip = () => finishIntro(true);

    if (skipIntro || typeof gsap === "undefined") {
      finishIntro(true);
      return;
    }

    document.addEventListener("keydown", onKeySkip);
    introEl.addEventListener("click", onClickSkip);
    if (skipBtn) skipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      finishIntro(true);
    });

    const counter = { val: 0 };
    introTl = gsap.timeline({ onComplete: () => finishIntro(false) });

    introTl
      .from(".vk-intro-emblem", { scale: 0.72, opacity: 0, duration: 0.55, ease: "expo.out" }, 0)
      .from(".vk-in-line > span", { yPercent: 115, opacity: 0, duration: 0.75, stagger: 0.1, ease: "expo.out" }, 0.12)
      .from(".vk-intro-roles", { y: 14, opacity: 0, duration: 0.55, ease: "power3.out" }, 0.35)
      .from(".vk-intro-loader, .vk-intro-skip", { opacity: 0, y: 10, duration: 0.4, ease: "power2.out" }, 0.4)
      .to(barEl, { scaleX: 1, duration: 1.15, ease: "power2.inOut" }, 0.35)
      .to(
        counter,
        {
          val: 100,
          duration: 1.15,
          ease: "power2.inOut",
          onUpdate: () => {
            const p = Math.round(counter.val);
            if (pctEl) pctEl.textContent = `${String(p).padStart(2, "0")}%`;
            if (statusEl) {
              if (p >= 92) statusEl.textContent = "SYSTEMS READY";
              else if (p >= 45) statusEl.textContent = "CALIBRATING PORTFOLIO";
            }
          }
        },
        0.35
      )
      .to(".vk-intro-center, .vk-intro-skip", { y: -22, opacity: 0, duration: 0.32, ease: "power3.in" }, 1.58)
      .to(
        introEl,
        {
          yPercent: -100,
          borderBottomLeftRadius: "42% 14vh",
          borderBottomRightRadius: "42% 14vh",
          duration: 0.75,
          ease: "expo.inOut"
        },
        1.72
      );
  }

  function revealHeroAfterIntro(immediate) {
    if (immediate || reducedMotion || typeof gsap === "undefined") return;
    gsap.from(".hero-stagger", {
      y: 28,
      opacity: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: "expo.out",
      clearProps: "transform,opacity"
    });
    gsap.from(".portrait-stage", {
      y: 36,
      scale: 0.94,
      opacity: 0,
      duration: 1.05,
      ease: "expo.out",
      clearProps: "transform,opacity"
    });
  }

  // =========================================================
  // SCROLL-DRIVEN KINETIC CHOREOGRAPHY ("COMING UP NEXT")
  // =========================================================
  function initScrollChoreography() {
    if (reducedMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
      $$(".reveal-head, .reveal-item").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    // Hero scrub parallax as you leave the top viewport
    gsap.to(".hero-copy-col", {
      y: -70,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".hero-visual-col", {
      y: 65,
      scale: 0.93,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    // Section headers sweep up cleanly
    $$(".reveal-head").forEach((head) => {
      gsap.from(head.children, {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: head, start: "top 88%", once: true }
      });
    });

    // Every individual card/item rises up as it enters the viewport
    $$(".reveal-item").forEach((item, idx) => {
      gsap.from(item, {
        y: 62,
        scale: 0.96,
        opacity: 0,
        duration: 0.95,
        delay: (idx % 3) * 0.04,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: item, start: "top 90%", once: true }
      });
    });

    // Timeline spine draws downward as you scroll through Experience
    const tlLineSpan = $(".tl-line span");
    if (tlLineSpan) {
      gsap.to(tlLineSpan, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: ".timeline", start: "top 75%", end: "bottom 55%", scrub: 0.5 }
      });
    }

    $$(".tl-dot").forEach((dot) => {
      gsap.from(dot, {
        scale: 0,
        duration: 0.65,
        ease: "back.out(2)",
        scrollTrigger: { trigger: dot, start: "top 82%", once: true }
      });
    });

    // 3D curved carousel gently tilts as you scroll past Skills
    gsap.fromTo(
      ".cyl",
      { rotateX: 12, y: 26 },
      {
        rotateX: -6,
        y: -20,
        ease: "none",
        scrollTrigger: { trigger: "#cylStage", start: "top bottom", end: "bottom top", scrub: 0.8 }
      }
    );
  }

  // =========================================================
  // INIT
  // =========================================================
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = $("#footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initThemeToggle();
    initSmoothScroll();
    initBackgroundScene();
    initCursorTrail();
    initMagneticAndHeroParallax();
    initMobileDrawer();
    initScrollProgressAndSpy();
    initToolkitCarousel();
    initSkillRows();
    initEventsMoments();
    initAllCircularOrbits();
    initModals();
    initCertsVault();
    initCarPredictor();
    initJarvisSimulator();
    initVashayaGallery();
    initCopyButtons();
    initScrollChoreography();
    runVKIntro();
  });

  // =========================================================
  // THEME TOGGLE (NOIR <-> WARM IVORY)
  // =========================================================
  function initThemeToggle() {
    const root = document.documentElement;
    const desktopBtn = $("#theme-toggle");
    const mobileBtn = $("#mobile-theme-toggle");
    const themeMeta = $('meta[name="theme-color"]');

    const isLight = () => root.dataset.theme === "light";

    function syncLabels() {
      const light = isLight();
      if (desktopBtn) {
        desktopBtn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
        desktopBtn.setAttribute("aria-pressed", String(light));
      }
      if (mobileBtn) {
        mobileBtn.setAttribute("aria-pressed", String(light));
      }
      if (themeMeta) {
        themeMeta.setAttribute("content", light ? "#f5f3ef" : "#0d0d0f");
      }
    }

    function applyTheme(next) {
      root.dataset.theme = next;
      root.style.colorScheme = next === "light" ? "light" : "dark";
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
      syncLabels();
      document.dispatchEvent(new CustomEvent("themechange", { detail: next }));
    }

    function toggleFrom(trigger) {
      const next = isLight() ? "noir" : "light";
      if (document.startViewTransition && !reducedMotion && trigger) {
        const r = trigger.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        const rad = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        const vt = document.startViewTransition(() => applyTheme(next));
        vt.ready
          .then(() => {
            root.animate(
              { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
              { duration: 750, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
            );
          })
          .catch(() => {});
      } else {
        applyTheme(next);
      }
    }

    syncLabels();
    if (desktopBtn) desktopBtn.addEventListener("click", () => toggleFrom(desktopBtn));
    if (mobileBtn) mobileBtn.addEventListener("click", () => toggleFrom(mobileBtn));
  }

  // =========================================================
  // BACKGROUND CANVAS: VK ARCHITECTURAL MONOGRAM + SILK RIBBONS + STARS
  // =========================================================
  function initBackgroundScene() {
    const canvas = $("#bg3d");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const RIBBONS = [
      { lines: 22, anchor: 0.62, speed: 1, twist: 1, amp: 0.15, width: 0.21, dir: 1 },
      { lines: 16, anchor: 0.32, speed: 0.7, twist: 1.35, amp: 0.11, width: 0.15, dir: -1 }
    ];

    const PALETTES = {
      noir: { rgb: ["212,188,159", "236,230,218"], alpha: [0.24, 0.13], star: "236,230,218", starMax: 0.48, vk: "212,188,159" },
      light: { rgb: ["122,88,54", "70,64,58"], alpha: [0.24, 0.11], star: "110,96,80", starMax: 0.32, vk: "122,88,54" }
    };

    let pal = PALETTES[document.documentElement.dataset.theme] || PALETTES.noir;
    document.addEventListener("themechange", () => {
      pal = PALETTES[document.documentElement.dataset.theme] || PALETTES.noir;
      if (reducedMotion) drawFrame(0);
    });

    let stars = [];
    let w = 0;
    let h = 0;
    let smoothY = window.scrollY;
    let vel = 0;
    let energy = 0;

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.round((w * h) / 14000));
      stars = Array.from({ length: count }, () => {
        const depth = [0.04, 0.1, 0.18][Math.floor(Math.random() * 3)];
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          depth,
          r: 0.4 + depth * 3 * Math.random(),
          a: 0.06 + depth * Math.random(),
          sp: 0.2 + Math.random() * 0.6,
          ph: Math.random() * 6.28
        };
      });
    }

    function drawVKWireframe(t, sc) {
      const cx = w * 0.5;
      const cy = h * 0.5 + Math.sin(sc * 0.0007) * 26;
      const baseSize = Math.min(w, h) * 0.34;
      const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 0.0011) * 0.024 + energy * 0.055;
      const size = baseSize * pulse;
      const tilt = reducedMotion ? 0 : Math.sin(t * 0.0004) * 0.04 + sc * 0.0001;
      const rotOuter = reducedMotion ? 0 : t * 0.00022;
      const rotMid = reducedMotion ? 0 : -t * 0.00036;
      const rotInner = reducedMotion ? 0 : t * 0.00052;

      ctx.save();
      ctx.translate(cx, cy);

      // Animated rotating telemetry arcs & orbiting luminous satellites around VK
      const drawArcRing = (radius, angle, segs, lineW, alpha, dash) => {
        ctx.save();
        ctx.rotate(angle);
        ctx.strokeStyle = `rgba(${pal.vk},${alpha.toFixed(3)})`;
        ctx.lineWidth = lineW;
        if (dash) ctx.setLineDash(dash);
        for (let s = 0; s < segs; s++) {
          const start = (s / segs) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(0, 0, radius, start, start + (Math.PI * 2) / segs * 0.62);
          ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.restore();
      };

      drawArcRing(size * 1.12, rotOuter, 3, 1.2, 0.14 + energy * 0.08, [5, 10]);
      drawArcRing(size * 0.96, rotMid, 2, 1.4, 0.18 + energy * 0.1, null);
      drawArcRing(size * 0.80, rotInner, 4, 1.0, 0.12 + energy * 0.07, [2, 6]);

      // Orbiting luminous dots on the outer & mid rings
      [
        { r: size * 1.12, a: rotOuter * 1.8, rad: 3.2, alpha: 0.48 },
        { r: size * 1.12, a: rotOuter * 1.8 + Math.PI, rad: 2.4, alpha: 0.35 },
        { r: size * 0.96, a: rotMid * 1.5 + 1.1, rad: 3.6, alpha: 0.58 },
        { r: size * 0.80, a: rotInner * 1.6 + 2.4, rad: 2.6, alpha: 0.42 }
      ].forEach((sat) => {
        const sx = Math.cos(sat.a) * sat.r;
        const sy = Math.sin(sat.a) * sat.r;
        ctx.fillStyle = `rgba(${pal.vk},${Math.min(0.85, sat.alpha + energy * 0.2).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sat.rad, 0, Math.PI * 2);
        ctx.fill();
      });

      // Prominent Architectural 'VK' Monogram with soft halo & double stroke
      ctx.rotate(tilt);
      ctx.shadowColor = `rgba(${pal.vk},0.35)`;
      ctx.shadowBlur = 18;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const vw = size * 0.46;
      const vh = size * 0.48;

      const traceVK = () => {
        ctx.beginPath();
        // 'V'
        ctx.moveTo(-vw * 0.96, -vh);
        ctx.lineTo(-vw * 0.48, vh);
        ctx.lineTo(-vw * 0.02, -vh);
        // 'K'
        ctx.moveTo(vw * 0.18, -vh);
        ctx.lineTo(vw * 0.18, vh);
        ctx.moveTo(vw * 0.95, -vh);
        ctx.lineTo(vw * 0.18, 0.02 * vh);
        ctx.lineTo(vw * 0.98, vh);
      };

      // Soft wide glow stroke
      ctx.strokeStyle = `rgba(${pal.vk},${(0.08 + energy * 0.06).toFixed(3)})`;
      ctx.lineWidth = 6;
      traceVK();
      ctx.stroke();

      // Crisp inner architectural stroke
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(${pal.vk},${(0.21 + energy * 0.1).toFixed(3)})`;
      ctx.lineWidth = 2.0;
      traceVK();
      ctx.stroke();

      ctx.restore();
    }

    function drawRibbon(r, idx, t, sc) {
      const rgb = pal.rgb[idx];
      const alpha = pal.alpha[idx];
      const steps = Math.max(48, Math.ceil(w / 14));
      const cy = h * (r.anchor + 0.1 * Math.sin(sc * 0.0004 * r.dir));
      const p = t * 0.00004 * r.speed + sc * 0.00055 * r.dir;
      const amp = h * r.amp * (1 + energy * 0.32);
      const width = h * r.width * (1 + energy * 0.45);

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, `rgba(${rgb},0)`);
      grad.addColorStop(0.2, `rgba(${rgb},1)`);
      grad.addColorStop(0.8, `rgba(${rgb},1)`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;

      for (let i = 0; i < r.lines; i++) {
        const k = i / (r.lines - 1) - 0.5;
        ctx.globalAlpha = alpha * (1 - Math.abs(k) * 1.1) * (1 + energy * 0.5);
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const x = (s / steps) * w;
          const u = x / w;
          const centre = cy + amp * Math.sin(u * 4.2 + p * 6) + amp * 0.45 * Math.sin(u * 9.1 - p * 4 + 1.3);
          const spread = width * Math.sin(u * 3.1 * r.twist + p * 5 + 0.6);
          const y = centre + k * spread + Math.sin(u * 14 + i * 0.35 + p * 3) * 2.5;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function drawFrame(t) {
      const prev = smoothY;
      smoothY += (window.scrollY - smoothY) * 0.08;
      vel += (smoothY - prev - vel) * 0.15;
      energy += ((reducedMotion ? 0 : Math.min(Math.abs(vel) / 30, 1)) - energy) * 0.08;
      const time = reducedMotion ? 0 : t;

      ctx.clearRect(0, 0, w, h);

      drawVKWireframe(time, smoothY);

      for (const s of stars) {
        const y = (((s.y - smoothY * s.depth) % h) + h) % h;
        const tw = reducedMotion ? 1 : 0.6 + 0.4 * Math.sin(t * 0.001 * s.sp + s.ph);
        ctx.fillStyle = `rgba(${pal.star},${Math.min(pal.starMax, s.a * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      RIBBONS.forEach((r, i) => drawRibbon(r, i, time, smoothY));
    }

    build();
    window.addEventListener("resize", () => {
      build();
      if (reducedMotion) drawFrame(0);
    }, { passive: true });

    if (reducedMotion) {
      drawFrame(0);
      return;
    }

    function loop(t) {
      if (!document.hidden) drawFrame(t);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  // =========================================================
  // CURSOR DOT + STARDUST MOUSE TRAIL (#trail)
  // =========================================================
  function initCursorTrail() {
    if (!finePointer || reducedMotion) return;

    const root = document.documentElement;
    const dot = $(".cursor-dot");
    const cv = $("#trail");
    if (!dot || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    root.classList.add("has-cursor");

    let inkRGB = [241, 239, 234];
    let accentRGB = [212, 188, 159];

    function readColors() {
      const cs = getComputedStyle(root);
      const parseHex = (h) => {
        h = h.trim().replace("#", "");
        if (h.length === 3) h = h.split("").map((c) => c + c).join("");
        const n = parseInt(h, 16);
        return Number.isNaN(n) ? null : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      };
      const iCol = parseHex(cs.getPropertyValue("--ink"));
      const aCol = parseHex(cs.getPropertyValue("--accent"));
      if (iCol) inkRGB = iCol;
      if (aCol) accentRGB = aCol;
    }
    readColors();
    document.addEventListener("themechange", readColors);

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = window.innerWidth * dpr;
      cv.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const trail = [];
    const dust = [];
    let last = null;

    window.addEventListener(
      "pointermove",
      (e) => {
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        const now = performance.now();
        trail.push({ x: e.clientX, y: e.clientY, t: now });
        if (last) {
          const d = Math.hypot(e.clientX - last.x, e.clientY - last.y);
          const n = Math.min(3, Math.floor(d / 12));
          for (let i = 0; i < n; i++) {
            if (Math.random() > 0.6) continue;
            dust.push({
              x: e.clientX + (Math.random() - 0.5) * 10,
              y: e.clientY + (Math.random() - 0.5) * 10,
              vx: (Math.random() - 0.5) * 0.5,
              vy: -Math.random() * 0.45 - 0.1,
              life: 0,
              max: 650 + Math.random() * 650,
              r: 0.7 + Math.random() * 1.4,
              star: Math.random() < 0.3,
              accent: Math.random() < 0.45
            });
          }
        }
        last = { x: e.clientX, y: e.clientY };
      },
      { passive: true }
    );

    document.addEventListener("pointerover", (e) => {
      if (!(e.target instanceof Element)) return;
      dot.classList.toggle(
        "hover",
        Boolean(e.target.closest("a, button, .tcard, .orbit-node-card, .event-orbit, .arch-card"))
      );
    });

    document.addEventListener("pointerleave", () => {
      dot.style.opacity = "0";
    });
    document.addEventListener("pointerenter", () => {
      dot.style.opacity = "";
    });

    let prev = performance.now();
    function draw(now) {
      const dt = Math.min(50, now - prev);
      prev = now;

      if (!document.hidden) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        while (trail.length && now - trail[0].t > 320) trail.shift();
        if (trail.length > 2) {
          for (let i = 1; i < trail.length; i++) {
            const a = trail[i - 1];
            const b = trail[i];
            const k = i / trail.length;
            ctx.strokeStyle = `rgba(${inkRGB.join(",")},${(k * 0.32).toFixed(3)})`;
            ctx.lineWidth = k * 1.8;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        for (let i = dust.length - 1; i >= 0; i--) {
          const p = dust[i];
          p.life += dt;
          if (p.life > p.max) {
            dust.splice(i, 1);
            continue;
          }
          p.x += p.vx * dt * 0.06;
          p.y += p.vy * dt * 0.06;
          const f = 1 - p.life / p.max;
          const c = p.accent ? accentRGB : inkRGB;
          ctx.fillStyle = `rgba(${c.join(",")},${(f * 0.72).toFixed(3)})`;
          if (p.star) {
            const s = p.r * 2.6 * (0.6 + f * 0.4);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y - s);
            ctx.quadraticCurveTo(p.x, p.y, p.x + s, p.y);
            ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + s);
            ctx.quadraticCurveTo(p.x, p.y, p.x - s, p.y);
            ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - s);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * f, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  // =========================================================
  // MAGNETIC BUTTONS & SUBTLE HERO PORTRAIT PARALLAX
  // =========================================================
  function initMagneticAndHeroParallax() {
    if (!finePointer || reducedMotion) return;

    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.24;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });

    const hero = $(".hero");
    const arch = $(".arch-card");
    const orbits = $(".hero-orbits");
    if (hero && arch) {
      hero.addEventListener(
        "pointermove",
        (e) => {
          const px = e.clientX / window.innerWidth - 0.5;
          const py = e.clientY / window.innerHeight - 0.5;
          arch.style.transform = `translate3d(${(px * 12).toFixed(1)}px, ${(py * 8).toFixed(1)}px, 0)`;
          if (orbits) {
            orbits.style.transform = `translate3d(${(px * -14).toFixed(1)}px, ${(py * -9).toFixed(1)}px, 0)`;
          }
        },
        { passive: true }
      );
    }
  }

  // =========================================================
  // MOBILE DRAWER
  // =========================================================
  let drawerOpen = false;

  function setDrawerState(open) {
    const drawer = $("#mobile-drawer");
    const burger = $("#nav-burger");
    const closeBtn = $("#drawer-close");
    if (!drawer || !burger) return;

    drawerOpen = open;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");

    if (open) {
      drawer.inert = false;
      drawer.removeAttribute("inert");
      lockScroll(true);
      if (closeBtn) requestAnimationFrame(() => closeBtn.focus({ preventScroll: true }));
    } else {
      drawer.inert = true;
      lockScroll(false);
      burger.focus({ preventScroll: true });
    }
  }

  function initMobileDrawer() {
    const burger = $("#nav-burger");
    const closeBtn = $("#drawer-close");
    const drawer = $("#mobile-drawer");
    if (!burger || !drawer) return;

    burger.addEventListener("click", () => setDrawerState(!drawerOpen));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawerState(false));

    window.addEventListener("resize", () => {
      if (drawerOpen && window.innerWidth > 860) setDrawerState(false);
    });
  }

  // =========================================================
  // SCROLL PROGRESS BAR & ACTIVE SECTION SPY
  // =========================================================
  function initScrollProgressAndSpy() {
    const bar = $("#scroll-progress-bar");
    let ticking = false;

    const updateBar = () => {
      ticking = false;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateBar);
        }
      },
      { passive: true }
    );
    updateBar();

    const navLinks = $$(".nav-links a");
    const sections = $$("main section[id]");
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((sec) => spy.observe(sec));
  }

  // =========================================================
  // 03 — 3D CURVED TECH CAROUSEL (FULL-COLOR DEVICON LOGOS)
  // =========================================================
  function initToolkitCarousel() {
    const cyl = $("#cyl");
    const cylStage = $("#cylStage");
    const bigName = $("#cylName");
    if (!cyl || !cylStage) return;

    const totalStr = String(TECH_STACK.length).padStart(2, "0");
    cyl.innerHTML = TECH_STACK.map(
      (t, i) => `
      <div class="tcard" data-name="${t.name}" tabindex="0" role="button" aria-pressed="false" style="--brand:${t.brand};">
        <div class="tcard-in">
          <span class="tc-ring" aria-hidden="true"></span>
          <span class="tc-glare" aria-hidden="true"></span>
          <span class="tc-aura" aria-hidden="true"></span>
          <span class="tc-top" aria-hidden="true">
            <span class="mono">${String(i + 1).padStart(2, "0")} / ${totalStr}</span>
            <span class="tc-dot"></span>
          </span>
          <span class="tc-logo" aria-hidden="true">
            <img src="${DEVICON}/${t.icon}.svg" alt="${t.name} logo" width="56" height="56" decoding="async" />
          </span>
          <span class="tc-name">${t.name}</span>
          <span class="tc-kind mono">${t.kind}</span>
          <span class="tc-bar" aria-hidden="true"><i></i></span>
        </div>
      </div>`
    ).join("");

    const tcards = $$(".tcard", cyl);
    const carousel = {
      off: 0,
      vel: reducedMotion ? 0 : 48,
      base: reducedMotion ? 0 : 48,
      drag: false,
      lastX: 0,
      moved: 0,
      downAt: 0,
      downCard: null,
      visible: true,
      hold: false,
      holdUntil: 0,
      targetOff: null,
      gap: 236,
      focus: null
    };

    function layoutCarousel() {
      carousel.gap = (tcards[0]?.offsetWidth || 202) + 34;
    }
    layoutCarousel();
    window.addEventListener("resize", layoutCarousel, { passive: true });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => {
        carousel.visible = en.isIntersecting;
      }).observe(cylStage);
    }

    if (finePointer) {
      tcards.forEach((card) => {
        const inner = $(".tcard-in", card);
        card.addEventListener("pointermove", (e) => {
          if (carousel.drag || !inner) return;
          const r = inner.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          inner.style.setProperty("--ry", `${((px - 0.5) * 16).toFixed(1)}deg`);
          inner.style.setProperty("--rx", `${((0.5 - py) * 16).toFixed(1)}deg`);
          inner.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
          inner.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        });
        card.addEventListener("pointerleave", () => {
          if (!inner) return;
          inner.style.setProperty("--rx", "0deg");
          inner.style.setProperty("--ry", "0deg");
        });
      });
    }

    function cardX(i) {
      const total = carousel.gap * tcards.length;
      return (((i * carousel.gap + carousel.off) % total) + total) % total - total / 2;
    }

    function bringToCenter(card) {
      const i = tcards.indexOf(card);
      if (i === -1) return;
      const dx = -cardX(i);
      carousel.targetOff = carousel.off + dx;
      carousel.vel = 0;
      carousel.hold = true;
      carousel.holdUntil = performance.now() + 2200;
    }

    cylStage.addEventListener("pointerdown", (e) => {
      carousel.drag = true;
      carousel.targetOff = null;
      carousel.moved = 0;
      carousel.lastX = e.clientX;
      carousel.downAt = performance.now();
      carousel.downCard = e.target instanceof Element ? e.target.closest(".tcard") : null;
      cylStage.setPointerCapture(e.pointerId);
      cylStage.classList.add("dragging");
    });

    cylStage.addEventListener("pointermove", (e) => {
      if (!carousel.drag) return;
      const dx = e.clientX - carousel.lastX;
      carousel.lastX = e.clientX;
      carousel.moved += Math.abs(dx);
      carousel.off += dx;
      carousel.vel = dx * 45;
    });

    const endDrag = () => {
      if (!carousel.drag) return;
      carousel.drag = false;
      cylStage.classList.remove("dragging");
      const isTap = carousel.moved < 6 && performance.now() - carousel.downAt < 450;
      if (isTap && carousel.downCard) bringToCenter(carousel.downCard);
    };

    cylStage.addEventListener("pointerup", endDrag);
    cylStage.addEventListener("pointercancel", endDrag);
    cylStage.addEventListener("pointerenter", () => {
      if (!reducedMotion) carousel.base = 14;
    });
    cylStage.addEventListener("pointerleave", () => {
      if (!reducedMotion) carousel.base = 48;
    });
    cylStage.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target instanceof Element && e.target.classList.contains("tcard")) {
        e.preventDefault();
        bringToCenter(e.target);
      }
    });

    function onFocusChange(card) {
      const brand = getComputedStyle(card).getPropertyValue("--brand").trim();
      cylStage.style.setProperty("--stage-brand", brand);
      if (bigName) {
        bigName.innerHTML = `<div class="cn-word">${card.dataset.name}</div>`;
      }
      tcards.forEach((c) => c.setAttribute("aria-pressed", String(c === card)));
    }

    function renderCards(dt) {
      const now = performance.now();
      if (carousel.hold && now > carousel.holdUntil) carousel.hold = false;

      if (carousel.targetOff !== null) {
        const diff = carousel.targetOff - carousel.off;
        carousel.off += diff * Math.min(1, dt * 8);
        if (Math.abs(diff) < 0.4) {
          carousel.off = carousel.targetOff;
          carousel.targetOff = null;
        }
      } else if (!carousel.drag && !reducedMotion) {
        const targetVel = carousel.hold ? 0 : carousel.base;
        carousel.vel += (targetVel - carousel.vel) * 0.05;
        carousel.off += carousel.vel * dt;
      }

      const total = carousel.gap * tcards.length;
      const halfW = Math.max(cylStage.clientWidth / 2, carousel.gap * 1.5);
      let closest = Infinity;
      let focusCard = null;

      tcards.forEach((c, i) => {
        const x = (((i * carousel.gap + carousel.off) % total) + total) % total - total / 2;
        const d = Math.max(-1.4, Math.min(1.4, x / halfW));
        const ad = Math.abs(d);
        const scale = 1.1 - Math.min(ad, 1) * 0.28;
        const rot = -d * 20;
        const z = -ad * ad * 150;
        const y = ad * ad * 16;

        c.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        c.style.opacity = Math.max(0, 1 - Math.pow(Math.max(0, ad - 0.55), 1.4) * 1.3).toFixed(3);
        c.style.zIndex = String(100 - Math.round(ad * 50));
        c.style.setProperty("--lit", Math.max(0, 1 - ad).toFixed(3));

        if (ad < closest) {
          closest = ad;
          focusCard = c;
        }
      });

      if (focusCard && focusCard !== carousel.focus) {
        if (carousel.focus) carousel.focus.classList.remove("focus");
        focusCard.classList.add("focus");
        carousel.focus = focusCard;
        onFocusChange(focusCard);
      }
    }

    renderCards(0.016);
    if (reducedMotion) return;

    let last = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (carousel.visible && !document.hidden) renderCards(dt);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // =========================================================
  // 03b — DUAL OPPOSITE-DRIFTING SKILL MARQUEE ROWS
  // =========================================================
  function initSkillRows() {
    const container = $("#skillRows");
    if (!container) return;

    const half = Math.ceil(SKILL_WORDS.length / 2);
    const makeRow = (list) =>
      [...list, ...list]
        .map((s, i) => `<span class="sk ${i % 3 === 1 ? "serif" : ""}">${s}</span><i aria-hidden="true">✦</i>`)
        .join("");

    container.innerHTML = `
      <div class="sk-row"><div class="sk-track">${makeRow(SKILL_WORDS.slice(0, half))}</div></div>
      <div class="sk-row rev"><div class="sk-track">${makeRow(SKILL_WORDS.slice(half))}</div></div>
    `;
  }

  // =========================================================
  // 05 & 06 — CIRCULAR ORBIT ENGINE (PORTFOLIOS & CERTIFICATES)
  // =========================================================
  function initAllCircularOrbits() {
    $$("[data-orbit-stage]").forEach((stage, stageIdx) => {
      const nodes = $$(".orbit-node-card", stage);
      if (!nodes.length) return;

      const orbit = {
        angle: stageIdx % 2 === 0 ? -0.4 : 0.15,
        speed: stageIdx % 2 === 0 ? 0.22 : -0.2,
        targetSpeed: stageIdx % 2 === 0 ? 0.22 : -0.2,
        visible: true
      };

      const defaultSpeed = orbit.speed;
      stage.addEventListener("pointerenter", () => (orbit.targetSpeed = 0));
      stage.addEventListener("pointerleave", () => (orbit.targetSpeed = defaultSpeed));
      stage.addEventListener("focusin", () => (orbit.targetSpeed = 0));
      stage.addEventListener("focusout", () => (orbit.targetSpeed = defaultSpeed));

      if ("IntersectionObserver" in window) {
        new IntersectionObserver(([en]) => {
          orbit.visible = en.isIntersecting;
        }).observe(stage);
      }

      function positionNodes(dt) {
        if (!reducedMotion) {
          orbit.speed += (orbit.targetSpeed - orbit.speed) * 0.08;
          orbit.angle += orbit.speed * dt;
        }
        const w = stage.clientWidth || 440;
        const r = w < 400 ? w * 0.41 : w * 0.37;
        const n = nodes.length;

        nodes.forEach((node, i) => {
          const ang = orbit.angle + (i / n) * Math.PI * 2;
          const x = Math.cos(ang) * r;
          const y = Math.sin(ang) * r;
          const depth = (Math.sin(ang) + 1) / 2;
          const scale = 0.88 + depth * 0.16;
          node.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          node.style.zIndex = String(20 + Math.round(depth * 15));
        });
      }

      positionNodes(0);
      window.addEventListener("resize", () => positionNodes(0), { passive: true });
      if (reducedMotion) return;

      let last = performance.now();
      function loop(now) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (orbit.visible && !document.hidden) positionNodes(dt);
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    });
  }

  // =========================================================
  // 07 — HIGHLIGHTS & MOMENTS (ORBITAL PHOTO RINGS)
  // =========================================================
  function initEventsMoments() {
    const eventsEl = $("#events");
    if (!eventsEl) return;

    const getPhotos = (ev) =>
      ev.photos.length
        ? ev.photos
        : Array.from({ length: 4 }, (_, i) => ({ placeholder: `${ev.short} · Photo ${String(i + 1).padStart(2, "0")}` }));

    eventsEl.innerHTML = EVENTS_DATA.map((ev, idx) => {
      const photos = getPhotos(ev);
      return `
      <article class="event reveal-item" data-event="${ev.id}">
        <div class="event-orbit" data-open-event="${ev.id}" role="button" tabindex="0">
          <div class="ev-path" aria-hidden="true"></div>
          <div class="ev-path p2" aria-hidden="true"></div>
          <div class="event-core">
            <span class="mono">${String(idx + 1).padStart(2, "0")} / ${String(EVENTS_DATA.length).padStart(2, "0")}</span>
            <b>${ev.short}</b>
            <span class="mono">View →</span>
          </div>
          ${photos
            .map((p, i) =>
              typeof p === "string"
                ? `<figure class="orbit-photo"><img src="${cloudinaryThumb(p, 400)}" alt="${ev.title} photo ${i + 1}" width="240" height="300" loading="lazy" decoding="async" /></figure>`
                : `<figure class="orbit-photo"><div class="ph mono"><span>${p.placeholder}</span></div></figure>`
            )
            .join("")}
        </div>
        <div class="event-info">
          <span class="kicker mono">${ev.kicker}</span>
          <h3>${ev.title}</h3>
          <div class="event-meta mono">
            <span><b>${String(photos.length).padStart(2, "0")}</b>Photos</span>
            <span><b class="venue">${ev.venue}</b>Venue</span>
          </div>
          <p>${ev.text}</p>
          <button type="button" class="btn btn-ghost magnetic" data-open-event="${ev.id}">
            <span>View gallery →</span>
          </button>
        </div>
      </article>`;
    }).join("");

    const orbits = $$(".event-orbit", eventsEl).map((el) => ({
      el,
      photos: $$(".orbit-photo", el),
      a: Math.random() * Math.PI * 2,
      speed: 0.28,
      target: 0.28,
      visible: true
    }));

    orbits.forEach((o) => {
      o.el.addEventListener("pointerenter", () => (o.target = 0.05));
      o.el.addEventListener("pointerleave", () => (o.target = 0.28));
      o.el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openEventGallery(o.el.getAttribute("data-open-event"), o.el);
        }
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(([en]) => (o.visible = en.isIntersecting)).observe(o.el);
      }
    });

    function frameOrbits(dt) {
      orbits.forEach((o) => {
        if (!o.visible) return;
        if (!reducedMotion) {
          o.speed += (o.target - o.speed) * 0.06;
          o.a += o.speed * dt;
        }
        const w = o.el.clientWidth || 400;
        const rx = w * 0.37;
        const ry = w * 0.22;
        const n = o.photos.length;

        o.photos.forEach((ph, i) => {
          const ang = o.a + (i / n) * Math.PI * 2;
          const depth = (Math.sin(ang) + 1) / 2;
          const x = Math.cos(ang) * rx;
          const y = Math.sin(ang) * ry;
          const s = 0.7 + depth * 0.36;
          ph.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(Math.cos(ang) * -6).toFixed(1)}deg) scale(${s.toFixed(3)})`;
          ph.style.zIndex = depth > 0.5 ? String(60 + Math.round(depth * 20)) : String(10 + Math.round(depth * 20));
          ph.style.opacity = (0.52 + depth * 0.48).toFixed(3);
        });
      });
    }

    frameOrbits(0);
    if (!reducedMotion) {
      let last = performance.now();
      function loop(now) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!document.hidden) frameOrbits(dt);
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    }

    document.addEventListener("click", (e) => {
      if (!(e.target instanceof Element)) return;
      const trigger = e.target.closest("[data-open-event]");
      if (trigger) {
        openEventGallery(trigger.getAttribute("data-open-event"), trigger);
      }
    });

    const closeBtn = $("#evClose");
    const prevBtn = $("#ev-prev");
    const nextBtn = $("#ev-next");
    if (closeBtn) closeBtn.addEventListener("click", closeEventGallery);
    if (prevBtn) prevBtn.addEventListener("click", () => showEventSlide(evIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showEventSlide(evIndex + 1));

    const view = $("#eventView");
    let touchX = null;
    if (view) {
      view.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
      view.addEventListener(
        "touchend",
        (e) => {
          if (touchX === null) return;
          const d = e.changedTouches[0].clientX - touchX;
          if (Math.abs(d) > 48) showEventSlide(evIndex + (d < 0 ? 1 : -1));
          touchX = null;
        },
        { passive: true }
      );
    }
  }

  let evOpen = false;
  let evIndex = 0;
  let evSlideEls = [];
  let evThumbEls = [];
  let evTrigger = null;

  function openEventGallery(id, triggerEl) {
    const ev = EVENTS_DATA.find((x) => x.id === id) || EXTRA_EVENT_GALLERIES[id];
    const view = $("#eventView");
    if (!ev || !view) return;

    evTrigger = triggerEl || document.activeElement;
    evOpen = true;
    evIndex = 0;

    const photos = ev.photos.length
      ? ev.photos
      : Array.from({ length: 4 }, (_, i) => ({
          placeholder: `${ev.title} — Photo Slot ${String(i + 1).padStart(2, "0")} (Add your event photo here)`
        }));

    $("#ev-kicker").textContent = `${ev.kicker} · ${ev.venue}`;
    $("#ev-title").textContent = ev.title;
    $("#ev-desc").textContent = ev.text;

    const slidesEl = $("#ev-slides");
    const thumbsEl = $("#ev-thumbs");

    slidesEl.innerHTML = photos
      .map((p, i) =>
        typeof p === "string"
          ? `<div class="ev-slide ${i === 0 ? "active" : ""}"><img src="${cloudinaryThumb(p, 1500)}" alt="${ev.title} photo ${i + 1}" /></div>`
          : `<div class="ev-slide ${i === 0 ? "active" : ""}"><div class="ph mono"><span>${p.placeholder}</span></div></div>`
      )
      .join("");

    thumbsEl.innerHTML = photos
      .map((p, i) =>
        typeof p === "string"
          ? `<button type="button" class="ev-thumb ${i === 0 ? "active" : ""}" data-ev-i="${i}" aria-label="Slide ${i + 1}"><img src="${cloudinaryThumb(p, 200)}" alt="" /></button>`
          : `<button type="button" class="ev-thumb ${i === 0 ? "active" : ""}" data-ev-i="${i}" aria-label="Placeholder ${i + 1}"><div class="ph mono">${i + 1}</div></button>`
      )
      .join("");

    evSlideEls = $$(".ev-slide", slidesEl);
    evThumbEls = $$(".ev-thumb", thumbsEl);
    evThumbEls.forEach((t) =>
      t.addEventListener("click", () => showEventSlide(parseInt(t.getAttribute("data-ev-i"), 10)))
    );

    $("#ev-count").textContent = `01 / ${String(photos.length).padStart(2, "0")}`;

    view.inert = false;
    view.removeAttribute("inert");
    view.setAttribute("aria-hidden", "false");
    view.classList.add("open");
    lockScroll(true);

    const closeBtn = $("#evClose");
    if (closeBtn) requestAnimationFrame(() => closeBtn.focus({ preventScroll: true }));
  }

  function showEventSlide(nextIdx) {
    if (!evSlideEls.length) return;
    const n = evSlideEls.length;
    evIndex = ((nextIdx % n) + n) % n;
    evSlideEls.forEach((s, i) => s.classList.toggle("active", i === evIndex));
    evThumbEls.forEach((t, i) => t.classList.toggle("active", i === evIndex));
    $("#ev-count").textContent = `${String(evIndex + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
  }

  function closeEventGallery() {
    const view = $("#eventView");
    if (!view || !evOpen) return;
    evOpen = false;
    view.classList.remove("open");
    view.setAttribute("aria-hidden", "true");
    view.inert = true;
    lockScroll(false);
    if (evTrigger && typeof evTrigger.focus === "function" && document.contains(evTrigger)) {
      evTrigger.focus({ preventScroll: true });
    }
  }

  // =========================================================
  // ACCESSIBLE MODAL ENGINE
  // =========================================================
  let lastTrigger = null;

  function openModal(id, triggerEl) {
    const modal = document.getElementById(id);
    if (!modal) return;

    $$(".modal-overlay.open").forEach((m) => {
      if (m.id !== id) closeModal(m.id, true);
    });

    lastTrigger = triggerEl || document.activeElement;
    modal.inert = false;
    modal.removeAttribute("inert");
    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("open");
    lockScroll(true);

    if (id === "modal-certs") {
      const cat = triggerEl && triggerEl.getAttribute("data-cert-cat") ? triggerEl.getAttribute("data-cert-cat") : "all";
      renderCertsVault(cat);
    }

    if (id === "modal-vashaya") {
      renderVashayaGrid();
    }

    const focusTarget = $(".modal-close", modal) || $(".modal-panel", modal);
    if (focusTarget) requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
  }

  function closeModal(id, silent = false) {
    const modal = document.getElementById(id);
    if (!modal || !modal.classList.contains("open")) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    modal.inert = true;

    if (!silent) {
      lockScroll(false);
      if (lastTrigger && typeof lastTrigger.focus === "function" && document.contains(lastTrigger)) {
        lastTrigger.focus({ preventScroll: true });
      }
    }
  }

  function initModals() {
    $$("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-open-modal"), btn);
      });
    });

    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const overlay = btn.closest(".modal-overlay");
        if (overlay) closeModal(overlay.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const lb = $("#v2-lightbox");
        if (lb && lb.classList.contains("open")) {
          e.preventDefault();
          closeLightbox();
          return;
        }
        if (evOpen) {
          e.preventDefault();
          closeEventGallery();
          return;
        }
        const openOverlay = $(".modal-overlay.open");
        if (openOverlay) {
          e.preventDefault();
          closeModal(openOverlay.id);
          return;
        }
        if (drawerOpen) {
          e.preventDefault();
          setDrawerState(false);
        }
      } else if (evOpen) {
        if (e.key === "ArrowLeft") showEventSlide(evIndex - 1);
        else if (e.key === "ArrowRight") showEventSlide(evIndex + 1);
      }
    });
  }

  // =========================================================
  // CAR PRICE PREDICTOR (CLIENT-SIDE PREVIEW)
  // =========================================================
  function initCarPredictor() {
    const brandChips = $$("#car-brand-pills .choice-chip");
    const fuelChips = $$("#car-fuel-pills .choice-chip");
    const sliderYear = $("#slider-year");
    const sliderKm = $("#slider-km");
    const yearDisplay = $("#val-year-display");
    const kmDisplay = $("#val-km-display");
    const priceOutput = $("#car-estimated-price");
    if (!priceOutput) return;

    let brandMult = 1.3;
    let fuelMult = 1.0;

    const recalc = () => {
      const year = sliderYear ? parseInt(sliderYear.value, 10) : 2021;
      const km = sliderKm ? parseInt(sliderKm.value, 10) : 42000;
      const age = 2026 - year;
      const ageFactor = Math.pow(0.91, age);
      const kmFactor = Math.max(0.65, 1 - km / 250000);
      const est = Math.max(1.85, 14.5 * ageFactor * kmFactor * brandMult * fuelMult);
      priceOutput.textContent = est.toFixed(2);
    };

    brandChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        brandChips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        brandMult = parseFloat(chip.getAttribute("data-mult") || "1.0");
        recalc();
      });
    });

    fuelChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        fuelChips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        fuelMult = parseFloat(chip.getAttribute("data-mult") || "1.0");
        recalc();
      });
    });

    if (sliderYear) {
      sliderYear.addEventListener("input", () => {
        if (yearDisplay) yearDisplay.textContent = sliderYear.value;
        recalc();
      });
    }

    if (sliderKm) {
      sliderKm.addEventListener("input", () => {
        if (kmDisplay) kmDisplay.textContent = parseInt(sliderKm.value, 10).toLocaleString("en-IN");
        recalc();
      });
    }

    recalc();
  }

  // =========================================================
  // JARVIS SPOTLIGHT / DYNAMIC ISLAND SIMULATOR
  // =========================================================
  function initJarvisSimulator() {
    const stage = $("#jarvis-preview-stage");
    const islandStatus = $("#j-island-status");
    const queryEl = $("#j-query-text");
    const routeBadge = $("#j-route-badge");
    const routeOut = $("#j-route-output");
    if (!stage) return;

    $$("[data-jarvis-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-jarvis-mode");
        $$("[data-jarvis-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        stage.setAttribute("data-mode", mode);
        if (islandStatus) {
          islandStatus.textContent =
            mode === "island"
              ? "DYNAMIC ISLAND ACTIVE · MEDIA & DAEMON SYNC"
              : "JARVIS-CORE READY · DAEMON 127.0.0.1";
        }
      });
    });

    $$("[data-j-query]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("[data-j-query]").forEach((b) => b.classList.toggle("active", b === btn));
        if (queryEl) queryEl.textContent = btn.getAttribute("data-j-query") || "";
        if (routeBadge) routeBadge.textContent = btn.getAttribute("data-j-route") || "";
        if (routeOut) routeOut.textContent = btn.getAttribute("data-j-out") || "";
      });
    });
  }

  // =========================================================
  // CERTIFICATES VAULT (MATCHED TO V2 EDITORIAL DESIGN)
  // =========================================================
  let currentCertCat = "all";

  function renderCertsVault(cat = "all") {
    const grid = $("#certs-vault-grid");
    if (!grid) return;

    currentCertCat = cat;
    $$("#certs-filter-tabs .choice-chip").forEach((t) => {
      const active = t.getAttribute("data-cert-cat") === cat;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });

    const list = cat === "all" ? DRIVE_CERTIFICATES : DRIVE_CERTIFICATES.filter((c) => c.cat === cat);

    grid.innerHTML = list
      .map(
        (c) => `
      <article class="cert-vault-card">
        <div class="cert-diploma-preview" aria-hidden="true">
          <div class="cdp-top">
            <span class="mono cdp-kicker">${c.issuer}</span>
            <span class="cdp-seal">✦</span>
          </div>
          <div class="cdp-recipient">Vansh Khanna</div>
          <div class="cdp-bottom mono">
            <span>VERIFIED CREDENTIAL</span>
            <span>DRIVE ARCHIVE</span>
          </div>
        </div>
        <div class="cert-vault-body">
          <span class="mono cert-vault-issuer">${c.issuer}</span>
          <h4 class="cert-vault-title">${c.title}</h4>
          <div class="cert-vault-foot">
            <a href="https://drive.google.com/file/d/${c.id}/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="link-btn mono">View Certificate on Drive ↗</a>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function initCertsVault() {
    $$("#certs-filter-tabs .choice-chip").forEach((tab) => {
      tab.addEventListener("click", () => {
        renderCertsVault(tab.getAttribute("data-cert-cat") || "all");
      });
    });
  }

  // =========================================================
  // VASHAYA GALLERY & LIGHTBOX
  // =========================================================
  let currentCategory = "nature";
  let currentPhotos = [];
  let lbIndex = 0;
  let lbTrigger = null;
  let galleryRenderedOnce = false;

  function renderVashayaGrid(cat = currentCategory) {
    const grid = $("#vashaya-grid");
    if (!grid) return;

    if (galleryRenderedOnce && cat === currentCategory && grid.children.length) return;
    currentCategory = cat;
    galleryRenderedOnce = true;

    $$("#vashaya-tabs .choice-chip").forEach((t) => {
      const active = t.getAttribute("data-cat") === cat;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });

    currentPhotos =
      cat === "all"
        ? [
            ...CLOUDINARY_PHOTOS.nature,
            ...CLOUDINARY_PHOTOS.night,
            ...CLOUDINARY_PHOTOS.landscape,
            ...CLOUDINARY_PHOTOS.eclectic
          ]
        : CLOUDINARY_PHOTOS[cat] || CLOUDINARY_PHOTOS.nature;

    grid.innerHTML = currentPhotos
      .map(
        (p, idx) => `
      <button type="button" class="v-photo-btn" data-lb-idx="${idx}">
        <img src="${cloudinaryThumb(p.url, 600)}" alt="${p.title} (${p.tag})" width="600" height="450" loading="lazy" decoding="async" />
        <span class="v-photo-cap mono">${p.title} · ${p.tag}</span>
      </button>
    `
      )
      .join("");

    $$(".v-photo-btn", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-lb-idx"), 10);
        openLightbox(idx, btn);
      });
    });
  }

  function openLightbox(idx, trigger) {
    const lb = $("#v2-lightbox");
    if (!lb || !currentPhotos.length) return;

    lbIndex = idx;
    lbTrigger = trigger || document.activeElement;
    updateLightbox();

    lb.inert = false;
    lb.removeAttribute("inert");
    lb.setAttribute("aria-hidden", "false");
    lb.classList.add("open");

    const closeBtn = $("#lb-close");
    if (closeBtn) requestAnimationFrame(() => closeBtn.focus({ preventScroll: true }));
  }

  function updateLightbox() {
    const img = $("#lb-img");
    const cap = $("#lb-caption");
    const item = currentPhotos[lbIndex];
    if (!item || !img) return;
    img.src = item.url.includes("cloudinary.com") ? cloudinaryThumb(item.url, 1500) : item.url;
    img.alt = `${item.title} (${item.tag})`;
    if (cap) cap.textContent = `${item.title} — ${item.tag} (${lbIndex + 1} / ${currentPhotos.length})`;
  }

  function closeLightbox() {
    const lb = $("#v2-lightbox");
    if (!lb || !lb.classList.contains("open")) return;
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    lb.inert = true;

    if (lbTrigger && typeof lbTrigger.focus === "function" && document.contains(lbTrigger)) {
      lbTrigger.focus({ preventScroll: true });
    }
  }

  function initVashayaGallery() {
    $$("#vashaya-tabs .choice-chip").forEach((tab) => {
      tab.addEventListener("click", () => {
        galleryRenderedOnce = false;
        renderVashayaGrid(tab.getAttribute("data-cat") || "nature");
      });
    });

    const lb = $("#v2-lightbox");
    const scrim = $("#lb-scrim");
    const closeBtn = $("#lb-close");
    const prevBtn = $("#lb-prev");
    const nextBtn = $("#lb-next");

    if (scrim) scrim.addEventListener("click", closeLightbox);
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (!currentPhotos.length) return;
        lbIndex = (lbIndex - 1 + currentPhotos.length) % currentPhotos.length;
        updateLightbox();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (!currentPhotos.length) return;
        lbIndex = (lbIndex + 1) % currentPhotos.length;
        updateLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!lb || !lb.classList.contains("open") || !currentPhotos.length) return;
      if (e.key === "ArrowLeft") {
        lbIndex = (lbIndex - 1 + currentPhotos.length) % currentPhotos.length;
        updateLightbox();
      } else if (e.key === "ArrowRight") {
        lbIndex = (lbIndex + 1) % currentPhotos.length;
        updateLightbox();
      }
    });
  }

  // =========================================================
  // COPY TO CLIPBOARD + TOAST
  // =========================================================
  let toastTimer = null;

  function showToast(msg) {
    const el = $("#v2-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("visible"), 2400);
  }

  function initCopyButtons() {
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-copy");
        if (!val) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(val)
            .then(() => showToast(`Copied: ${val}`))
            .catch(() => showToast(val));
        } else {
          showToast(val);
        }
      });
    });
  }
})();
