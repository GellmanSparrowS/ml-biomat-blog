// Limit native lazy-load lookahead in dense galleries. With no JS, use native loading.
(() => {
  if (!('IntersectionObserver' in window)) return;
  const near = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) {
      near.unobserve(e.target);
      e.target.parentNode.querySelector('source[data-wait]')?.remove();
    }
  }, {rootMargin:'150px 0px'});
  const firstDemo = document.querySelector('.fn-demos img');
  for (const img of document.querySelectorAll('.fn-demos img, img[src*="/paper-"]')) {
    if (img === firstDemo || img.complete || img.fetchPriority === 'high' || img.loading !== 'lazy') continue;
    let picture = img.parentNode;
    if (picture.tagName !== 'PICTURE') {
      picture = document.createElement('picture');
      picture.style.display = 'contents';
      img.before(picture);
      picture.append(img);
    }
    const gate = document.createElement('source');
    gate.dataset.wait = '';
    gate.srcset = "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='"+
      img.getAttribute('width')+"'%20height='"+img.getAttribute('height')+"'/%3E";
    picture.prepend(gate);
    near.observe(img);
  }
})();
