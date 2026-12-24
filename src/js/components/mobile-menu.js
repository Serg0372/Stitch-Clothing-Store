(() => {
  const menu = document.querySelector('.js-menu-container');
  const openMenuBtns = document.querySelectorAll('.js-open-menu');
  const closeMenuBtn = document.querySelector('.js-close-menu');

  if (!menu) return;

  const focusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  let lastFocusedElement = null;

  function getFocusableElements() {
    return Array.from(menu.querySelectorAll(focusableSelector)).filter(el => {
      const style = window.getComputedStyle(el);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
  }

  function getScrollbarWidth() {
    return window.innerWidth - document.documentElement.clientWidth;
  }

  function openMenu() {
    lastFocusedElement = document.activeElement;

    const scrollbarWidth = getScrollbarWidth();
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    menu.classList.add('is-open');
    document.body.classList.add('no-scroll');

    openMenuBtns.forEach(btn => btn.setAttribute('aria-expanded', 'true'));
    closeMenuBtn?.focus();
  }

  function closeMenu() {
    menu.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    document.body.style.paddingRight = '';

    openMenuBtns.forEach(btn => btn.setAttribute('aria-expanded', 'false'));

    if (lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  function trapFocus(event) {
    if (event.key !== 'Tab' || !menu.classList.contains('is-open')) return;

    const focusable = getFocusableElements();
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  openMenuBtns.forEach(btn => btn.addEventListener('click', openMenu));
  closeMenuBtn?.addEventListener('click', closeMenu);

  menu.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      closeMenu();
      return;
    }

    trapFocus(event);
  });

  const desktopQuery = window.matchMedia('(min-width: 1440px)');
  desktopQuery.addEventListener('change', event => {
    if (event.matches && menu.classList.contains('is-open')) {
      closeMenu();
    }
  });
})();
