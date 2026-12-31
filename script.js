/* =====================================================================
   Abdalrhman Media Kit & Portfolio — Interactive Logic
   ---------------------------------------------------------------------
   All 10 playable vertical (9:16) Google Drive videos + 10 polished
   micro-interactions:
     1) Toggle squash          — Rate Card EGP / USD switch thumb
     2) Hold to confirm        — Copy email press-and-hold fill button
     3) Magnetic button        — Cursor-tracking primary CTAs
     4) Tab pill glide         — Navbar & portfolio filter gliding pills
     5) Skeleton handoff       — Shimmering iframe & filter transition
     6) Button to progress     — PDF Media Kit download progress & check
     7) Origin-aware menu      — Quick share popover & mobile drawer
     8) Search expand          — Expanding portfolio live search pill
     9) Velocity tilt          — Scroll-velocity subtle 3D card tilt
    10) Liquid heart           — Wave-fill favorite heart w/ droplets
   ===================================================================== */

const WHATSAPP_NUMBER = '201010654178';
const LIKES_STORAGE_KEY = 'abdalrhman_liked_works_v1';

/**
 * 1) Portfolio Data — 10 Playable Vertical (9:16) Google Drive Videos
 */
const PORTFOLIO_ITEMS = [
  {
    id: 'blaban-oh-la-chocola-v1',
    filter: 'ai',
    badge: 'إعلان AI مقترح',
    groupLabel: 'إعلانات AI',
    title: 'بلبن — Oh La Chocola (النسخة الأولى)',
    titleHtml: 'بلبن — <bdi dir="ltr">Oh La Chocola</bdi>',
    hook: 'النسخة الأولى — AI Commercial Spec Ad',
    angle:
      'إعلان تجاري قصير (30 ثانية) بإخراج بصري فاخر وتعليق صوتي وموسيقى متفاعلة — النسخة الإخراجية الأولى الجاهزة للحملات الإعلانية.',
    stats: ['30 ثانية', 'النسخة الأولى'],
    embedUrl: 'https://drive.google.com/file/d/1x4u1M0MwFM8cdmOhR8I7gVvDiI9WLAat/preview',
    viewUrl: 'https://drive.google.com/file/d/1x4u1M0MwFM8cdmOhR8I7gVvDiI9WLAat/view',
  },
  {
    id: 'blaban-oh-la-chocola-v2',
    filter: 'ai',
    badge: 'إعلان AI مقترح',
    groupLabel: 'إعلانات AI',
    title: 'بلبن — Oh La Chocola (النسخة الثانية)',
    titleHtml: 'بلبن — <bdi dir="ltr">Oh La Chocola</bdi>',
    hook: 'النسخة الثانية — AI Commercial Spec Ad',
    angle:
      'إعلان تجاري قصير (30 ثانية) بإخراج بصري فاخر وتعليق صوتي وموسيقى متفاعلة — النسخة الإخراجية الثانية الجاهزة للحملات الإعلانية.',
    stats: ['30 ثانية', 'النسخة الثانية'],
    embedUrl: 'https://drive.google.com/file/d/13hALGywsvbihhT5fRjKsPxR9X-2TMyc3/preview',
    viewUrl: 'https://drive.google.com/file/d/13hALGywsvbihhT5fRjKsPxR9X-2TMyc3/view',
  },
  {
    id: 'powerbank-ai-ugc',
    filter: 'ai',
    badge: 'إعلان AI UGC',
    groupLabel: 'إعلانات AI',
    title: 'باور بانك الشحن السريع',
    titleHtml: 'باور بانك الشحن السريع',
    hook: '«رعب الـ 1% بطارية!» — AI UGC Ad',
    angle:
      'إعلان عملي سريع الإيقاع يستهدف ألم نفاد البطارية اليومي بأسلوب جاذب — حقق 1,513 مشاهدة على إنستجرام و1.1 ألف على يوتيوب.',
    stats: ['إنستجرام: 1,513', 'يوتيوب: 1.1 ألف'],
    embedUrl: 'https://drive.google.com/file/d/1I3oWIvAHUiSsqUm5yIMOljBqh6frZsrz/preview',
    viewUrl: 'https://drive.google.com/file/d/1I3oWIvAHUiSsqUm5yIMOljBqh6frZsrz/view',
  },
  {
    id: 'hollyland-lark-a1',
    filter: 'tech',
    badge: 'معدات صوت',
    groupLabel: 'مراجعات تقنية',
    title: 'Hollyland Lark A1',
    titleHtml: '<bdi dir="ltr">Hollyland Lark A1</bdi>',
    hook: 'اختبار عزل الصوت وسط الضوضاء',
    angle:
      'تجربة حقيقية لجودة الصوت والعزل وسط الضوضاء وتوضيح متى يستحق الشراء لصناع المحتوى — 1,405 مشاهدة على تيك توك، 577 يوتيوب، 565 إنستجرام.',
    stats: ['تيك توك: 1,405', 'يوتيوب: 577', 'إنستجرام: 565'],
    embedUrl: 'https://drive.google.com/file/d/1_Jc3ILKjevej3l4O_M2c8vocj_s1tPTM/preview',
    viewUrl: 'https://drive.google.com/file/d/1_Jc3ILKjevej3l4O_M2c8vocj_s1tPTM/view',
  },
  {
    id: 'logitech-g502-hero',
    filter: 'tech',
    badge: 'إكسسوارات مكتب',
    groupLabel: 'مراجعات تقنية',
    title: 'Logitech G502 HERO',
    titleHtml: '<bdi dir="ltr">Logitech G502 HERO</bdi>',
    hook: 'مراجعة الماوس — بعد 4 ماوسات باظوا!',
    angle:
      'مراجعة عملية لأداء الماوس في الاستخدام اليومي وصناعة المحتوى («بعد 4 ماوسات باظوا!») — حققت 1,343 مشاهدة على تيك توك.',
    stats: ['تيك توك: 1,343'],
    embedUrl: 'https://drive.google.com/file/d/1bD6enOuGfnHCaOv16GdA-020sfPbc1X7/preview',
    viewUrl: 'https://drive.google.com/file/d/1bD6enOuGfnHCaOv16GdA-020sfPbc1X7/view',
  },
  {
    id: 'airpods-pro-mute',
    filter: 'tech',
    badge: 'تجربة صوتية',
    groupLabel: 'مراجعات تقنية',
    title: 'AirPods Pro',
    titleHtml: '<bdi dir="ltr">AirPods Pro</bdi>',
    hook: '«إزاي تعمل Mute للشارع؟» — تجربة المواصلات',
    angle:
      'اختبار واقعي لعزل الضوضاء وسط زحمة المواصلات بأسلوب خفيف — 868 مشاهدة على تيك توك، 749 يوتيوب، 729 فيسبوك.',
    stats: ['تيك توك: 868', 'يوتيوب: 749', 'فيسبوك: 729'],
    embedUrl: 'https://drive.google.com/file/d/1wplqdfkgepxQ7i0U5ohP2rEnrvb3k74g/preview',
    viewUrl: 'https://drive.google.com/file/d/1wplqdfkgepxQ7i0U5ohP2rEnrvb3k74g/view',
  },
  {
    id: 'sandisk-dual-usb',
    filter: 'tech',
    badge: 'حلول تخزين',
    groupLabel: 'مراجعات تقنية',
    title: 'SanDisk Dual USB',
    titleHtml: '<bdi dir="ltr">SanDisk Dual USB</bdi>',
    hook: 'فلاشة 128 جيجا ومشكلة المحول',
    angle:
      'استعراض عملي لحل مشكلة المحولات وسرعة نقل ملفات التصوير اليومية — 848 مشاهدة على تيك توك و582 على يوتيوب.',
    stats: ['تيك توك: 848', 'يوتيوب: 582'],
    embedUrl: 'https://drive.google.com/file/d/1XIj_b25NOsEcsbNFVojL2LDa-35Ayjpq/preview',
    viewUrl: 'https://drive.google.com/file/d/1XIj_b25NOsEcsbNFVojL2LDa-35Ayjpq/view',
  },
  {
    id: 'creator-finally-started',
    filter: 'creators',
    badge: 'توعية ومونتاج',
    groupLabel: 'محتوى صناع المحتوى',
    title: 'وأخيرًا بدأت!',
    titleHtml: '«وأخيرًا بدأت!»',
    hook: 'صناعة المحتوى بدون انتظار المعدات المثالية',
    angle:
      'ضمن سلسلة محتوى تقني وAI لصناع المحتوى — حقق 2,898 مشاهدة على تيك توك (أعلى فيديو) و1.2 ألف على يوتيوب.',
    stats: ['تيك توك: 2,898', 'يوتيوب: 1.2 ألف'],
    embedUrl: 'https://drive.google.com/file/d/1JyHHLymXqzIqeFdoQwu3tQEi1ODHdeXi/preview',
    viewUrl: 'https://drive.google.com/file/d/1JyHHLymXqzIqeFdoQwu3tQEi1ODHdeXi/view',
  },
  {
    id: 'creator-ai-truth',
    filter: 'creators',
    badge: 'توعية ومونتاج',
    groupLabel: 'محتوى صناع المحتوى',
    title: 'حقيقة الذكاء الاصطناعي',
    titleHtml: '«حقيقة الذكاء الاصطناعي»',
    hook: 'مش كل اللي بتشوفه حقيقي',
    angle:
      'ضمن سلسلة محتوى تقني وAI لصناع المحتوى — حقق 1.2 ألف مشاهدة على يوتيوب و862 على فيسبوك.',
    stats: ['يوتيوب: 1.2 ألف', 'فيسبوك: 862'],
    embedUrl: 'https://drive.google.com/file/d/10TvFrcf2DtUaoxjljBsqyR-Vvgp0Haih/preview',
    viewUrl: 'https://drive.google.com/file/d/10TvFrcf2DtUaoxjljBsqyR-Vvgp0Haih/view',
  },
  {
    id: 'creator-h265-compression',
    filter: 'creators',
    badge: 'توعية ومونتاج',
    groupLabel: 'محتوى صناع المحتوى',
    title: '19 دقيقة = 8 جيجا (H.265)',
    titleHtml: '«19 دقيقة = 8 جيجا <bdi dir="ltr">(H.265)</bdi>»',
    hook: 'حل تهنيج اللابتوب في المونتاج',
    angle:
      'ضمن سلسلة محتوى تقني وAI لصناع المحتوى — حقق 706 مشاهدات على يوتيوب.',
    stats: ['يوتيوب: 706'],
    embedUrl: 'https://drive.google.com/file/d/1xI5SRXk-LvZkJa7NvaWfjj9Tfq9VGA-_/preview',
    viewUrl: 'https://drive.google.com/file/d/1xI5SRXk-LvZkJa7NvaWfjj9Tfq9VGA-_/view',
  },
];

