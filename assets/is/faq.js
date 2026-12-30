/* ==========================================================================
   الأسئلة الشائعة V2 — بحث عربي ذكي + تصفية + حالة تحميل + Accordion
   ========================================================================== */

(function () {
  'use strict';

  function normalizeArabic(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\u064B-\u065F]/g, '')
      .trim();
  }

  var activeCategory = 'all';
  var searchQuery = '';

  function renderFaq() {
    var container = document.getElementById('faqAccordion');
    var countEl = document.getElementById('faqCount');
    var data = window.ALKARAM_FAQ || [];
    if (!container) return;

    var esc = window.AlKaramUI.escapeHtml;
    var q = normalizeArabic(searchQuery);

    var filtered = data.filter(function (item) {
      var catOk = activeCategory === 'all' || item.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return normalizeArabic(item.question + ' ' + item.answer + ' ' + item.categoryLabel).indexOf(q) !== -1;
    });

    if (countEl) {
      countEl.textContent = 'عرض ' + filtered.length + ' من أصل ' + data.length + ' سؤالاً';
    }

    if (!filtered.length) {
      container.innerHTML =
        '<div class="empty-state">' +
          '<h3>لم نعثر على نتيجة مطابقة لبحثك</h3>' +
          '<p>اطرح سؤالك مباشرة على فريق مكتب الكرم عبر واتساب وسنجيبك بكل وضوح واهتمام.</p>' +
          '<a class="btn btn--primary" href="' + esc(window.ALKARAM_CONFIG.buildWhatsAppUrl('السلام عليكم ورحمة الله وبركاته، لدي استفسار: ' + searchQuery)) + '" target="_blank" rel="noopener noreferrer">' + window.AlKaramUI.icons.whatsapp + ' اطرح سؤالك عبر واتساب</a>' +
        '</div>';
      return;
    }

    container.innerHTML = filtered.map(function (item, idx) {
      var openClass = idx === 0 && !q ? ' is-open' : '';
      var expanded = idx === 0 && !q ? 'true' : 'false';
      var panelId = 'faq-panel-' + idx;

      return (
        '<div class="accordion-item' + openClass + '">' +
          '<button type="button" class="accordion-trigger" aria-expanded="' + expanded + '" aria-controls="' + panelId + '">' +
            '<span><span style="display:inline-block;font-size:0.74rem;color:var(--gold-700);background:var(--gold-50);border:1px solid var(--gold-200);padding:0.16rem 0.62rem;border-radius:999px;margin-left:0.55rem;">' + esc(item.categoryLabel) + '</span>' + esc(item.question) + '</span>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>' +
          '</button>' +
          '<div class="accordion-panel" id="' + panelId + '">' +
            '<p class="mb-0">' + esc(item.answer) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    container.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var item = trigger.closest('.accordion-item');
        var isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var container = document.getElementById('faqAccordion');
    if (!container) return;

    var filterBtns = document.querySelectorAll('[data-faq-filter]');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        activeCategory = btn.getAttribute('data-faq-filter');
        renderFaq();
      });
    });

    var searchInput = document.getElementById('faqSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value;
        renderFaq();
      });
    }

    renderFaq();
  });
})();
