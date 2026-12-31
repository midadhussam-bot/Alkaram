/* ==========================================================================
   معرض الصور Masonry التفاعلي V2 + Lightbox مع التكبير واللمس ولوحة المفاتيح
   ========================================================================== */

(function () {
  'use strict';

  var currentItems = [];
  var currentIndex = 0;
  var isZoomed = false;

  function renderGallery(category) {
    var grid = document.getElementById('galleryGrid');
    var loader = document.getElementById('galleryLoading');
    var data = window.ALKARAM_GALLERY || [];
    if (!grid) return;

    if (loader) loader.classList.add('is-active');
    grid.classList.add('is-loading');

    setTimeout(function () {
      var esc = window.AlKaramUI.escapeHtml;
      currentItems = category === 'all' ? data : data.filter(function (item) { return item.category === category; });

      grid.innerHTML = currentItems.map(function (item, idx) {
        return (
          '<button type="button" class="gallery-item" data-lightbox-idx="' + idx + '" aria-label="تكبير صورة: ' + esc(item.title) + '">' +
            '<img src="' + esc(item.image) + '" alt="' + esc(item.alt) + '" loading="lazy" width="' + (item.width || 1200) + '" height="' + (item.height || 800) + '">' +
            '<div class="gallery-item__overlay">' +
              '<span class="gallery-item__cat">' + esc(item.categoryLabel) + '</span>' +
              '<span class="gallery-item__title">' + esc(item.title) + '</span>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      grid.querySelectorAll('[data-lightbox-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openLightbox(parseInt(btn.getAttribute('data-lightbox-idx'), 10));
        });
      });

      if (loader) loader.classList.remove('is-active');
      grid.classList.remove('is-loading');
    }, 120);
  }

  function setZoom(zoomState) {
    isZoomed = !!zoomState;
    var img = document.getElementById('lbImg');
    var zoomBtn = document.getElementById('lbZoom');
    if (img) img.classList.toggle('is-zoomed', isZoomed);
    if (zoomBtn) zoomBtn.setAttribute('aria-pressed', String(isZoomed));
  }

  function updateLightbox() {
    var item = currentItems[currentIndex];
    if (!item) return;
    setZoom(false);
    var img = document.getElementById('lbImg');
    var title = document.getElementById('lbTitle');
    var caption = document.getElementById('lbCaption');
    var counter = document.getElementById('lbCounter');

    img.src = item.image;
    img.alt = item.alt;
    title.textContent = item.title;
    caption.textContent = item.caption;
    counter.textContent = (currentIndex + 1) + ' / ' + currentItems.length;
  }

  function openLightbox(index) {
    var lb = document.getElementById('galleryLightbox');
    if (!lb || !currentItems.length) return;
    currentIndex = index;
    updateLightbox();
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    var closeBtn = document.getElementById('lbClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var lb = document.getElementById('galleryLightbox');
    if (!lb) return;
    setZoom(false);
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function stepLightbox(delta) {
    if (!currentItems.length) return;
    currentIndex = (currentIndex + delta + currentItems.length) % currentItems.length;
    updateLightbox();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.getElementById('galleryGrid');
    if (!grid) return;

    var filterBtns = document.querySelectorAll('[data-gallery-filter]');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        renderGallery(btn.getAttribute('data-gallery-filter'));
      });
    });

    var lb = document.getElementById('galleryLightbox');
    var closeBtn = document.getElementById('lbClose');
    var prevBtn = document.getElementById('lbPrev');
    var nextBtn = document.getElementById('lbNext');
    var zoomBtn = document.getElementById('lbZoom');
    var lbImg = document.getElementById('lbImg');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepLightbox(1); });
    if (zoomBtn) zoomBtn.addEventListener('click', function () { setZoom(!isZoomed); });
    if (lbImg) lbImg.addEventListener('click', function () { setZoom(!isZoomed); });

    if (lb) {
      lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
      var touchStartX = 0;
      lb.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      lb.addEventListener('touchend', function (e) {
        if (isZoomed) return;
        var diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) stepLightbox(diff > 0 ? -1 : 1);
      }, { passive: true });
    }

    document.addEventListener('keydown', function (e) {
      if (!lb || !lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(-1);
      if (e.key === 'ArrowLeft') stepLightbox(1);
      if (e.key === '+' || e.key === '=') setZoom(true);
      if (e.key === '-') setZoom(false);
    });

    renderGallery('all');
  });
})();
