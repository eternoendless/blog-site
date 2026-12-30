const lightbox = document.querySelector('#cover-lightbox');

if (typeof lightbox?.showModal === 'function') {
  const cover = document.querySelector('.article-cover');
  const trigger = cover.querySelector('.cover-image-link');
  const image = lightbox.querySelector('img');
  const error = lightbox.querySelector('.cover-lightbox-error');

  cover.classList.add('is-expandable');
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', lightbox.id);

  trigger.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    lightbox.showModal();
    if (!image.hasAttribute('src')) image.src = trigger.href;
  });

  cover.addEventListener('click', (event) => {
    if (event.target.closest('a, .post-title, .cover-summary')) return;

    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && selection.containsNode(cover, true)) return;

    trigger.click();
  });

  image.addEventListener('error', () => {
    image.hidden = true;
    error.hidden = false;
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => trigger.focus({ preventScroll: true }));
}
