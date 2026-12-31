/**
 * Registers an idempotent client-side initializer for a tool widget root element.
 *
 * Ensures `setup(root)` runs at most once per DOM element instance by guarding
 * with `data-initialized="true"`, handles both initial page load and future
 * Astro View Transitions (`astro:page-load`), and avoids double initialization
 * when deferred module scripts execute after `document.readyState` leaves
 * `"loading"`.
 */
export function initWidget(
  rootId: string,
  setup: (root: HTMLElement) => void,
): void {
  const run = () => {
    const root = document.getElementById(rootId);
    if (!root || root.dataset.initialized === 'true') return;

    root.dataset.initialized = 'true';
    setup(root);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }

  document.addEventListener('astro:page-load', run);
}
