// script.js
// Minimal accessible interactions: mobile nav toggle, simple scrollspy, current year.
// No external libraries required.

document.addEventListener('DOMContentLoaded', () => {
  // Insert current year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    const willExpand = !expanded;
    navToggle.setAttribute('aria-expanded', String(willExpand));

    if (willExpand) {
      mainNav.style.display = 'flex';
      mainNav.style.flexDirection = 'column';
      mainNav.style.position = 'absolute';
      mainNav.style.right = '18px';
      mainNav.style.top = '62px';
      mainNav.style.background = 'rgba(10,18,34,0.98)';
      mainNav.style.padding = '12px';
      mainNav.style.borderRadius = '10px';
      mainNav.style.zIndex = 100;
    } else {
      mainNav.style.display = 'none';
    }
  });

  // Close mobile nav when a link is clicked (small screens)
  mainNav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (window.innerWidth <= 980) {
        mainNav.style.display = 'none';
        navToggle?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Scrollspy: add .active to nav link in view
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');

  function onScroll() {
    const offset = window.scrollY + 120; // offset to consider header
    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.main-nav a[href="#${id}"]`);
      if (!link) return;
      if (offset >= top && offset < bottom) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Keep nav visible on wider screens
  function handleResize() {
    if (window.innerWidth > 980) {
      mainNav.style.display = 'flex';
      mainNav.style.position = '';
      mainNav.style.padding = '';
      mainNav.style.background = '';
    } else {
      mainNav.style.display = 'none';
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  }
  window.addEventListener('resize', handleResize);
  handleResize();

  // Smooth keyboard-friendly focus for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // focus for keyboard users
          el.setAttribute('tabindex', '-1');
          el.focus({ preventScroll: true });
          window.setTimeout(() => el.removeAttribute('tabindex'), 1000);
        }
      }
    });
  });
});
