/* ============================================================
   Nadia Belhaj — motion
   Lenis smooth scroll driven by gsap.ticker, ScrollTrigger for
   every scroll-linked effect. All of it is skipped entirely when
   the visitor prefers reduced motion.
   ============================================================ */

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------
   Word splitting — runs regardless of motion preference so the
   markup is consistent; only the animation is conditional.
   ------------------------------------------------------------ */
function splitWords(root) {
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent;
        if (!text.trim()) return;
        const frag = document.createDocumentFragment();
        text.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement('span');
            span.className = 'w';
            span.textContent = part;
            frag.appendChild(span);
          }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        // Chips and pills stay atomic; <em> and <a> get split inside.
        if (child.classList.contains('chip') || child.classList.contains('tag-pill')) {
          child.classList.add('w');
        } else if (child.tagName === 'BR') {
          /* leave line breaks alone */
        } else {
          walk(child);
        }
      }
    });
  };
  walk(root);
  return [...root.querySelectorAll('.w')];
}

const splitTargets = new Map();
document.querySelectorAll('[data-split]').forEach((el) => {
  splitTargets.set(el, splitWords(el));
});

/* ------------------------------------------------------------
   Reduced motion: make sure nothing is left hidden, then stop.
   ------------------------------------------------------------ */
if (REDUCED) {
  document.querySelectorAll('.w, .hl, .tile, .row, .fly__card').forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
  document.documentElement.classList.add('reduced-motion');
} else {
  boot();
}

