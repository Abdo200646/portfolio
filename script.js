/* =====================================================================
   Abdalrhman Media Kit & Portfolio — Interactive Logic
   ---------------------------------------------------------------------
   All 10 vertical (9:16) portfolio videos use responsive Google Drive
   /preview iframe embeds with lazy loading and direct /view fallbacks.
   ===================================================================== */

const WHATSAPP_NUMBER = '201010654178';

/**
 * 1) Portfolio Data — 10 Playable Vertical (9:16) Google Drive Videos
 *    Titles, categories, angles, and view counts are strictly grounded
 *    in the attached Media Kit PDF and provided Drive links.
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
   Helpers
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

/* =========================================================
   Navbar Scroll State & Mobile Drawer
   ========================================================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const mobileLinks = menu ? menu.querySelectorAll('a') : [];
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    if (navbar) {
      navbar.classList.toggle('is-scrolled', window.scrollY > 12);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && menu) {
    const closeMenu = () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
    };

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.hidden = expanded;
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // Active nav link highlight on scroll
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }
}

/* =========================================================
   Scroll Reveal & Subtle Stat Counter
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

  // Ensure elements skipped during fast scrolls or anchor jumps always reveal
  let ticking = false;
  const onScrollCheck = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      revealPassedElements();
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScrollCheck, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(revealPassedElements, 120));
  revealPassedElements();
}

function initMetricCounters() {
  const counters = document.querySelectorAll('[data-count-to]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window) || !counters.length) return;

  const animate = (el) => {
    const target = Number(el.dataset.countTo);
    if (!Number.isFinite(target)) return;
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('en-US');
      }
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
   Portfolio Rendering & Filtering (9:16 Embedded Drive Players)
   ========================================================= */
function renderPortfolioCard(item) {
  const statsHtml = item.stats
    .map(
      (stat) =>
        `<span class="stat-chip"><span class="stat-chip__dot" aria-hidden="true"></span><span>${escapeHtml(stat)}</span></span>`
    )
    .join('');

  return `
    <article class="work-card" data-filter="${escapeHtml(item.filter)}">
      <div class="video-embed-wrap">
        <div class="video-embed">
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
          <span class="work-card__ratio" dir="ltr">9:16</span>
        </div>
      </div>
    </article>
  `;
}

function initPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const filterBtns = document.querySelectorAll('.filter-pill');
  if (!grid) return;

  // Keep category count badges automatically synced with PORTFOLIO_ITEMS
  document.querySelectorAll('[data-count-for]').forEach((badge) => {
    const key = badge.dataset.countFor;
    const count =
      key === 'all'
        ? PORTFOLIO_ITEMS.length
        : PORTFOLIO_ITEMS.filter((item) => item.filter === key).length;
    badge.textContent = String(count);
  });

  const renderList = (filter) => {
    const filtered =
      filter === 'all'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.filter === filter);

    grid.dataset.activeFilter = filter;
    grid.innerHTML = filtered.map(renderPortfolioCard).join('');
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderList(filter);
    });
  });

  renderList('all');
}

/* =========================================================
   Interactive Rate Card Market Toggle (EGP / USD)
   ========================================================= */
function initPricingToggle() {
  const toggleWrap = document.querySelector('.currency-toggle');
  const buttons = document.querySelectorAll('.currency-toggle__btn');
  const priceNodes = document.querySelectorAll('[data-egp][data-usd]');
  const packageCtas = document.querySelectorAll('[data-package-name]');
  if (!toggleWrap || !buttons.length) return;

  const setMarket = (market, immediate = false) => {
    toggleWrap.dataset.active = market;
    const marketLabel = market === 'usd' ? 'الخليج / عالمي ($)' : 'السوق المصري (ج.م)';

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
   Copy Email Convenience Button
   ========================================================= */
function initCopyEmail() {
  const btn = document.getElementById('copy-email');
  if (!btn) return;
  const textSpan = btn.querySelector('.copy-btn__text');

  btn.addEventListener('click', async () => {
    const email = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
    }

    btn.classList.add('is-copied');
    if (textSpan) textSpan.textContent = 'تم النسخ';
    setTimeout(() => {
      btn.classList.remove('is-copied');
      if (textSpan) textSpan.textContent = 'نسخ';
    }, 2000);
  });
}

/* =========================================================
   Bootstrap
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initRevealAnimations();
  initMetricCounters();
  initPortfolio();
  initPricingToggle();
  initCopyEmail();
});
