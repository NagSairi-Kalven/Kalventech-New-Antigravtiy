/**
 * KalvenTech Site-Wide Continuous Smooth Scrolling (Lenis-Style Weighted Inertia)
 *
 * - Desktop (>1024px, fine pointer, !prefers-reduced-motion):
 *     Pure, unrestricted continuous weighted rAF inertia flow from top to bottom.
 *     Zero section snapping, zero fold stopping, zero cooldown locks, instant reversal.
 * - Mobile & Tablet (<=1024px or touch):
 *     100% native touch scrolling + header-offset smooth anchor links.
 * - Accessibility & Edge Cases:
 *     Respects prefers-reduced-motion, preserves native keyboard/scrollbar/nested scrollables,
 *     and pauses automatically whenever modals or drawers lock body scroll.
 */

const LERP_FACTOR = 0.09;
const WHEEL_MULTIPLIER = 1.05;
const ANCHOR_DURATION_MS = 760;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function isScrollLocked(): boolean {
  return document.body.style.overflow === 'hidden';
}

function hasScrollableAncestor(target: EventTarget | null, deltaY: number): boolean {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const overflowY = window.getComputedStyle(node).overflowY;
    if (overflowY === 'auto' || overflowY === 'scroll') {
      if (node.scrollHeight > node.clientHeight + 2) {
        if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 2) {
          return true;
        }
        if (deltaY < 0 && node.scrollTop > 2) {
          return true;
        }
      }
    }
    node = node.parentElement;
  }
  return false;
}

function normalizeWheelDelta(e: WheelEvent): number {
  if (e.deltaMode === 1) return e.deltaY * 32;
  if (e.deltaMode === 2) return e.deltaY * window.innerHeight;
  return e.deltaY;
}

