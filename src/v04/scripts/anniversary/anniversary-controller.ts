import { ANNIVERSARY_DEFAULT_SPEED } from '../../components/anniversary/config';
import { computeDockTransform } from './anniversary-docking';
import {
  markAnniversarySeen,
  resetAnniversarySession,
  shouldPlayAnniversary,
} from './anniversary-session';

const EASE_SWISS = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';
const EASE_DOCK = 'cubic-bezier(0.65, 0, 0.25, 1)';

export function initAnniversaryIntro(root: HTMLElement): void {
  const overlay = root.querySelector<HTMLElement>('[data-anniv-overlay]');
  const backdrop = root.querySelector<HTMLElement>('[data-anniv-backdrop]');
  const frame = root.querySelector<HTMLElement>('[data-anniv-frame]');
  const eyebrow = root.querySelector<HTMLElement>('[data-anniv-eyebrow]');
  const sideLeft = root.querySelector<HTMLElement>('[data-anniv-left]');
  const sideRight = root.querySelector<HTMLElement>('[data-anniv-right]');
  const markWrap = root.querySelector<HTMLElement>('[data-anniv-mark-wrap]');
  const skipBtn = root.querySelector<HTMLButtonElement>('[data-anniv-skip]');

  const guides = root.querySelector<SVGGElement>('[data-anniv-guides]');
  const guideLines = Array.from(root.querySelectorAll<SVGElement>('[data-anniv-guide-line]'));
  const twoArch = root.querySelector<SVGPathElement>('[data-anniv-two-arch]');
  const twoBase = root.querySelector<SVGPathElement>('[data-anniv-two-base]');
  const fiveTop = root.querySelector<SVGPathElement>('[data-anniv-five-top]');
  const fiveBody = root.querySelector<SVGPathElement>('[data-anniv-five-body]');
  const plusGroup = root.querySelector<SVGGElement>('[data-anniv-plus-group]');
  const plusH = root.querySelector<SVGPathElement>('[data-anniv-plus-h]');
  const plusV = root.querySelector<SVGPathElement>('[data-anniv-plus-v]');
  const yearsLabel = root.querySelector<SVGTextElement>('[data-anniv-years]');
  const badgeDisc = root.querySelector<SVGCircleElement>('[data-anniv-disc]');
  const badgeInnerRing = root.querySelector<SVGCircleElement>('[data-anniv-inner-ring]');
  const badgeRing = root.querySelector<SVGCircleElement>('[data-anniv-ring]');

  if (!overlay || !backdrop || !markWrap) return;

  let activeAnimations: Animation[] = [];
  let timers: number[] = [];
  let running = false;

  const getHeaderBadge = (): HTMLElement | null =>
    document.querySelector<HTMLElement>('[data-v04-anniversary-target]');

  const clearAll = () => {
    activeAnimations.forEach((a) => {
      try {
        a.cancel();
      } catch {
        // Ignore
      }
    });
    activeAnimations = [];
    timers.forEach((t) => window.clearTimeout(t));
    timers = [];
  };

  const anim = (
    el: Element | null,
    keyframes: Keyframe[],
    options: KeyframeAnimationOptions
  ): Animation | null => {
    if (!el || typeof el.animate !== 'function') return null;
    const a = el.animate(keyframes, { fill: 'forwards', ...options });
    activeAnimations.push(a);
    return a;
  };

  const finishImmediately = (restoreFocus = false) => {
    clearAll();
    running = false;
    overlay.classList.add('is-hidden');
    const target = getHeaderBadge();
    target?.classList.remove('is-docking');
    document.body.style.overflow = '';
    if (restoreFocus) {
      const main = document.getElementById('v04-main-content');
      if (main) {
        main.setAttribute('tabindex', '-1');
        main.focus({ preventScroll: true });
      }
    }
  };

  const resetVisualState = () => {
    clearAll();
    overlay.classList.remove('is-hidden');
    const target = getHeaderBadge();
    target?.classList.add('is-docking');
    document.body.style.overflow = 'hidden';

    backdrop.style.opacity = '1';
    if (frame) frame.style.opacity = '0';
    if (eyebrow) eyebrow.style.opacity = '0';
    if (sideLeft) sideLeft.style.opacity = '0';
    if (sideRight) sideRight.style.opacity = '0';
    markWrap.style.transform = 'translate3d(0, 0, 0) scale(1)';
    markWrap.style.opacity = '1';
    if (skipBtn) skipBtn.style.opacity = '1';

    if (guides) guides.style.opacity = '0';
    guideLines.forEach((line) => {
      line.style.strokeDashoffset = '1';
    });
    [twoArch, twoBase, fiveTop, fiveBody, plusH, plusV, badgeRing].forEach((p) => {
      if (p) p.style.strokeDashoffset = '1';
    });
    if (plusGroup) plusGroup.setAttribute('stroke', '#FFFFFF');
    if (yearsLabel) {
      yearsLabel.style.opacity = '0';
      yearsLabel.setAttribute('fill', '#FFFFFF');
    }
    if (badgeDisc) badgeDisc.style.opacity = '0';
    if (badgeInnerRing) badgeInnerRing.style.opacity = '0';
  };

  const play = (speed = ANNIVERSARY_DEFAULT_SPEED, forceReplay = false, bypassReduced = false) => {
    const prefersReduced =
      !bypassReduced && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !shouldPlayAnniversary(forceReplay)) {
      finishImmediately(false);
      return;
    }

    // Mark session immediately on playback start (prevents replay on skip/interrupt when session gating is enabled)
    markAnniversarySeen();

    try {
      resetVisualState();
      running = true;

      const isMobile = window.innerWidth < 640;
      const timeScale = (isMobile ? 0.72 : 1.0) / speed;
      const ms = (v: number) => Math.round(v * timeScale);

      // STAGE 01: Architectural Initiation
      anim(frame, [{ opacity: 0 }, { opacity: 1 }], { duration: ms(280), easing: EASE_SWISS });
      anim(guides, [{ opacity: 0 }, { opacity: 1 }], { duration: ms(260), easing: EASE_SWISS });
      guideLines.forEach((line, i) => {
        anim(line, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
          duration: ms(320),
          delay: ms(40 + i * 50),
          easing: EASE_EXPO,
        });
      });
      anim(
        eyebrow,
        [
          { opacity: 0, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: ms(340), delay: ms(120), easing: EASE_EXPO }
      );

      // STAGE 02: Precision Path Assembly — ONLY 25
      anim(twoArch, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: ms(620),
        delay: ms(180),
        easing: EASE_SWISS,
      });
      anim(twoBase, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: ms(260),
        delay: ms(640),
        easing: EASE_EXPO,
      });
      anim(fiveTop, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: ms(260),
        delay: ms(330),
        easing: EASE_EXPO,
      });
      anim(fiveBody, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: ms(640),
        delay: ms(470),
        easing: EASE_SWISS,
      });

      // STAGE 03: 25 Settles -> '+' Assembles & Side-by-Side Taglines Resolve
      anim(plusH, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: ms(180),
        delay: ms(1080),
        easing: EASE_EXPO,
      });
      anim(plusV, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: ms(180),
        delay: ms(1160),
        easing: EASE_EXPO,
      });
      anim(
        yearsLabel,
        [
          { opacity: 0, transform: 'translateY(6px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: ms(320), delay: ms(1060), easing: EASE_EXPO }
      );
      anim(
        sideLeft,
        [
          { opacity: 0, transform: 'translateX(14px)' },
          { opacity: 1, transform: 'translateX(0)' },
        ],
        { duration: ms(360), delay: ms(1100), easing: EASE_EXPO }
      );
      anim(
        sideRight,
        [
          { opacity: 0, transform: 'translateX(-14px)' },
          { opacity: 1, transform: 'translateX(0)' },
        ],
        { duration: ms(360), delay: ms(1140), easing: EASE_EXPO }
      );

      // Retract construction guides
      anim(guides, [{ opacity: 1 }, { opacity: 0 }], {
        duration: ms(280),
        delay: ms(1220),
        easing: 'ease-out',
      });

      // STAGE 04: Circular Midnight Navy Badge Formation
      [eyebrow, sideLeft, sideRight, frame].forEach((el) => {
        anim(el, [{ opacity: 1 }, { opacity: 0 }], {
          duration: ms(240),
          delay: ms(1480),
          easing: 'ease-out',
        });
      });

      anim(
        badgeDisc,
        [
          { opacity: 0, transform: 'scale(0.92)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { duration: ms(360), delay: ms(1500), easing: EASE_EXPO }
      );
      anim(badgeInnerRing, [{ opacity: 0 }, { opacity: 1 }], {
        duration: ms(320),
        delay: ms(1560),
        easing: EASE_EXPO,
      });
      anim(badgeRing, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: ms(420),
        delay: ms(1480),
        easing: EASE_SWISS,
      });
      anim(plusGroup, [{ stroke: '#FFFFFF' }, { stroke: '#F8FAFC' }], {
        duration: ms(260),
        delay: ms(1560),
        easing: 'ease',
      });
      anim(yearsLabel, [{ fill: '#FFFFFF' }, { fill: '#F8FAFC' }], {
        duration: ms(260),
        delay: ms(1560),
        easing: 'ease',
      });

      // STAGE 05: FLIP Shared-Element Docking + Crimson Backdrop Dissolve
      const dockTimer = window.setTimeout(() => {
        if (!running) return;
        const target = getHeaderBadge();
        const dock = computeDockTransform(markWrap, target);

        anim(skipBtn, [{ opacity: 1 }, { opacity: 0 }], {
          duration: ms(200),
          easing: 'ease-out',
        });

        anim(backdrop, [{ opacity: 1 }, { opacity: 0 }], {
          duration: ms(620),
          delay: ms(40),
          easing: EASE_SWISS,
        });

        const dockAnim = dock.valid
          ? anim(
              markWrap,
              [
                { transform: 'translate3d(0, 0, 0) scale(1)' },
                {
                  transform: `translate3d(${dock.dx.toFixed(2)}px, ${dock.dy.toFixed(2)}px, 0) scale(${dock.scale.toFixed(4)})`,
                },
              ],
              { duration: ms(760), easing: EASE_DOCK }
            )
          : anim(markWrap, [{ opacity: 1 }, { opacity: 0 }], {
              duration: ms(420),
              easing: 'ease-out',
            });

        if (dockAnim) {
          dockAnim.onfinish = () => {
            target?.classList.remove('is-docking');
            requestAnimationFrame(() => finishImmediately(false));
          };
        } else {
          finishImmediately(false);
        }
      }, ms(1880));
      timers.push(dockTimer);

      // Fail-open watchdog so overlay can never get stuck
      const watchdog = window.setTimeout(() => {
        if (running) finishImmediately(false);
      }, ms(3800));
      timers.push(watchdog);
    } catch {
      finishImmediately(false);
    }
  };

  // Skip button & Escape key
  skipBtn?.addEventListener('click', () => finishImmediately(true));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && running) finishImmediately(true);
  });

  // Safe resize/orientation fail-open during docking
  window.addEventListener('orientationchange', () => {
    if (running) finishImmediately(false);
  });

  // Preview-only dev controls (present only on /preview/anniversary/)
  const variantBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-anniv-variant-btn]'));
  variantBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const variant = btn.dataset.annivVariantBtn || 'silver';
      document.body.dataset.annivVariant = variant;
      variantBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
    });
  });

  root.querySelector<HTMLButtonElement>('[data-anniv-dev-replay]')?.addEventListener('click', () => {
    play(ANNIVERSARY_DEFAULT_SPEED, true, true);
  });
  root.querySelector<HTMLButtonElement>('[data-anniv-dev-fast]')?.addEventListener('click', () => {
    play(1.0, true, true);
  });
  root.querySelector<HTMLButtonElement>('[data-anniv-dev-reduced]')?.addEventListener('click', () => {
    finishImmediately(false);
  });
  root.querySelector<HTMLButtonElement>('[data-anniv-dev-reset]')?.addEventListener('click', () => {
    resetAnniversarySession();
    play(ANNIVERSARY_DEFAULT_SPEED, true, true);
  });

  // Start playback immediately on load
  play(ANNIVERSARY_DEFAULT_SPEED, false, false);
}
