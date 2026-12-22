(() => {
  const links = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (!links.length || !('HTMLDialogElement' in window)) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'image-dialog';
  dialog.setAttribute('aria-labelledby', 'image-dialog-title');
  dialog.innerHTML = '<div class="dialog-toolbar"><span class="dialog-title" id="image-dialog-title"></span><div class="dialog-actions"><a class="text-link" target="_blank" rel="noopener">Open original ↗</a><button class="dialog-close" type="button">Close</button></div></div><img alt="">';
  document.body.append(dialog);

  const image = dialog.querySelector('img');
  const title = dialog.querySelector('.dialog-title');
  const original = dialog.querySelector('a');
  const close = dialog.querySelector('button');
  let opener = null;
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      const description = link.querySelector('img')?.alt || link.dataset.alt || 'Original image';
      image.src = link.href;
      image.alt = description;
      title.textContent = description;
      original.href = link.href;
      opener = link;
      dialog.showModal();
      close.focus();
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    opener?.focus();
    opener = null;
  });
})();


(() => {
  const galleries = document.querySelectorAll('.visit-photo-pair');
  for (const gallery of galleries) {
    const links = [...gallery.querySelectorAll('.image-link')];
    if (links.length < 2) continue;
    gallery.classList.add('gallery-ready');
    const controls = document.createElement('div');
    controls.className = 'gallery-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', 'Visit photo navigation');
    controls.innerHTML = '<button type="button" aria-label="Previous photo">←</button><span class="gallery-status" aria-live="polite"></span><button type="button" aria-label="Next photo">→</button>';
    gallery.after(controls);
    const [prev, next] = controls.querySelectorAll('button');
    const status = controls.querySelector('.gallery-status');
    let current = 0;
    function show(index) {
      current = (index + links.length) % links.length;
      links.forEach((link, i) => { link.hidden = i !== current; });
      status.textContent = (current + 1) + ' / ' + links.length;
    }
    prev.addEventListener('click', () => show(current - 1));
    next.addEventListener('click', () => show(current + 1));
    show(0);
  }
})();
