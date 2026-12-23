// ==========================================================================
// ประเพณีแห่นางแมว — Interactive Scripts
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndScrollSpy();
  initMobileMenu();
  initGalleryAndLightbox();
  initFaqAccordion();
  initScrollReveal();
  initRainEffect();
  initSoengRhythm();
});

// 1. Sticky header & active nav link highlight
function initHeaderAndScrollSpy() {
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-list a');
  const sections = document.querySelectorAll('section[id]');

  const onScroll = () => {
    if (window.scrollY > 36) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    const scrollPos = window.scrollY + 140;
    let currentId = 'home';

    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// 2. Responsive Mobile Drawer
function initMobileMenu() {
  const openBtn = document.getElementById('menu-btn');
  const closeBtn = document.getElementById('mobile-nav-close');
  const drawer = document.getElementById('mobile-nav');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const links = drawer.querySelectorAll('a');

  const open = () => {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  links.forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) close();
  });
}

// 3. Filterable Photo Gallery + Lightbox Modal
function initGalleryAndLightbox() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = Array.from(document.querySelectorAll('.gallery-card'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbDesc = document.getElementById('lightbox-desc');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  let activeIndex = 0;

  const getVisibleCards = () => cards.filter((c) => !c.classList.contains('hidden'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;

      cards.forEach((card) => {
        if (cat === 'all' || card.dataset.category === cat) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  const showImage = (index) => {
    const visible = getVisibleCards();
    if (!visible.length) return;
    activeIndex = (index + visible.length) % visible.length;
    const card = visible[activeIndex];
    const img = card.querySelector('img');
    const title = card.dataset.title || '';
    const desc = card.dataset.desc || '';

    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbTitle.textContent = title;
    lbDesc.textContent = desc;
    lbCounter.textContent = `${activeIndex + 1} / ${visible.length}`;
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const visible = getVisibleCards();
      const idx = visible.indexOf(card);
      showImage(idx >= 0 ? idx : 0);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLb = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  lbClose.addEventListener('click', closeLb);
  lbPrev.addEventListener('click', () => showImage(activeIndex - 1));
  lbNext.addEventListener('click', () => showImage(activeIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLb();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') showImage(activeIndex - 1);
    if (e.key === 'ArrowRight') showImage(activeIndex + 1);
  });
}

// 4. FAQ Accordion
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// 5. Scroll Reveal Animations
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

// 6. Interactive Subtle Rain Atmosphere Overlay
function initRainEffect() {
  const toggleBtn = document.getElementById('rain-toggle');
  const canvas = document.getElementById('rain-canvas');
  const ctx = canvas.getContext('2d');
  let running = false;
  let rafId = null;
  let drops = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  const createDrops = () => {
    const count = Math.min(140, Math.floor(window.innerWidth / 10));
    drops = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: 14 + Math.random() * 20,
      speed: 9 + Math.random() * 10,
      opacity: 0.18 + Math.random() * 0.28,
    }));
  };

  const draw = () => {
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 1.25;
    ctx.lineCap = 'round';

    for (const d of drops) {
      ctx.strokeStyle = `rgba(215, 232, 248, ${d.opacity})`;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 3, d.y + d.len);
      ctx.stroke();

      d.x -= 1.6;
      d.y += d.speed;
      if (d.y > canvas.height + d.len) {
        d.y = -d.len;
        d.x = Math.random() * (canvas.width + 120);
      }
    }

    rafId = requestAnimationFrame(draw);
  };

  toggleBtn.addEventListener('click', () => {
    running = !running;
    toggleBtn.setAttribute('aria-pressed', String(running));
    canvas.classList.toggle('active', running);

    if (running) {
      resize();
      createDrops();
      draw();
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  });

  window.addEventListener('resize', () => {
    if (running) {
      resize();
      createDrops();
    }
  });
}

// 7. Interactive Soeng Rhythm Visualizer (จังหวะกลองเซิ้งนางแมว)
function initSoengRhythm() {
  const btn = document.getElementById('rhythm-btn');
  const btnLabel = btn.querySelector('span');
  const dots = document.querySelectorAll('.beat-dot');
  let playing = false;
  let timer = null;
  let step = 0;
  let audioCtx = null;

  const playPercussion = (beatIndex) => {
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtx = new AudioContextClass();
      }
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      // Alternate warm low drum (ตุ้ม) and soft crisp cymbal/tap (แช่ะ/ตึง)
      if (beatIndex === 0 || beatIndex === 2) {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(beatIndex === 0 ? 135 : 115, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
        gain.gain.setValueAtTime(0.24, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(beatIndex === 1 ? 520 : 680, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.08);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      }

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } catch {
      // Visual-only fallback if Web Audio is unavailable
    }
  };

  const tick = () => {
    dots.forEach((d, i) => d.classList.toggle('active', i === step));
    playPercussion(step);
    step = (step + 1) % dots.length;
  };

  btn.addEventListener('click', () => {
    playing = !playing;
    if (playing) {
      step = 0;
      tick();
      timer = setInterval(tick, 430);
      btnLabel.textContent = 'หยุดจังหวะ';
    } else {
      clearInterval(timer);
      dots.forEach((d) => d.classList.remove('active'));
      btnLabel.textContent = 'เปิดจังหวะกลองเซิ้ง';
    }
  });
}