/* =========================================================
   Helpers & Toast Feedback
   ========================================================= */
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

async function copyTextToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    temp.remove();
  }
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  requestAnimationFrame(() => toast.classList.add('is-visible'));
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => {
      if (!toast.classList.contains('is-visible')) toast.hidden = true;
    }, 260);
  }, 2200);
}

/**
 * 4) Shared Tab Pill Glider helper (RTL-safe via getBoundingClientRect)
 */
function moveGlider(container, glider, targetEl) {
  if (!container || !glider || !targetEl) return;
  const parentRect = container.getBoundingClientRect();
  const rect = targetEl.getBoundingClientRect();
  if (rect.width === 0 || parentRect.width === 0) return;

  const x = rect.left - parentRect.left;
  const y = rect.top - parentRect.top;
  glider.style.width = `${rect.width}px`;
  glider.style.height = `${rect.height}px`;
  glider.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  glider.classList.add('is-ready');
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* =========================================================
   Navbar Scroll State, Nav Pill Glide & Origin-Aware Menus
   ========================================================= */
function initNavbarAndOriginMenus() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const mobileLinks = menu ? menu.querySelectorAll('a') : [];
  const quickBtn = document.getElementById('quick-menu-btn');
  const quickMenu = document.getElementById('quick-menu');
  const copySiteBtn = document.getElementById('copy-site-link');
  const navWrap = document.querySelector('.nav-links');
  const navGlider = document.getElementById('nav-glider');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    if (navbar) navbar.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Origin helper: sets CSS transform-origin to exact trigger center relative to menu
  const setOriginFromTrigger = (triggerEl, menuEl) => {
    if (!triggerEl || !menuEl) return;
    const tr = triggerEl.getBoundingClientRect();
    const mr = menuEl.getBoundingClientRect();
    const ox = Math.max(0, Math.min(mr.width, tr.left + tr.width / 2 - mr.left));
    const oy = Math.max(0, Math.min(mr.height, tr.bottom - mr.top));
    menuEl.style.setProperty('--origin-x', `${ox}px`);
    menuEl.style.setProperty('--origin-y', `${oy === mr.height ? 0 : oy}px`);
  };

  // Mobile Origin-Aware Drawer
  const openMobileMenu = () => {
    if (!toggle || !menu) return;
    menu.hidden = false;
    setOriginFromTrigger(toggle, menu);
    toggle.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => menu.classList.add('is-open'));
  };

  const closeMobileMenu = () => {
    if (!toggle || !menu || menu.hidden) return;
    setOriginFromTrigger(toggle, menu);
    toggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
    setTimeout(() => {
      if (toggle.getAttribute('aria-expanded') === 'false') menu.hidden = true;
    }, 260);
  };

  // Desktop / Mobile Origin-Aware Quick Share Popover
  const openQuickMenu = () => {
    if (!quickBtn || !quickMenu) return;
    closeMobileMenu();
    quickMenu.hidden = false;
    setOriginFromTrigger(quickBtn, quickMenu);
    quickBtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => quickMenu.classList.add('is-open'));
  };

  const closeQuickMenu = () => {
    if (!quickBtn || !quickMenu || quickMenu.hidden) return;
    setOriginFromTrigger(quickBtn, quickMenu);
    quickBtn.setAttribute('aria-expanded', 'false');
    quickMenu.classList.remove('is-open');
    setTimeout(() => {
      if (quickBtn.getAttribute('aria-expanded') === 'false') quickMenu.hidden = true;
    }, 220);
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMobileMenu();
      else {
        closeQuickMenu();
        openMobileMenu();
      }
    });
    mobileLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));
  }

  if (quickBtn && quickMenu) {
    quickBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const expanded = quickBtn.getAttribute('aria-expanded') === 'true';
      if (expanded) closeQuickMenu();
      else openQuickMenu();
    });

    quickMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeQuickMenu);
    });

    document.addEventListener('click', (e) => {
      if (!quickMenu.hidden && !quickMenu.contains(e.target) && !quickBtn.contains(e.target)) {
        closeQuickMenu();
      }
    });
  }

  if (copySiteBtn) {
    copySiteBtn.addEventListener('click', async () => {
      await copyTextToClipboard(window.location.href);
      closeQuickMenu();
      showToast('تم نسخ رابط الموقع');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (quickMenu && !quickMenu.hidden) {
        closeQuickMenu();
        quickBtn?.focus();
      } else if (menu && !menu.hidden) {
        closeMobileMenu();
        toggle?.focus();
      }
    }
  });

  // 4) Navbar Gliding Active Pill
  const syncNavGlider = (target) => {
    if (!navWrap || !navGlider || !target) return;
    moveGlider(navWrap, navGlider, target);
  };

  let activeNav = navLinks[0];
  navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => syncNavGlider(link));
    link.addEventListener('click', () => {
      activeNav = link;
      navLinks.forEach((l) => l.classList.toggle('is-active', l === link));
      syncNavGlider(link);
    });
  });

  if (navWrap) {
    navWrap.addEventListener('mouseleave', () => {
      if (activeNav && activeNav.classList.contains('is-active')) {
        syncNavGlider(activeNav);
      } else if (navGlider) {
        navGlider.classList.remove('is-ready');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          const match = navLinks.find((link) => link.getAttribute('href') === `#${id}`);
          navLinks.forEach((link) => link.classList.toggle('is-active', link === match));
          if (match) {
            activeNav = match;
            syncNavGlider(match);
          } else if (navGlider) {
            navGlider.classList.remove('is-ready');
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  window.addEventListener('resize', () => {
    const current = navLinks.find((l) => l.classList.contains('is-active'));
    if (current) syncNavGlider(current);
  });
}

/* =========================================================
   Scroll Reveal & Subtle Stat Counters
   ========================================================= */
function initRevealAnimations() {
  const elements = Array.from(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealPassedElements = () => {
    const triggerY = window.innerHeight + 60;
    elements.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      if (el.getBoundingClientRect().top <= triggerY) {
        el.classList.add('is-visible');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px 40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        revealPassedElements();
        ticking = false;
      });
    },
    { passive: true }
  );
  window.addEventListener('hashchange', () => setTimeout(revealPassedElements, 120));
  revealPassedElements();
}

function initMetricCounters() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (prefersReducedMotion() || !('IntersectionObserver' in window) || !counters.length) return;

  const animate = (el) => {
    const target = Number(el.dataset.countTo);
    if (!Number.isFinite(target)) return;
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('en-US');
    };
    requestAnimationFrame(step);
  };

  const obs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => obs.observe(el));
}

