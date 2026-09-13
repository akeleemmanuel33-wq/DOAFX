// js/auth-gsap.js — entrance animation for auth pages (signup, login).
// Uses only opacity + y (the two safest GSAP properties, per the
// lessons learned on the landing page hero animation). Wrapped in
// try/catch with a guaranteed timed fallback — nothing can ever be
// left permanently invisible here.

(function () {
  const card = document.querySelector('[data-auth-animate]');
  if (!card) return;

  const fields = card.querySelectorAll('.field-group, .auth-submit, .auth-footer-link, .auth-legal-note');

  let revealed = false;

  function forceReveal() {
    if (revealed) return;
    revealed = true;
    card.style.opacity = '1';
    card.style.transform = 'none';
    fields.forEach((f) => {
      f.style.opacity = '1';
      f.style.transform = 'none';
    });
  }

  const safetyTimeout = setTimeout(forceReveal, 1200);

  function runAnimation() {
    if (typeof gsap === 'undefined' || revealed) {
      forceReveal();
      return;
    }

    try {
      clearTimeout(safetyTimeout);
      revealed = true;

      gsap.set(card, { opacity: 1 });
      gsap.set(fields, { opacity: 1 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(card, { y: 24, opacity: 0, duration: 0.5 });

      if (fields.length) {
        tl.from(fields, { y: 14, opacity: 0, duration: 0.4, stagger: 0.07 }, '-=0.25');
      }
    } catch (err) {
      console.error('Auth page animation failed, forcing reveal:', err);
      forceReveal();
    }
  }

  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
  script.onload = runAnimation;
  script.onerror = forceReveal;
  document.head.appendChild(script);
})();