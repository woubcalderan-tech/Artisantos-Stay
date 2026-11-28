(() => {
  const header = document.querySelector('.site-header');
  const nav = header.querySelector('.site-nav');
  const menu = header.querySelector('.site-menu');
  const openText = menu.querySelector('[data-i18n="nav.open"]');
  const closeText = menu.querySelector('[data-i18n="nav.close"]');
  const groups = Array.from(nav.querySelectorAll('.site-group'));
  const content = document.querySelectorAll('main, footer');
  const mobile = matchMedia('(max-width: 900px)');
  let open = false;
  let pinned = null;

  function setGroup(group, expanded) {
    group.open = expanded;
    group.querySelector('summary').setAttribute('aria-expanded', String(expanded));
    if (!expanded && pinned === group) pinned = null;
  }

  function showDesktopGroup(group) {
    groups.forEach(item => setGroup(item, item === group));
  }

  function setMenu(expanded, restoreFocus = true) {
    open = expanded;
    header.classList.toggle('site-open', open);
    document.documentElement.classList.toggle('site-scroll-lock', open);
    menu.setAttribute('aria-expanded', String(open));
    openText.hidden = open;
    closeText.hidden = !open;
    nav.inert = mobile.matches && !open;
    content.forEach(element => { element.inert = open; });
    if (open) {
      document.dispatchEvent(new Event('stay:menu'));
      nav.scrollTop = 0;
      groups[0].querySelector('summary').focus({preventScroll: true});
    } else if (restoreFocus) {
      menu.focus({preventScroll: true});
    }
  }

  groups.forEach(group => {
    const summary = group.querySelector('summary');
    group.addEventListener('toggle', () => {
      summary.setAttribute('aria-expanded', String(group.open));
    });
    summary.addEventListener('click', event => {
      if (mobile.matches) return;
      event.preventDefault();
      const close = pinned === group;
      showDesktopGroup(close ? null : group);
      pinned = close ? null : group;
    });
    group.addEventListener('pointerenter', event => {
      if (mobile.matches || event.pointerType !== 'mouse') return;
      const focusedGroup = document.activeElement.closest('.site-group');
      if (focusedGroup && focusedGroup !== group && document.activeElement.matches('a')) return;
      if (pinned !== group) {
        pinned = null;
        showDesktopGroup(group);
      }
    });
    group.addEventListener('pointerleave', event => {
      if (mobile.matches || event.pointerType !== 'mouse' || pinned === group) return;
      if (!group.contains(document.activeElement)) setGroup(group, false);
    });
    group.addEventListener('focusout', event => {
      if (!mobile.matches && !group.contains(event.relatedTarget)) setGroup(group, false);
    });
  });

  menu.addEventListener('click', () => setMenu(!open));
  header.addEventListener('click', event => {
    if (!event.target.closest('a')) return;
    if (open) setMenu(false);
    if (!mobile.matches) showDesktopGroup(null);
  });
  document.addEventListener('pointerdown', event => {
    if (!mobile.matches && !event.target.closest('.site-group')) showDesktopGroup(null);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (open) {
        event.preventDefault();
        setMenu(false);
      } else if (!mobile.matches) {
        const active = groups.find(group => group.open);
        if (active) {
          event.preventDefault();
          if (active.contains(document.activeElement)) active.querySelector('summary').focus();
          showDesktopGroup(null);
        }
      }
    }
    if (open && event.key === 'Tab') {
      const first = header.querySelector('.site-brand');
      const last = menu;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus({preventScroll: true});
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus({preventScroll: true});
      }
    }
  });

  function syncLayout() {
    const focus = document.activeElement;
    const focusWasInNav = nav.contains(focus);
    const focusWasOnMenu = focus === menu;
    setMenu(false, false);
    groups.forEach(group => setGroup(group, mobile.matches));
    if (mobile.matches && focusWasInNav) menu.focus({preventScroll: true});
    if (!mobile.matches && (focusWasInNav || focusWasOnMenu)) {
      groups[0].querySelector('summary').focus({preventScroll: true});
    }
  }
  mobile.addEventListener('change', syncLayout);
  header.classList.add('site-ready');
  syncLayout();
})();