function boot() {
  gsap.registerPlugin(ScrollTrigger);

  /* ── Lenis smooth scroll, synced to the GSAP ticker ───────── */
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0 });
    });
  });

  /* ══════════════ HERO — load reveal ══════════════ */
  const heroLines = gsap.utils.toArray('.hero__type .hl');
  const heroTiles = gsap.utils.toArray('.tile');

  gsap.set(heroLines, { yPercent: 118, opacity: 0 });
  gsap.set(heroTiles, { scale: 0.72, opacity: 0, filter: 'blur(6px)' });

  const intro = gsap.timeline({ delay: 0.15, defaults: { ease: 'expo.out' } });
  intro
    .to(heroLines, { yPercent: 0, opacity: 1, duration: 1.25, stagger: 0.085 })
    .to(heroTiles, {
      scale: 1,
      opacity: 1,
      filter: 'blur(0px)',
      duration: 1.35,
      stagger: { each: 0.07, from: 'random' },
    }, 0.28);

  /* ══════════════ HERO — scroll-out parallax ══════════════ */
  const drift = [
    { x: -140, y: -70, r: -6 },
    { x: 160, y: -110, r: 5 },
    { x: 190, y: -40, r: 8 },
    { x: -180, y: 90, r: 7 },
    { x: 150, y: 120, r: -9 },
    { x: -90, y: -150, r: 12 },
  ];
  heroTiles.forEach((tile, i) => {
    const d = drift[i % drift.length];
    gsap.to(tile, {
      x: d.x, y: d.y, rotate: d.r,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
    });
  });
  gsap.to('.hero__type', {
    scale: 0.86,
    opacity: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: 0.6 },
  });

  /* ══════════════ INTRO — word-by-word scrub reveal ══════════════ */
  const introWords = splitTargets.get(document.querySelector('.intro__copy')) || [];
  if (introWords.length) {
    gsap.set(introWords, { opacity: 0.14 });
    gsap.to(introWords, {
      opacity: 1,
      ease: 'none',
      stagger: 0.4,
      scrollTrigger: {
        trigger: '.intro__copy',
        start: 'top 82%',
        end: 'bottom 58%',
        scrub: 0.5,
      },
    });
  }

  /* ══════════════ SHOWREEL — card grows into place ══════════════ */
  gsap.from('.reel__card', {
    scale: 0.9,
    borderRadius: '80px',
    ease: 'none',
    scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'top 30%', scrub: 0.7 },
  });
  gsap.to('.reel__blob', {
    yPercent: -18,
    ease: 'none',
    scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'bottom top', scrub: 1 },
  });

  /* ══════════════ MARQUEES — loop + scroll-velocity skew ══════════════ */
  gsap.utils.toArray('[data-marquee]').forEach((wrap, i) => {
    const track = wrap.firstElementChild;
    if (!track) return;
    const dir = i % 2 === 0 ? -1 : 1;
    const half = () => track.scrollWidth / 2;

    gsap.set(track, { x: dir < 0 ? 0 : -half() });
    const loop = gsap.to(track, {
      x: dir < 0 ? () => -half() : 0,
      duration: 26,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: (x) => {
          const w = half();
          return (parseFloat(x) % w) + 'px';
        },
      },
    });

    // scroll speed nudges the marquee's own speed — the reference does this
    ScrollTrigger.create({
      trigger: wrap,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 900, 4);
        gsap.to(loop, { timeScale: boost, duration: 0.4, overwrite: true });
      },
    });
  });

  /* ══════════════ WORK ROWS — clip reveal + inner parallax ══════════════ */
  gsap.utils.toArray('[data-row]').forEach((row) => {
    const media = row.querySelector('.row__media');
    const body = row.querySelector('.row__body');

    gsap.from(media, {
      clipPath: 'inset(14% 8% 14% 8% round 20px)',
      scale: 1.06,
      ease: 'power3.out',
      duration: 1.1,
      scrollTrigger: { trigger: row, start: 'top 88%' },
    });
    gsap.from(body.children, {
      y: 26,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: { trigger: row, start: 'top 86%' },
    });
    // The <img> self-removes when the asset is still missing, so guard it.
    const shot = media.querySelector('img');
    if (shot) {
      gsap.to(shot, {
        yPercent: -7,
        ease: 'none',
        scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
    }
  });

  /* ══════════════ SERVICES — sticky viewer swaps per block ══════════════ */
  const shots = gsap.utils.toArray('.svc-shot');
  gsap.utils.toArray('.svc').forEach((svc) => {
    const idx = Number(svc.dataset.svc);
    const activate = () => {
      shots.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    };
    ScrollTrigger.create({
      trigger: svc,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: activate,
      onEnterBack: activate,
    });

    gsap.from(svc.querySelectorAll('.svc__line, .svc__desc, .svc__index li'), {
      y: 34,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      stagger: 0.045,
      scrollTrigger: { trigger: svc, start: 'top 80%' },
    });
  });

  /* ══════════════ CLIENTS — 3D flythrough ══════════════ */
  const fly = document.querySelector('[data-fly]');
  if (fly) {
    const cards = gsap.utils.toArray('.fly__card');
    // Each card sits further back on the z-axis and off to one side; scrubbing
    // pulls the whole stack toward the camera so they sweep past the viewer.
    const lanes = [
      { x: -32, y: -14, ry: 26 },
      { x: 30, y: 16, ry: -24 },
      { x: -22, y: 20, ry: 20 },
      { x: 34, y: -20, ry: -28 },
      { x: -34, y: 6, ry: 24 },
      { x: 24, y: -8, ry: -20 },
    ];
    const GAP = 1150;           // z-distance between consecutive cards
    const EXIT = 700;           // how far past the camera a card travels before it's gone
    const FADE_IN = GAP * 2.4;  // depth at which a card starts becoming visible
    const START = -GAP;       // first card's resting depth

    // Total distance the stack travels so the last card fully clears the camera.
    const TRAVEL = GAP * cards.length + EXIT;

    const place = (card, z) => {
      let o = 1;
      if (z < -FADE_IN) o = gsap.utils.mapRange(-FADE_IN - GAP, -FADE_IN, 0, 1, z);
      if (z > 120) o = gsap.utils.mapRange(120, EXIT, 1, 0, z);
      gsap.set(card, { z, opacity: gsap.utils.clamp(0, 1, o) });
    };

    // A narrow viewport needs a much tighter spread, or cards translated by a
    // percentage of their own width end up mostly off-screen.
    const applyLanes = () => {
      const spread = window.innerWidth < 700 ? 1.25 : 3;
      cards.forEach((card, i) => {
        const lane = lanes[i % lanes.length];
        gsap.set(card, {
          xPercent: lane.x * spread,
          yPercent: lane.y * spread,
          rotateY: lane.ry,
        });
      });
    };
    applyLanes();
    ScrollTrigger.addEventListener('refreshInit', applyLanes);

    cards.forEach((card, i) => place(card, START - GAP * i));

    ScrollTrigger.create({
      trigger: fly,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const travel = self.progress * TRAVEL;
        cards.forEach((card, i) => place(card, START - GAP * i + travel));
      },
    });
  }

  /* ══════════════ CONTACT — line reveal ══════════════ */
  const contactWords = splitTargets.get(document.querySelector('.contact__type')) || [];
  if (contactWords.length) {
    gsap.from(contactWords, {
      yPercent: 105,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.05,
      scrollTrigger: { trigger: '.contact', start: 'top 72%' },
    });
  }

  /* ══════════════ FOOTER — wordmark rises ══════════════ */
  gsap.from('.foot__mark span', {
    yPercent: 100,
    opacity: 0,
    duration: 1.1,
    ease: 'expo.out',
    stagger: 0.09,
    scrollTrigger: { trigger: '.foot', start: 'top 85%' },
  });

  /* Recalculate once webfonts land so nothing measures against fallbacks. */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* ------------------------------------------------------------
   Showreel play button — swaps the poster for the real video.
   ------------------------------------------------------------ */
document.querySelector('.reel__play')?.addEventListener('click', function () {
  const card = this.closest('.reel__card');
  if (card.querySelector('video')) return;
  const v = document.createElement('video');
  v.src = 'assets/showreel.mp4'; // SWAP: real showreel file
  v.controls = true;
  v.autoplay = true;
  v.playsInline = true;
  v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:6;background:#000';
  v.addEventListener('error', () => {
    v.remove();
    this.style.display = '';
  });
  card.appendChild(v);
  this.style.display = 'none';
});
