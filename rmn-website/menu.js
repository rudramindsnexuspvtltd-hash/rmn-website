const hamburger = document.getElementById('hamburger') || document.querySelector('.hamburger');
const navMenu =
  document.getElementById('navMenu') ||
  document.getElementById('mobileMenu') ||
  document.querySelector('.nav-menu') ||
  document.querySelector('.nav-links');
const overlay = document.getElementById('menuOverlay') || document.querySelector('.menu-overlay');

function openMenu() {
  if (!hamburger || !navMenu || !overlay) {
    return;
  }
  hamburger.classList.add('active');
  hamburger.classList.add('open');
  navMenu.classList.add('active');
  overlay.classList.add('active');
}

function closeMenu() {
  if (!hamburger || !navMenu || !overlay) {
    return;
  }
  hamburger.classList.remove('active');
  hamburger.classList.remove('open');
  navMenu.classList.remove('active');
  overlay.classList.remove('active');
}

if (hamburger && navMenu && overlay) {
  hamburger.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
      closeMenu();
      return;
    }
    openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');

      if (!href || href.startsWith('#')) {
        closeMenu();
        return;
      }

      event.preventDefault();
      event.stopImmediatePropagation();
      closeMenu();

      const targetUrl = link.href;
      setTimeout(() => {
        window.location.assign(targetUrl);
      }, 10);
    }, { capture: true });
  });
}