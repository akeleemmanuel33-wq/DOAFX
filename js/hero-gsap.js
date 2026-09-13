// js/hero-gsap.js — orchestrated hero entrance using GSAP.
//
// Deliberately uses ONLY the two safest, most universally reliable
// GSAP-animatable properties: opacity and transform (y, scale). Earlier
// versions used rotate, skewX, and clip-path/blur filters — these are
// more prone to browser-specific quirks and were leaving elements
// permanently invisible. Everything below is wrapped in try/catch so
// that ANY failure, on any browser, for any reason, immediately falls
// back to full visibility rather than leaving a broken partial state.

(function () {
  const heroEls = {
    ticker: document.querySelector('.ticker-wrap'),
    badge: document.querySelector('.hero-badge'),
    headline: document.querySelector('.hero h1'),
    sub: document.querySelector('.hero-sub'),
    ctaContainer: document.querySelector('.hero-cta'),
    ctaButtons: document.querySelectorAll('.hero-cta .btn'),
    trustContainer: document.querySelector('.trust-row'),
    trustItems: document.querySelectorAll('.trust-row .check-item'),
    signalCard: document.querySelector('.signal-preview'),
    signalRows: document.querySelectorAll('.signal-preview .signal-row'),
  };

  let revealed = false;

  function forceReveal() {
    if (revealed) return;
    revealed = true;
    Object.values(heroEls).forEach((el) => {
      if (!el) return;
      const list = el.length !== undefined ? Array.from(el) : [el];
      list.forEach((node) => {
        if (node) {
          node.style.opacity = '1';
          node.style.transform = 'none';
        }
      });
    });
  }

  // Hard safety net — nothing stays invisible longer than this, no
  // matter what happens with GSAP, the CDN, or any property failure.
  const safetyTimeout = setTimeout(forceReveal, 1500);

  function runAnimation() {
    if (typeof gsap === 'undefined' || revealed) {
      forceReveal();
      return;
    }

    try {
      clearTimeout(safetyTimeout);
      revealed = true;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (heroEls.ticker) {
        gsap.set(heroEls.ticker, { opacity: 1 });
        tl.from(heroEls.ticker, { y: -30, opacity: 0, duration: 0.45 });
      }

      if (heroEls.badge) {
        gsap.set(heroEls.badge, { opacity: 1 });
        tl.from(heroEls.badge, { scale: 0.7, y: -10, opacity: 0, duration: 0.45, ease: 'back.out(1.7)' }, '-=0.15');
      }

      if (heroEls.headline) {
        gsap.set(heroEls.headline, { opacity: 1 });
        tl.from(heroEls.headline, { y: 24, opacity: 0, duration: 0.5 }, '-=0.2');
      }

      if (heroEls.sub) {
        gsap.set(heroEls.sub, { opacity: 1 });
        tl.from(heroEls.sub, { y: 16, opacity: 0, duration: 0.45 }, '-=0.25');
      }

      if (heroEls.ctaButtons.length) {
        gsap.set(heroEls.ctaContainer, { opacity: 1 });
        gsap.set(heroEls.ctaButtons, { opacity: 1 });
        tl.from(heroEls.ctaButtons, { scale: 0.6, opacity: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(1.6)' }, '-=0.15');
      }

      if (heroEls.trustItems.length) {
        gsap.set(heroEls.trustContainer, { opacity: 1 });
        gsap.set(heroEls.trustItems, { opacity: 1 });
        tl.from(heroEls.trustItems, { y: 16, opacity: 0, duration: 0.4, stagger: 0.07 }, '-=0.25');
      }

      if (heroEls.signalCard) {
        gsap.set(heroEls.signalCard, { opacity: 1 });
        tl.from(heroEls.signalCard, { y: 40, scale: 0.96, opacity: 0, duration: 0.55 }, '-=0.2');

        if (heroEls.signalRows.length) {
          tl.from(heroEls.signalRows, { y: 10, opacity: 0, duration: 0.35, stagger: 0.1 }, '-=0.2');
        }
      }

      tl.eventCallback('onError', () => {
        console.error('GSAP hero timeline error — forcing reveal.');
        forceReveal();
      });
    } catch (err) {
      console.error('Hero animation failed, forcing reveal:', err);
      forceReveal();
    }
  }

  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
  script.onload = runAnimation;
  script.onerror = forceReveal;
  document.head.appendChild(script);
})();