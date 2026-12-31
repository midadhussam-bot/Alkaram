/* ==========================================================================
   صفحة رحلات الحج والعمرة V2 — تصفية، حالات تحميل، تفاصيل موسعة، مشاركة،
   وحالة عدم توفر رحلات معلنة بمواعيد ثابتة (trips.html)
   ========================================================================== */

(function () {
  'use strict';

  function openTripModal(trip) {
    var modal = document.getElementById('tripDetailModal');
    if (!modal || !trip) return;
    var esc = window.AlKaramUI.escapeHtml;
    var waIcon = window.AlKaramUI.icons.whatsapp;
    var shareIcon = window.AlKaramUI.icons.share;
    var checkIcon = window.AlKaramUI.icons.check;

    var waMsg = 'السلام عليكم ورحمة الله وبركاته، أود الاستفسار عن المواعيد والتفاصيل الرسمية لـ: ' + trip.title;
    var waHref = window.ALKARAM_CONFIG.buildWhatsAppUrl(waMsg);

    document.getElementById('tripModalBadge').textContent = trip.categoryLabel;
    document.getElementById('tripModalTitle').textContent = trip.title;
    document.getElementById('tripModalBody').innerHTML =
      '<p>' + esc(trip.summary) + '</p>' +
      '<div class="trip-meta">' +
        '<div><span class="trip-meta__label">تاريخ الانطلاق</span><span class="trip-meta__val">' + esc(trip.departureDate) + '</span></div>' +
        '<div><span class="trip-meta__label">تاريخ العودة</span><span class="trip-meta__val">' + esc(trip.returnDate) + '</span></div>' +
        '<div style="grid-column:1/-1;"><span class="trip-meta__label">المدة</span><span class="trip-meta__val">' + esc(trip.duration) + '</span></div>' +
      '</div>' +
      '<h4 style="font-size:1rem;margin-bottom:0.6rem;">ما يشمله التنسيق مع مكتب الكرم:</h4>' +
      '<ul class="check-list">' +
        trip.included.map(function (i) { return '<li>' + checkIcon + '<span>' + esc(i) + '</span></li>'; }).join('') +
      '</ul>' +
      '<h4 style="font-size:1rem;margin-bottom:0.6rem;">الوثائق والاستعدادات الأساسية المعتادة:</h4>' +
      '<ul class="check-list">' +
        (trip.requirements || []).map(function (r) { return '<li>' + checkIcon + '<span>' + esc(r) + '</span></li>'; }).join('') +
      '</ul>' +
      '<div class="notice-box mb-md"><div><strong>تنويه:</strong> ' + esc(trip.detailsNote) + '</div></div>' +
      '<div class="cluster">' +
        '<a class="btn btn--primary" style="flex:1;" href="' + esc(waHref) + '" target="_blank" rel="noopener noreferrer">' + waIcon + ' استفسار مباشر عبر واتساب</a>' +
        '<button type="button" class="btn btn--subtle" id="modalShareTripBtn">' + shareIcon + ' مشاركة البرنامج</button>' +
      '</div>';

    var shareBtn = document.getElementById('modalShareTripBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var shareUrl = window.location.href.split('#')[0] + '#' + trip.id;
        window.AlKaramUI.shareContent(trip.title, trip.title + ' — مكتب الكرم لخدمات الحج والعمرة', shareUrl);
      });
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    var closeBtn = document.getElementById('tripModalClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeTripModal() {
    var modal = document.getElementById('tripDetailModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function renderTrips(filterCat) {
    var grid = document.getElementById('tripsGrid');
    var loader = document.getElementById('tripsLoading');
    var data = window.ALKARAM_TRIPS || [];
    if (!grid) return;

    if (loader) loader.classList.add('is-active');
    grid.classList.add('is-loading');

    setTimeout(function () {
      var esc = window.AlKaramUI.escapeHtml;
      var waIcon = window.AlKaramUI.icons.whatsapp;
      var shareIcon = window.AlKaramUI.icons.share;
      var eyeIcon = window.AlKaramUI.icons.eye;
      var checkIcon = window.AlKaramUI.icons.check;

      var filtered;
      if (filterCat === 'all') {
        filtered = data;
      } else if (filterCat === 'announced') {
        filtered = data.filter(function (t) { return t.hasFixedDates === true; });
      } else {
        filtered = data.filter(function (t) { return t.category === filterCat; });
      }

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1;">' +
            '<div class="icon-box icon-box--gold" style="margin-inline:auto;">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' +
            '</div>' +
            '<h3>لا توجد رحلات مُعلنة بتواريخ ثابتة في هذه اللحظة</h3>' +
            '<p style="max-width:56ch;margin-inline:auto;margin-bottom:1.35rem;">التزاماً بالشفافية والمصداقية، لا ننشر مواعيد أو أسعاراً افتراضية على الموقع. لمعرفة أقرب رحلة عمرة أو حج معتمدة حالياً، تواصل مباشرة مع إدارة مكتب الكرم وسنزودك بآخر الجداول الرسمية فور توفرها.</p>' +
            '<div class="cluster" style="justify-content:center;">' +
              '<a class="btn btn--primary" href="' + esc(window.ALKARAM_CONFIG.buildWhatsAppUrl('السلام عليكم ورحمة الله وبركاته، أرجو تزويدي بأقرب مواعيد رحلات العمرة المعلنة حالياً لدى مكتب الكرم.')) + '" target="_blank" rel="noopener noreferrer">' + waIcon + ' استعلم عن أقرب موعد عبر واتساب</a>' +
              '<button type="button" class="btn btn--subtle" id="btnShowAllPrograms">عرض جميع مسارات البرامج</button>' +
            '</div>' +
          '</div>';

        var resetBtn = document.getElementById('btnShowAllPrograms');
        if (resetBtn) {
          resetBtn.addEventListener('click', function () {
            var allBtn = document.querySelector('[data-trip-filter="all"]');
            if (allBtn) allBtn.click();
          });
        }
      } else {
        grid.innerHTML = filtered.map(function (trip) {
          var waMsg = 'السلام عليكم ورحمة الله وبركاته، أود الاستفسار عن تفاصيل ومواعيد: ' + trip.title;
          var waHref = window.ALKARAM_CONFIG.buildWhatsAppUrl(waMsg);
          var includedHtml = trip.included.slice(0, 3).map(function (item) {
            return '<li>' + checkIcon + '<span>' + esc(item) + '</span></li>';
          }).join('');

          return (
            '<article class="card" id="' + esc(trip.id) + '">' +
              '<div class="card__media">' +
                '<img src="' + esc(trip.image) + '" alt="' + esc(trip.imageAlt) + '" loading="lazy" width="1200" height="800">' +
                '<span class="card__badge">' + esc(trip.categoryLabel) + '</span>' +
              '</div>' +
              '<div class="card__body">' +
                '<h3 class="card__title">' + esc(trip.title) + '</h3>' +
                '<p class="card__text">' + esc(trip.summary) + '</p>' +
                '<div class="trip-meta">' +
                  '<div><span class="trip-meta__label">تاريخ الانطلاق</span><span class="trip-meta__val">' + esc(trip.departureDate) + '</span></div>' +
                  '<div><span class="trip-meta__label">تاريخ العودة</span><span class="trip-meta__val">' + esc(trip.returnDate) + '</span></div>' +
                  '<div style="grid-column:1/-1;"><span class="trip-meta__label">المدة</span><span class="trip-meta__val">' + esc(trip.duration) + '</span></div>' +
                '</div>' +
                '<ul class="check-list" style="font-size:0.9rem;margin-bottom:1.1rem;">' + includedHtml + '</ul>' +
                '<div class="card__footer">' +
                  '<a class="btn btn--primary btn--sm" style="flex:1;" href="' + esc(waHref) + '" target="_blank" rel="noopener noreferrer">' + waIcon + ' استفسار مباشر</a>' +
                  '<button type="button" class="btn btn--outline btn--sm" data-trip-details="' + esc(trip.id) + '">' + eyeIcon + ' تفاصيل موسعة</button>' +
                  '<button type="button" class="btn btn--subtle btn--sm" data-trip-share="' + esc(trip.id) + '" aria-label="مشاركة ' + esc(trip.title) + '">' + shareIcon + '</button>' +
                '</div>' +
              '</div>' +
            '</article>'
          );
        }).join('');

        grid.querySelectorAll('[data-trip-details]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-trip-details');
            var found = data.find(function (t) { return t.id === id; });
            openTripModal(found);
          });
        });

        grid.querySelectorAll('[data-trip-share]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-trip-share');
            var found = data.find(function (t) { return t.id === id; });
            if (!found) return;
            var shareUrl = window.location.href.split('#')[0] + '#' + found.id;
            window.AlKaramUI.shareContent(found.title, found.title + ' — مكتب الكرم لخدمات الحج والعمرة', shareUrl);
          });
        });
      }

      if (loader) loader.classList.remove('is-active');
      grid.classList.remove('is-loading');
    }, 140);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.getElementById('tripsGrid');
    if (!grid) return;

    var buttons = document.querySelectorAll('[data-trip-filter]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        renderTrips(btn.getAttribute('data-trip-filter'));
      });
    });

    var modal = document.getElementById('tripDetailModal');
    var closeBtn = document.getElementById('tripModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeTripModal);
    if (modal) {
      modal.addEventListener('click', function (e) { if (e.target === modal) closeTripModal(); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeTripModal();
      });
    }

    renderTrips('all');
  });
})();
