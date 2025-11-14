const THEME_KEY = 'ehrms-theme';

const getPreferredTheme = () => {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored) return stored;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
};

const toggleTheme = () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
};

const initThemeToggle = () => {
  applyTheme(getPreferredTheme());
  const toggleButton = document.getElementById('theme-toggle');
  if (toggleButton) {
    toggleButton.addEventListener('click', toggleTheme);
    toggleButton.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleTheme();
      }
    });
  }
};

const initMegaMenu = () => {
  const trigger = document.getElementById('mega-trigger');
  const menu = document.getElementById('mega-menu');
  if (!trigger || !menu) return;

  const closeMenu = () => {
    trigger.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
    trigger.classList.remove('is-active');
  };

  trigger.addEventListener('click', () => {
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', String(!expanded));
    trigger.classList.toggle('is-active', !expanded);
    menu.hidden = expanded;
  });

  document.addEventListener('click', (event) => {
    if (!menu.hidden && !menu.contains(event.target) && !trigger.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      closeMenu();
      trigger.focus();
    }
  });
};

const initMobileNav = () => {
  const drawer = document.getElementById('mobile-drawer');
  const navToggle = document.getElementById('nav-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  if (!drawer || !navToggle || !drawerClose || !drawerBackdrop) return;

  const setBodyScroll = (isLocked) => {
    document.body.style.overflow = isLocked ? 'hidden' : '';
  };

  const openDrawer = () => {
    drawer.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.add('is-visible');
    });
    navToggle.setAttribute('aria-expanded', 'true');
    setBodyScroll(true);
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-visible');
    navToggle.setAttribute('aria-expanded', 'false');
    setBodyScroll(false);
    setTimeout(() => {
      if (!drawer.classList.contains('is-visible')) {
        drawer.hidden = true;
      }
    }, 300);
  };

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    if (expanded) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  drawerClose.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawer();
    }
  });

  const drawerLinks = drawer.querySelectorAll('a');
  drawerLinks.forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  const drawerToggles = drawer.querySelectorAll('[data-drawer-section]');
  drawerToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const target = toggle.getAttribute('data-drawer-section');
      const section = drawer.querySelector(`.drawer-sublist[data-section="${target}"]`);
      if (section) {
        section.classList.toggle('is-open');
      }
    });
  });

  window.matchMedia('(min-width: 1100px)').addEventListener('change', (event) => {
    if (event.matches) {
      closeDrawer();
    }
  });
};

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMegaMenu();
  initMobileNav();
});

