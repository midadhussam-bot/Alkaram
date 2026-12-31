/* ==========================================================================
   الوظائف المشتركة V2 — مكتب الكرم لخدمات الحج والعمرة
   قائمة الهاتف، التمرير، الظهور التدريجي، مشاركة الصفحات، التنبيهات
   ========================================================================== */

(function () {
  'use strict';

  var CFG = window.ALKARAM_CONFIG || {
    brandName: 'مكتب الكرم لخدمات الحج والعمرة',
    phoneDisplay: '00963959610255',
    whatsappBaseUrl: 'https://wa.me/963959610255',
    buildWhatsAppUrl: function (m) {
      return 'https://wa.me/963959610255' + (m ? '?text=' + encodeURIComponent(m) : '');
    }
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9.5 9.2c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.5-.5.7-.6.3-1.6.5-2.9 0-1.4-.5-2.7-1.6-3.7-2.8-1-1.1-1.7-2.4-1.8-3.6-.1-.8.1-1.4.2-1.8Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById('siteToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'siteToast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3400);
  }

  /* مشاركة صفحة أو محتوى عبر Web Share API أو النسخ */
  function shareContent(title, text, url) {
    var shareUrl = url || window.location.href;
    var shareTitle = title || document.title;
    var shareText = text || shareTitle;

    if (navigator.share) {
      navigator.share({ title: shareTitle, text: shareText, url: shareUrl })
        .then(function () { showToast('تمت المشاركة بنجاح'); })
        .catch(function (err) {
          if (err && err.name !== 'AbortError') copyToClipboard(shareText + ' — ' + shareUrl);
        });
    } else {
      copyToClipboard(shareText + ' — ' + shareUrl);
    }
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || 'تم نسخ الرابط للمشاركة');
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'تم نسخ الرابط للمشاركة');
    } catch (e) {
      showToast('تعذّر النسخ التلقائي — يمكنك نسخ الرابط من شريط العنوان');
    }
    document.body.removeChild(ta);
  }

  function initMobileMenu() {
    var toggleBtn = document.getElementById('menuToggleBtn');
    var closeBtn = document.getElementById('drawerCloseBtn');
    var drawer = document.getElementById('mobileDrawer');
    var backdrop = document.getElementById('mobileBackdrop');
    if (!toggleBtn || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      document.body.classList.add('modal-open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      document.body.classList.remove('modal-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
  }

  function initScrollEffects() {
    var header = document.querySelector('.site-header');
    var topBtn = document.getElementById('backToTopBtn');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 360);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initScrollReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('js-reveal-ready');
    var vh = window.innerHeight || 800;
    var pending = [];

    els.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > vh + 40) {
        el.classList.add('reveal-pending');
        pending.push(el);
      } else {
        el.classList.add('is-visible');
      }
    });

    if (!pending.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px 80px 0px' });

    pending.forEach(function (el) { io.observe(el); });

    window.addEventListener('scroll', function () {
      var h = window.innerHeight || 800;
      document.querySelectorAll('.reveal.reveal-pending').forEach(function (el) {
        if (el.getBoundingClientRect().top < h + 120) {
          el.classList.remove('reveal-pending');
          el.classList.add('is-visible');
        }
      });
    }, { passive: true });
  }

  function initShareButtons() {
    document.querySelectorAll('[data-share-page]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var customTitle = btn.getAttribute('data-share-title') || document.title;
        var customText = btn.getAttribute('data-share-text') || ('مكتب الكرم لخدمات الحج والعمرة — ' + customTitle);
        shareContent(customTitle, customText, window.location.href);
      });
    });
  }

  function initYear() {
    var yEl = document.getElementById('currentYear');
    if (yEl) yEl.textContent = new Date().getFullYear();
  }

  window.AlKaramUI = {
    escapeHtml: escapeHtml,
    showToast: showToast,
    shareContent: shareContent,
    copyToClipboard: copyToClipboard,
    icons: ICONS,
    config: CFG
  };

  document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initScrollEffects();
    initScrollReveal();
    initShareButtons();
    initYear();
  });
})();