/* =========================================================
   3) Magnetic Buttons (Fine Pointer Only)
   ========================================================= */
function initMagneticButtons() {
  if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return;
  }

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    const strength = 0.24;
    const maxOffset = 8;

    btn.addEventListener('pointerenter', () => {
      btn.classList.add('is-magnetized');
    });

    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const x = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
      const y = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));
      btn.style.setProperty('--mag-x', `${x.toFixed(2)}px`);
      btn.style.setProperty('--mag-y', `${y.toFixed(2)}px`);
    });

    btn.addEventListener('pointerleave', () => {
      btn.classList.remove('is-magnetized');
      btn.style.setProperty('--mag-x', '0px');
      btn.style.setProperty('--mag-y', '0px');
    });
  });
}

/* =========================================================
   9) Velocity Tilt (Subtle Scroll-Speed 3D Tilt on Cards)
   ========================================================= */
let currentTiltAngle = 0;
function initVelocityTilt() {
  if (prefersReducedMotion()) return;

  let lastScrollY = window.scrollY;
  let lastTime = performance.now();
  let targetTilt = 0;
  let rafId = null;

  const applyTilt = (angle) => {
    const cards = document.querySelectorAll('.metric-card, .work-card, .service-card, .price-card');
    const val = `${angle.toFixed(3)}deg`;
    cards.forEach((card) => {
      card.style.setProperty('--tilt-x', val);
    });
  };

  const tick = () => {
    currentTiltAngle += (targetTilt - currentTiltAngle) * 0.14;
    targetTilt *= 0.86;
    if (Math.abs(currentTiltAngle) < 0.02 && Math.abs(targetTilt) < 0.02) {
      currentTiltAngle = 0;
      targetTilt = 0;
      applyTilt(0);
      rafId = null;
      return;
    }
    applyTilt(currentTiltAngle);
    rafId = requestAnimationFrame(tick);
  };

  window.addEventListener(
    'scroll',
    () => {
      const now = performance.now();
      const dt = Math.max(8, now - lastTime);
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      lastTime = now;

      const velocity = dy / dt; // px per ms
      targetTilt = Math.max(-3.6, Math.min(3.6, velocity * -2.1));
      if (!rafId) rafId = requestAnimationFrame(tick);
    },
    { passive: true }
  );
}

