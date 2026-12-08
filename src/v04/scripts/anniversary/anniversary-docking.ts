export interface DockTransform {
  dx: number;
  dy: number;
  scale: number;
  valid: boolean;
}

/**
 * Computes FLIP shared-element translation and scale from the live
 * full-screen anniversary mark to the actual utility-header badge slot.
 * Zero hardcoded coordinates — adapts dynamically to viewport, zoom, and responsive layout.
 */
export function computeDockTransform(
  sourceEl: HTMLElement,
  targetEl: HTMLElement | null
): DockTransform {
  if (!targetEl) {
    return { dx: 0, dy: 0, scale: 0.12, valid: false };
  }

  const src = sourceEl.getBoundingClientRect();
  const dst = targetEl.getBoundingClientRect();

  if (src.width <= 0 || dst.width <= 0 || dst.height <= 0) {
    return { dx: 0, dy: 0, scale: 0.12, valid: false };
  }

  const dx = dst.left + dst.width / 2 - (src.left + src.width / 2);
  const dy = dst.top + dst.height / 2 - (src.top + src.height / 2);
  const scale = dst.width / src.width;

  return { dx, dy, scale, valid: true };
}
