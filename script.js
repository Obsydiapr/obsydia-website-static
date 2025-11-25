// script.js
// - IntersectionObserver-based reveal effects
// - Smooth scrolling helpers (CSS handles most via scroll-behavior)
// - Contact form submit to /api/contact (placeholder backend)

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal on scroll
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const els = Array.from(document.querySelectorAll('.reveal'));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    els.forEach((el) => obs.observe(el));
  }

  // Contact form -> open mail client instead of posting
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      statusEl.textContent = 'Opening your email client…';
      statusEl.className = 'form-status';

      const data = Object.fromEntries(new FormData(form).entries());
      if (!data.name || !data.email || !data.message) {
        statusEl.textContent = 'Please complete all fields.';
        statusEl.classList.add('error');
        return;
      }

      const to = 'obsydiapr@gmail.com';
      const subject = `Website inquiry: ${data.name}`;
      const body = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        '',
        data.message
      ].join('\n');

      const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      // Open default mail client
      window.location.href = mailto;
      // Provide feedback
      statusEl.textContent = 'Your email app should be open with a draft.';
    });
  }
})();