/* =========================================================
   6) Button to Progress (PDF Media Kit Download)
   ========================================================= */
function initProgressDownload() {
  document.querySelectorAll('[data-progress-download]').forEach((link) => {
    const label = link.querySelector('.btn-progress__label');
    const originalHtml = label ? label.innerHTML : '';
    let busy = false;

    link.addEventListener('click', (e) => {
      if (busy) {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      busy = true;
      link.setAttribute('aria-busy', 'true');
      link.classList.remove('is-done');
      link.classList.add('is-loading');

      const start = performance.now();
      const duration = 950;

      const triggerRealDownload = () => {
        const temp = document.createElement('a');
        temp.href = link.getAttribute('href');
        temp.setAttribute('download', link.getAttribute('download') || 'Abdalrhman-Media-Kit-2026.pdf');
        document.body.appendChild(temp);
        temp.click();
        temp.remove();
      };

      const step = (now) => {
        const ratio = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - ratio, 2.2);
        const pct = Math.round(eased * 100);
        link.style.setProperty('--progress', `${pct}%`);
        if (label) label.textContent = `جاري التحضير... ${pct}%`;

        if (ratio < 1) {
          requestAnimationFrame(step);
        } else {
          link.classList.remove('is-loading');
          link.classList.add('is-done');
          if (label) label.textContent = 'تم التحميل بنجاح';
          triggerRealDownload();

          setTimeout(() => {
            link.classList.remove('is-done');
            link.style.setProperty('--progress', '0%');
            if (label) label.innerHTML = originalHtml;
            link.removeAttribute('aria-busy');
            busy = false;
          }, 1900);
        }
      };

      requestAnimationFrame(step);
    });
  });
}

