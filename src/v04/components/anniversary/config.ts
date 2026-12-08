/**
 * KalvenTech 25+ Years Anniversary Experience — Feature Configuration
 *
 * Instant rollback / kill-switch:
 *   Set ENABLE_ANNIVERSARY_INTRO = false to disable the full-screen intro
 *   everywhere while keeping the static 25+ YEARS utility-header badge intact.
 */
export const ENABLE_ANNIVERSARY_INTRO = true;

/**
 * Session playback gating:
 *   - false (Testing Mode): replays on every homepage/preview refresh.
 *   - true  (Production Mode): plays automatically once per browser tab session
 *     via sessionStorage (never replays on refresh or inner-page return).
 */
export const ENFORCE_ONCE_PER_SESSION = false;

export const ANNIVERSARY_SESSION_KEY = 'kalventech_anniversary_25_seen_v1';

/**
 * Approved Slow-Mo Cinematic Pacing (~5.1s Desktop / ~3.4s Mobile)
 */
export const ANNIVERSARY_DEFAULT_SPEED = 0.52;