export function initSmoothScroll(): void {
  const win = window as unknown as { __v04SmoothScrollInit?: boolean };
  if (win.__v04SmoothScrollInit) return;
  win.__v04SmoothScrollInit = true;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(pointer: fine)');

  const getHeaderHeight = (): number => {
    const header = document.querySelector<HTMLElement>('header');
    if (!header) return 0;
    const h = Math.round(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--v04-header-h', `${h}px`);
    return h;
  };

  const getMaxScroll = (): number =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const isDesktopSmoothEnabled = (): boolean =>
    !reducedMotionQuery.matches &&
    window.innerWidth > 1024 &&
    finePointerQuery.matches;

  let inertiaRaf: number | null = null;
  let anchorRaf: number | null = null;
  let currentY = window.scrollY;
  let targetY = window.scrollY;
  let isProgrammaticScroll = false;

  const setScroll = (y: number) => {
    isProgrammaticScroll = true;
    window.scrollTo(0, y);
    isProgrammaticScroll = false;
  };

  const stopAll = () => {
    if (inertiaRaf !== null) {
      cancelAnimationFrame(inertiaRaf);
      inertiaRaf = null;
    }
    if (anchorRaf !== null) {
      cancelAnimationFrame(anchorRaf);
      anchorRaf = null;
    }
  };

  const startInertia = () => {
    if (inertiaRaf !== null) return;
    currentY = window.scrollY;

    const tick = () => {
      if (isScrollLocked()) {
        inertiaRaf = null;
        return;
      }
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.35) {
        setScroll(targetY);
        currentY = targetY;
        inertiaRaf = null;
        return;
      }
      currentY += diff * LERP_FACTOR;
      setScroll(currentY);
      inertiaRaf = requestAnimationFrame(tick);
    };

    inertiaRaf = requestAnimationFrame(tick);
  };

  const glideToAnchor = (destY: number) => {
    stopAll();
    const clampedDest = Math.min(getMaxScroll(), Math.max(0, Math.round(destY)));
    if (reducedMotionQuery.matches) {
      setScroll(clampedDest);
      currentY = clampedDest;
      targetY = clampedDest;
      return;
    }

    const startY = window.scrollY;
    const distance = clampedDest - startY;
    const startTime = performance.now();

    const step = (now: number) => {
      if (isScrollLocked()) {
        anchorRaf = null;
        return;
      }
      const progress = Math.min(1, (now - startTime) / ANCHOR_DURATION_MS);
      const nextY = startY + distance * easeInOutCubic(progress);
      setScroll(nextY);
      currentY = nextY;
      targetY = clampedDest;

      if (progress < 1) {
        anchorRaf = requestAnimationFrame(step);
      } else {
        setScroll(clampedDest);
        currentY = clampedDest;
        targetY = clampedDest;
        anchorRaf = null;
      }
    };

    anchorRaf = requestAnimationFrame(step);
  };

  // Unrestricted continuous weighted wheel/trackpad flow
  window.addEventListener(
    'wheel',
    (e: WheelEvent) => {
      if (!isDesktopSmoothEnabled()) return;
      if (isScrollLocked()) return;
      if (e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      if (hasScrollableAncestor(e.target, e.deltaY)) return;

      e.preventDefault();

      // Interrupt any active anchor glide immediately if user scrolls manually
      if (anchorRaf !== null) {
        cancelAnimationFrame(anchorRaf);
        anchorRaf = null;
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const deltaPx = normalizeWheelDelta(e) * WHEEL_MULTIPLIER;
      const base = inertiaRaf !== null ? targetY : window.scrollY;
      targetY = Math.min(getMaxScroll(), Math.max(0, base + deltaPx));
      startInertia();
    },
    { passive: false }
  );

  // Sync manual scrollbar drags & native keyboard scrolling cleanly
  window.addEventListener(
    'scroll',
    () => {
      if (isProgrammaticScroll || inertiaRaf !== null || anchorRaf !== null) return;
      currentY = window.scrollY;
      targetY = window.scrollY;
    },
    { passive: true }
  );

  // Smooth Anchor Links (All devices — align target content 24px below sticky header)
  const ANCHOR_HEADER_GAP_PX = 24;

  const getAnchorDestY = (target: HTMLElement): number => {
    const headerH = getHeaderHeight();
    const explicitEl = target.querySelector<HTMLElement>('[data-scroll-target]');
    const scrollEl = explicitEl || target;
    const rawGap = scrollEl.dataset.scrollGap ?? target.dataset.scrollGap;
    const gap = rawGap !== undefined ? Number(rawGap) : ANCHOR_HEADER_GAP_PX;
    const padTop = explicitEl ? 0 : (parseFloat(window.getComputedStyle(scrollEl).paddingTop) || 0);
    const contentTop = scrollEl.getBoundingClientRect().top + window.scrollY + padTop;
    return Math.max(0, Math.round(contentTop - headerH - gap));
  };

  document.addEventListener('click', (e: MouseEvent) => {
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
    if (!link) return;
    if (link.target && link.target !== '_self') return;

    let hash = '';
    const rawHref = link.getAttribute('href') || '';
    if (rawHref.startsWith('#')) {
      hash = rawHref;
    } else {
      try {
        const parsed = new URL(link.href, window.location.href);
        const normCurrent = window.location.pathname.replace(/\/+$/, '') || '/';
        const normTarget = parsed.pathname.replace(/\/+$/, '') || '/';
        if (parsed.origin !== window.location.origin || normTarget !== normCurrent) return;
        hash = parsed.hash;
      } catch {
        return;
      }
    }

    if (!hash || hash === '#' || hash === '#v04-main-content') return;

    let target: HTMLElement | null = null;
    try {
      target = document.querySelector<HTMLElement>(hash);
    } catch {
      return;
    }
    if (!target) return;

    e.preventDefault();
    glideToAnchor(getAnchorDestY(target));

    try {
      window.history.pushState(null, '', hash);
    } catch {
      // Ignore history restrictions
    }
  });

  // Align initial cross-page hash navigation cleanly to 24px below sticky header
  if (window.location.hash && window.location.hash !== '#v04-main-content') {
    requestAnimationFrame(() => {
      try {
        const initialTarget = document.querySelector<HTMLElement>(window.location.hash);
        if (initialTarget) {
          const destY = getAnchorDestY(initialTarget);
          setScroll(destY);
          currentY = destY;
          targetY = destY;
        }
      } catch {
        // Ignore invalid selector hash
      }
    });
  }

  // Back-to-Top Expanding Pill — reveals after scrolling past the first section
  const bttBtn = document.getElementById('v04-back-to-top') as HTMLButtonElement | null;
  if (bttBtn) {
    const setBttVisible = (visible: boolean) => {
      bttBtn.classList.toggle('is-visible', visible);
      bttBtn.setAttribute('aria-hidden', String(!visible));
      bttBtn.tabIndex = visible ? 0 : -1;
    };

    bttBtn.addEventListener('click', () => {
      glideToAnchor(0);
    });

    const firstSection = document.querySelector<HTMLElement>(
      '#v04-main-content > section, #v04-main-content section'
    );

    if (firstSection && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          const pastFirst = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
          setBttVisible(pastFirst);
        },
        { threshold: 0 }
      );
      io.observe(firstSection);
    } else {
      const onFallbackScroll = () => {
        setBttVisible(window.scrollY > window.innerHeight * 0.65);
      };
      window.addEventListener('scroll', onFallbackScroll, { passive: true });
      onFallbackScroll();
    }
  }

  getHeaderHeight();
  window.addEventListener(
    'resize',
    () => {
      getHeaderHeight();
      targetY = Math.min(getMaxScroll(), targetY);
      if (!isDesktopSmoothEnabled()) {
        stopAll();
      }
    },
    { passive: true }
  );
}