/* =========================================================
   10) Liquid Heart Local Favorites Store
   ========================================================= */
function loadLikedIds() {
  try {
    const raw = localStorage.getItem(LIKES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveLikedIds(set) {
  try {
    localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage quota errors
  }
}

/* =========================================================
   Portfolio Rendering, Gliding Filters, Search Expand,
   Skeleton Handoff & Liquid Heart
   ========================================================= */
function renderSkeletonCards(count) {
  return Array.from({ length: Math.min(count, 3) })
    .map(
      () => `
      <article class="work-card work-card--skeleton" aria-hidden="true">
        <div class="skel-media skel-shimmer"></div>
        <div class="skel-line skel-line--w60"></div>
        <div class="skel-line skel-line--w85"></div>
        <div class="skel-line skel-line--w100"></div>
      </article>
    `
    )
    .join('');
}

function renderPortfolioCard(item, isLiked) {
  const statsHtml = item.stats
    .map(
      (stat) =>
        `<span class="stat-chip"><span class="stat-chip__dot" aria-hidden="true"></span><span>${escapeHtml(stat)}</span></span>`
    )
    .join('');

  const clipId = `heart-clip-${escapeHtml(item.id)}`;

  return `
    <article class="work-card" data-filter="${escapeHtml(item.filter)}">
      <div class="video-embed-wrap">
        <div class="video-embed" data-embed-box>
          <div class="video-skeleton" aria-hidden="true">
            <div class="skel-top">
              <span class="skel-pill skel-shimmer"></span>
              <span class="skel-dot skel-shimmer"></span>
            </div>
            <span class="skel-play skel-shimmer"></span>
            <div class="skel-bottom">
              <span class="skel-bar skel-shimmer"></span>
              <span class="skel-bar skel-bar--short skel-shimmer"></span>
            </div>
          </div>
          <iframe
            class="video-embed__iframe"
            src="${escapeHtml(item.embedUrl)}"
            title="${escapeHtml(item.title)}"
            loading="lazy"
            allow="autoplay; fullscreen"
            allowfullscreen
            frameborder="0"
            scrolling="no"
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      </div>

      <div class="work-card__body">
        <div class="work-card__meta-row">
          <span class="work-card__tag">${escapeHtml(item.badge)}</span>
          <span class="work-card__group">${escapeHtml(item.groupLabel)}</span>
        </div>
        <h3 class="work-card__title">${item.titleHtml}</h3>
        <p class="work-card__hook">${escapeHtml(item.hook)}</p>
        <p class="work-card__angle">${escapeHtml(item.angle)}</p>
        <div class="work-card__stats">${statsHtml}</div>
        <div class="work-card__footer">
          <a
            href="${escapeHtml(item.viewUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="drive-fallback-link"
          >
            <span>مشاهدة على درايف</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>

          <div class="work-card__footer-actions">
            <button
              type="button"
              class="liquid-heart ${isLiked ? 'is-liked' : ''}"
              data-heart-id="${escapeHtml(item.id)}"
              aria-pressed="${String(isLiked)}"
              aria-label="${isLiked ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}"
              title="${isLiked ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}"
            >
              <svg class="liquid-heart__svg" viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                  <clipPath id="${clipId}">
                    <path d="M12 21s-7.4-4.7-9.5-9.1C.8 8.3 2.9 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.9 1.5-1.8 3.2-2.9 5.2-2.9 3.9 0 6 3.8 4.3 7.4C19.4 16.3 12 21 12 21z" />
                  </clipPath>
                </defs>
                <g clip-path="url(#${clipId})">
                  <rect class="liquid-heart__liquid" x="0" y="3" width="24" height="20" />
                </g>
                <path class="liquid-heart__outline" d="M12 21s-7.4-4.7-9.5-9.1C.8 8.3 2.9 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.9 1.5-1.8 3.2-2.9 5.2-2.9 3.9 0 6 3.8 4.3 7.4C19.4 16.3 12 21 12 21z" />
                <g class="liquid-heart__burst">
                  <circle cx="12" cy="12" r="1.7" style="--dx: 0px; --dy: -14px;" />
                  <circle cx="12" cy="12" r="1.4" style="--dx: 11px; --dy: -9px;" />
                  <circle cx="12" cy="12" r="1.4" style="--dx: -11px; --dy: -9px;" />
                  <circle cx="12" cy="12" r="1.3" style="--dx: 13px; --dy: 4px;" />
                  <circle cx="12" cy="12" r="1.3" style="--dx: -13px; --dy: 4px;" />
                  <circle cx="12" cy="12" r="1.2" style="--dx: 0px; --dy: 13px;" />
                </g>
              </svg>
            </button>
            <span class="work-card__ratio" dir="ltr">9:16</span>
          </div>
        </div>
      </div>
    </article>
  `;
}

function initPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const filterBar = document.getElementById('filter-bar');
  const filterGlider = document.getElementById('filter-glider');
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill'));
  const searchWrap = document.getElementById('portfolio-search-wrap');
  const searchToggle = document.getElementById('portfolio-search-toggle');
  const searchInput = document.getElementById('portfolio-search-input');
  const searchClear = document.getElementById('portfolio-search-clear');
  if (!grid) return;

  const likedIds = loadLikedIds();
  let currentFilter = 'all';
  let currentQuery = '';
  let handoffTimer = null;

  // Keep category count badges synced
  document.querySelectorAll('[data-count-for]').forEach((badge) => {
    const key = badge.dataset.countFor;
    const count =
      key === 'all'
        ? PORTFOLIO_ITEMS.length
        : PORTFOLIO_ITEMS.filter((item) => item.filter === key).length;
    badge.textContent = String(count);
  });

  // 4) Gliding filter pill measurement
  const syncFilterGlider = () => {
    const activeBtn = filterBtns.find((b) => b.classList.contains('is-active'));
    if (filterBar && filterGlider && activeBtn) {
      moveGlider(filterBar, filterGlider, activeBtn);
    }
  };

  if ('ResizeObserver' in window && filterBar) {
    new ResizeObserver(syncFilterGlider).observe(filterBar);
  }
  window.addEventListener('resize', syncFilterGlider);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncFilterGlider);
  }
  requestAnimationFrame(syncFilterGlider);

  // Bind iframe Skeleton Handoff + Liquid Heart buttons after render
  const bindCardInteractions = () => {
    // 5) Skeleton handoff on iframe load (with clean 4.5s settle fallback)
    grid.querySelectorAll('[data-embed-box]').forEach((box) => {
      const iframe = box.querySelector('iframe');
      if (!iframe) return;
      const markLoaded = () => box.classList.add('is-loaded');
      iframe.addEventListener('load', markLoaded, { once: true });
      iframe.addEventListener('error', markLoaded, { once: true });
      setTimeout(markLoaded, 4500);
    });

    // 10) Liquid Heart favorite toggle
    grid.querySelectorAll('[data-heart-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.heartId;
        const willLike = !likedIds.has(id);

        if (willLike) {
          likedIds.add(id);
          btn.classList.add('is-liked');
          btn.classList.remove('is-bursting');
          void btn.offsetWidth; // restart burst keyframes cleanly
          btn.classList.add('is-bursting');
          btn.setAttribute('aria-pressed', 'true');
          btn.setAttribute('aria-label', 'إزالة من المفضلة');
          btn.setAttribute('title', 'إزالة من المفضلة');
          showToast('تم حفظ العمل في المفضلة');
        } else {
          likedIds.delete(id);
          btn.classList.remove('is-liked', 'is-bursting');
          btn.setAttribute('aria-pressed', 'false');
          btn.setAttribute('aria-label', 'حفظ في المفضلة');
          btn.setAttribute('title', 'حفظ في المفضلة');
          showToast('تمت الإزالة من المفضلة');
        }
        saveLikedIds(likedIds);
      });
    });
  };

  const getFilteredItems = () => {
    const q = currentQuery.trim().toLowerCase();
    return PORTFOLIO_ITEMS.filter((item) => {
      const matchFilter = currentFilter === 'all' || item.filter === currentFilter;
      if (!matchFilter) return false;
      if (!q) return true;
      const haystack = `${item.title} ${item.badge} ${item.groupLabel} ${item.hook} ${item.angle}`.toLowerCase();
      return haystack.includes(q);
    });
  };

  const renderCards = (withSkeletonHandoff = false) => {
    clearTimeout(handoffTimer);
    const items = getFilteredItems();
    grid.dataset.activeFilter = currentQuery.trim() ? 'search' : currentFilter;
    grid.dataset.resultCount = String(items.length);

    const commit = () => {
      if (!items.length) {
        grid.innerHTML = `
          <div class="portfolio-empty">
            <h3 class="portfolio-empty__title">لا توجد أعمال مطابقة لبحثك</h3>
            <p class="portfolio-empty__desc">جرّب كلمة أخرى مثل «بلبن» أو «AI» أو «صوت» أو «H.265».</p>
            <button type="button" class="btn btn--outline" id="reset-portfolio-filters">
              إعادة عرض كل الأعمال (10)
            </button>
          </div>
        `;
        const resetBtn = document.getElementById('reset-portfolio-filters');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            currentQuery = '';
            currentFilter = 'all';
            if (searchInput) searchInput.value = '';
            if (searchClear) searchClear.hidden = true;
            filterBtns.forEach((b) => {
              const active = b.dataset.filter === 'all';
              b.classList.toggle('is-active', active);
              b.setAttribute('aria-selected', String(active));
            });
            syncFilterGlider();
            renderCards(true);
          });
        }
        return;
      }

      grid.innerHTML = items
        .map((item) => renderPortfolioCard(item, likedIds.has(item.id)))
        .join('');
      bindCardInteractions();
    };

    if (withSkeletonHandoff && !prefersReducedMotion()) {
      grid.innerHTML = renderSkeletonCards(Math.max(1, items.length));
      handoffTimer = setTimeout(commit, 180);
    } else {
      commit();
    }
  };

  // Filter clicks
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.filter;
      if (next === currentFilter && !currentQuery) return;
      currentFilter = next;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      syncFilterGlider();
      renderCards(true);
    });
  });

  // 8) Expanding Search Pill
  if (searchWrap && searchToggle && searchInput && searchClear) {
    const openSearch = () => {
      searchWrap.classList.add('is-open');
      searchToggle.setAttribute('aria-expanded', 'true');
      searchInput.tabIndex = 0;
      setTimeout(() => searchInput.focus(), 140);
    };

    const closeSearch = () => {
      searchWrap.classList.remove('is-open');
      searchToggle.setAttribute('aria-expanded', 'false');
      searchInput.tabIndex = -1;
    };

    searchToggle.addEventListener('click', () => {
      if (searchWrap.classList.contains('is-open')) {
        if (!searchInput.value.trim()) closeSearch();
        else searchInput.focus();
      } else {
        openSearch();
      }
    });

    searchInput.addEventListener('input', () => {
      currentQuery = searchInput.value;
      searchClear.hidden = !currentQuery.length;
      renderCards(false);
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (searchInput.value) {
          searchInput.value = '';
          currentQuery = '';
          searchClear.hidden = true;
          renderCards(true);
        }
        closeSearch();
        searchToggle.focus();
      }
    });

    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      currentQuery = '';
      searchClear.hidden = true;
      renderCards(true);
      searchInput.focus();
    });
  }

  renderCards(false);
}

