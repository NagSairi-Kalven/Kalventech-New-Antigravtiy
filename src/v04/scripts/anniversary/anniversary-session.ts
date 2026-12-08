import { ANNIVERSARY_SESSION_KEY, ENFORCE_ONCE_PER_SESSION } from '../../components/anniversary/config';

export function shouldPlayAnniversary(forceReplay = false): boolean {
  if (forceReplay) return true;
  if (!ENFORCE_ONCE_PER_SESSION) return true;
  try {
    return window.sessionStorage.getItem(ANNIVERSARY_SESSION_KEY) !== '1';
  } catch {
    // Fail open if sessionStorage is restricted or unavailable
    return false;
  }
}

export function markAnniversarySeen(): void {
  if (!ENFORCE_ONCE_PER_SESSION) return;
  try {
    window.sessionStorage.setItem(ANNIVERSARY_SESSION_KEY, '1');
  } catch {
    // Ignore storage errors silently
  }
}

export function resetAnniversarySession(): void {
  try {
    window.sessionStorage.removeItem(ANNIVERSARY_SESSION_KEY);
  } catch {
    // Ignore storage errors silently
  }
}
