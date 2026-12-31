export const INITIAL_VISIBLE_GALLERY_COUNT = 6;

export function initWorkshopGalleryLoadMore(): void {
  const btn = document.getElementById('load-more-btn') as HTMLButtonElement | null;
  if (!btn) return;

  const container = document.getElementById('load-more-container') ?? btn.parentElement;
  const hideLoadMore = () => {
    btn.classList.add('hidden');
    container?.classList.add('hidden');
  };

  if (document.querySelectorAll('.gallery-hidden-item').length === 0) {
    hideLoadMore();
    return;
  }

  btn.addEventListener('click', () => {
    document.querySelectorAll('.gallery-hidden-item').forEach((item) => {
      item.classList.remove('hidden', 'gallery-hidden-item');
    });

    if (document.querySelectorAll('.gallery-hidden-item').length === 0) {
      hideLoadMore();
    }
  });
}