/* =========================================================
   1) Interactive Rate Card Toggle w/ Toggle Squash
   ========================================================= */
function initPricingToggle() {
  const toggleWrap = document.querySelector('.currency-toggle');
  const thumb = document.getElementById('currency-thumb');
  const buttons = document.querySelectorAll('.currency-toggle__btn');
  const priceNodes = document.querySelectorAll('[data-egp][data-usd]');
  const packageCtas = document.querySelectorAll('[data-package-name]');
  if (!toggleWrap || !buttons.length) return;

  let activeMarket = 'egp';

  const setMarket = (market, immediate = false) => {
    const changed = market !== activeMarket;
    activeMarket = market;
    toggleWrap.dataset.active = market;
    const marketLabel = market === 'usd' ? 'الخليج / عالمي ($)' : 'السوق المصري (ج.م)';

    // Toggle squash spring animation on thumb
    if (thumb && !immediate && changed && !prefersReducedMotion()) {
      thumb.classList.remove('is-squashing-usd', 'is-squashing-egp');
      void thumb.offsetWidth; // restart keyframes cleanly
      thumb.classList.add(market === 'usd' ? 'is-squashing-usd' : 'is-squashing-egp');
    }

    buttons.forEach((btn) => {
      const active = btn.dataset.market === market;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    priceNodes.forEach((node) => {
      const valueEl = node.querySelector('.price-value');
      const nextText = node.dataset[market];
      if (!valueEl || !nextText) return;

      const applyText = () => {
        valueEl.textContent = nextText;
        valueEl.setAttribute('dir', market === 'usd' && nextText.includes('$') ? 'ltr' : 'rtl');
      };

      if (immediate) {
        applyText();
        return;
      }

      valueEl.classList.add('is-swapping');
      setTimeout(() => {
        applyText();
        valueEl.classList.remove('is-swapping');
      }, 160);
    });

    packageCtas.forEach((link) => {
      const pkg = link.dataset.packageName;
      link.href = buildWhatsAppUrl(
        `مرحبًا عبدالرحمن، مهتم بباقة "${pkg}" (${marketLabel}).`
      );
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => setMarket(btn.dataset.market));
  });

  setMarket('egp', true);
}

/* =========================================================
   2) Hold to Confirm (Copy Email Button — 650ms Press & Hold)
   ========================================================= */
function initHoldToConfirmCopy() {
  const btn = document.getElementById('copy-email');
  if (!btn) return;
  const textSpan = btn.querySelector('.copy-btn__text');
  const duration = Number(btn.dataset.holdDuration) || 650;
  const originalLabel = textSpan ? textSpan.textContent : 'اضغط مطوّلاً للنسخ';

  let holdRaf = null;
  let holdStart = 0;
  let progress = 0;
  let confirmed = false;
  let holding = false;

  const setProgress = (value) => {
    progress = Math.max(0, Math.min(1, value));
    btn.style.setProperty('--hold-progress', progress.toFixed(3));
  };

  const completeHold = async () => {
    holding = false;
    confirmed = true;
    btn.classList.remove('is-holding');
    btn.classList.add('is-copied');
    setProgress(1);
    if (textSpan) textSpan.textContent = 'تم النسخ!';
    await copyTextToClipboard(btn.dataset.copy);
    showToast('تم نسخ البريد الإلكتروني');

    setTimeout(() => {
      btn.classList.remove('is-copied');
      setProgress(0);
      if (textSpan) textSpan.textContent = originalLabel;
      confirmed = false;
    }, 2000);
  };

  const stepHold = (now) => {
    if (!holding) return;
    const elapsed = now - holdStart;
    const pct = elapsed / duration;
    setProgress(pct);
    if (pct >= 1) {
      completeHold();
    } else {
      holdRaf = requestAnimationFrame(stepHold);
    }
  };

  const cancelHold = () => {
    if (!holding || confirmed) return;
    holding = false;
    cancelAnimationFrame(holdRaf);
    btn.classList.remove('is-holding');
    const releaseStart = progress;
    const releaseTime = performance.now();
    const decayDuration = 220;

    const decay = (now) => {
      if (holding || confirmed) return;
      const ratio = Math.min((now - releaseTime) / decayDuration, 1);
      setProgress(releaseStart * (1 - ratio));
      if (ratio < 1) requestAnimationFrame(decay);
    };
    requestAnimationFrame(decay);
  };

  const beginHold = (e) => {
    if (confirmed || holding) return;
    if (e.type === 'pointerdown' && e.button !== 0 && e.pointerType === 'mouse') return;
    holding = true;
    holdStart = performance.now();
    btn.classList.add('is-holding');
    cancelAnimationFrame(holdRaf);
    holdRaf = requestAnimationFrame(stepHold);
  };

  btn.addEventListener('pointerdown', beginHold);
  btn.addEventListener('pointerup', cancelHold);
  btn.addEventListener('pointerleave', cancelHold);
  btn.addEventListener('pointercancel', cancelHold);
  btn.addEventListener('contextmenu', (e) => {
    if (holding) e.preventDefault();
  });

  // Keyboard accessibility (hold Space or Enter)
  btn.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
      e.preventDefault();
      beginHold(e);
    }
  });
  btn.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key === 'Enter') cancelHold();
  });
}

/* =========================================================
   Bootstrap
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  initNavbarAndOriginMenus();
  initRevealAnimations();
  initMetricCounters();
  initMagneticButtons();
  initVelocityTilt();
  initProgressDownload();
  initPortfolio();
  initPricingToggle();
  initHoldToConfirmCopy();
});
