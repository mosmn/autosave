export interface AnnounceStatusOptions {
  /** Optional debounce delay in milliseconds before announcing. */
  debounceMs?: number;
  /** Target live region element ID. Defaults to 'live-announcer'. */
  regionId?: string;
}

const DEFAULT_REGION_ID = 'live-announcer';
const CLEAR_TO_SET_DELAY_MS = 20;

let debounceTimer: ReturnType<typeof setTimeout> | null = null;
let commitTimer: ReturnType<typeof setTimeout> | null = null;
let lifecycleBound = false;

/**
 * Cancels any pending debounced or queued live-region announcement.
 */
export function cancelPendingAnnouncement(): void {
  if (debounceTimer !== null) {
    clearTimeout(debounceTimer);
    debounceTimer = null;
  }
  if (commitTimer !== null) {
    clearTimeout(commitTimer);
    commitTimer = null;
  }
}

function bindNavigationCleanup(): void {
  if (lifecycleBound || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  lifecycleBound = true;
  document.addEventListener('astro:before-swap', cancelPendingAnnouncement);
  window.addEventListener('pagehide', cancelPendingAnnouncement);
}

function writeStatusMessage(message: string, regionId: string): void {
  if (typeof document === 'undefined') return;
  const region = document.getElementById(regionId);
  if (!region) return;

  // Clear first, then set on a subsequent tick so repeated identical messages announce reliably.
  region.textContent = '';
  commitTimer = setTimeout(() => {
    commitTimer = null;
    const currentRegion = document.getElementById(regionId);
    if (currentRegion) {
      currentRegion.textContent = message;
    }
  }, CLEAR_TO_SET_DELAY_MS);
}

/**
 * Announces a status message through the shared polite live region.
 */
export function announceStatus(message: string, options: AnnounceStatusOptions = {}): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  bindNavigationCleanup();
  cancelPendingAnnouncement();

  const trimmed = message.trim();
  if (!trimmed) return;

  const { debounceMs = 0, regionId = DEFAULT_REGION_ID } = options;

  if (debounceMs > 0) {
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      writeStatusMessage(trimmed, regionId);
    }, debounceMs);
  } else {
    writeStatusMessage(trimmed, regionId);
  }
}
