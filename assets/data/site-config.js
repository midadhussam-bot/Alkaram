/* ==========================================================================
   الإعدادات المركزية V2 — مكتب الكرم لخدمات الحج والعمرة
   ========================================================================== */

window.ALKARAM_CONFIG = {
  brandName: 'مكتب الكرم لخدمات الحج والعمرة',
  brandShort: 'مكتب الكرم',
  slogan: 'الكرم... رفيق رحلتك، من البداية حتى الوصول',
  heroHeadline: 'إلى رحاب بيت الله... تبدأ رحلتكم معنا',
  location: 'سوريا – إدلب – أرمناز / سلقين',
  phoneDisplay: '00963959610255',
  phoneHref: 'tel:00963959610255',
  whatsappNumber: '963959610255',
  whatsappBaseUrl: 'https://wa.me/963959610255',
  buildWhatsAppUrl: function (message) {
    var base = this.whatsappBaseUrl;
    if (!message) return base;
    return base + '?text=' + encodeURIComponent(message);
  }
};
