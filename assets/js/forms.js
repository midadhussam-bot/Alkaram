/* ==========================================================================
   معالجة النماذج المتخصصة V2 — مكتب الكرم لخدمات الحج والعمرة
   توليد رسائل واتساب مخصصة ومختلفة حسب الخدمة المختارة + تحقق وحالة تحميل
   ========================================================================== */

(function () {
  'use strict';

  function cleanText(val) {
    return String(val || '').replace(/[<>]/g, '').trim();
  }

  function isValidPhone(val) {
    var digits = val.replace(/[^\d+]/g, '');
    return digits.length >= 7 && digits.length <= 18;
  }

  function setFieldError(field, errEl, message) {
    if (!field) return;
    if (message) {
      field.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = message;
    } else {
      field.classList.remove('is-invalid');
      field.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
    }
  }

  function dispatchWhatsApp(feedbackEl, waText, summaryLabel, submitBtn) {
    var waUrl = window.ALKARAM_CONFIG.buildWhatsAppUrl(waText);
    var esc = window.AlKaramUI.escapeHtml;
    var originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>جاري تجهيز رسالة واتساب...</span>';
    }

    setTimeout(function () {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }

      feedbackEl.className = 'form-feedback form-feedback--success is-visible';
      feedbackEl.innerHTML =
        '<strong>' + esc(summaryLabel) + '</strong><br>' +
        'تم فتح محادثة واتساب برسالتك المنظمة، ويمكنك أيضاً الضغط هنا مباشرة: ' +
        '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">فتح واتساب الآن</a>' +
        ' — أو <button type="button" class="btn btn--subtle btn--sm" data-copy-wa style="margin-top:0.45rem;">نسخ نص الرسالة</button>';

      var copyBtn = feedbackEl.querySelector('[data-copy-wa]');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          window.AlKaramUI.copyToClipboard(waText, 'تم نسخ نص رسالة الاستفسار');
        });
      }

      window.AlKaramUI.showToast('تم تجهيز رسالتك وفتح واتساب مكتب الكرم');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }, 320);
  }

  /* 1. نموذج التواصل العام التفاعلي (contact.html) برسائل مختلفة حسب الخدمة */
  function initContactForm() {
    var form = document.getElementById('contactInquiryForm');
    if (!form) return;

    var serviceEl = document.getElementById('cfService');
    var nameEl = document.getElementById('cfName');
    var phoneEl = document.getElementById('cfPhone');
    var msgEl = document.getElementById('cfMessage');
    var feedbackEl = document.getElementById('contactFormFeedback');
    var submitBtn = form.querySelector('button[type="submit"]');

    var boxUmrah = document.getElementById('dynUmrah');
    var boxFlights = document.getElementById('dynFlights');
    var boxVisas = document.getElementById('dynVisas');

    function updateDynamicBoxes() {
      var val = serviceEl.value;
      if (boxUmrah) boxUmrah.classList.toggle('is-visible', val === 'رحلات الحج والعمرة');
      if (boxFlights) boxFlights.classList.toggle('is-visible', val === 'حجوزات تذاكر الطيران');
      if (boxVisas) boxVisas.classList.toggle('is-visible', val === 'التأشيرات السياحية');
    }

    var params = new URLSearchParams(window.location.search);
    var preset = params.get('service');
    if (preset && serviceEl) {
      Array.prototype.forEach.call(serviceEl.options, function (opt) {
        if (opt.value === preset) serviceEl.value = preset;
      });
    }
    serviceEl.addEventListener('change', updateDynamicBoxes);
    updateDynamicBoxes();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var service = cleanText(serviceEl.value);
      var name = cleanText(nameEl.value);
      var phone = cleanText(phoneEl.value);
      var message = cleanText(msgEl.value);

      var ok = true;
      setFieldError(serviceEl, document.getElementById('cfServiceErr'), '');
      setFieldError(nameEl, document.getElementById('cfNameErr'), '');
      setFieldError(phoneEl, document.getElementById('cfPhoneErr'), '');
      setFieldError(msgEl, document.getElementById('cfMessageErr'), '');

      if (!service) { setFieldError(serviceEl, document.getElementById('cfServiceErr'), 'يرجى اختيار نوع الخدمة المطلوبة.'); ok = false; }
      if (name.length < 2) { setFieldError(nameEl, document.getElementById('cfNameErr'), 'يرجى إدخال الاسم الكامل بشكل صحيح.'); ok = false; }
      if (!isValidPhone(phone)) { setFieldError(phoneEl, document.getElementById('cfPhoneErr'), 'يرجى إدخال رقم هاتف صحيح للتواصل.'); ok = false; }
      if (message.length < 6) { setFieldError(msgEl, document.getElementById('cfMessageErr'), 'يرجى كتابة تفاصيل استفسارك بوضوح.'); ok = false; }

      if (!ok) {
        feedbackEl.className = 'form-feedback form-feedback--error is-visible';
        feedbackEl.textContent = 'يرجى استكمال الحقول المظللة قبل الإرسال.';
        return;
      }

      var lines = ['السلام عليكم ورحمة الله وبركاته،'];
      if (service === 'رحلات الحج والعمرة') {
        var season = cleanText((document.getElementById('cfUmrahSeason') || {}).value);
        var pilgrims = cleanText((document.getElementById('cfUmrahCount') || {}).value);
        lines.push('طلب استفسار — قسم الحج والعمرة (مكتب الكرم):');
        if (season) lines.push('• البرنامج / الموسم المقترح: ' + season);
        if (pilgrims) lines.push('• عدد المعتمرين / الحجاج: ' + pilgrims);
      } else if (service === 'حجوزات تذاكر الطيران') {
        var route = cleanText((document.getElementById('cfFlightRoute') || {}).value);
        var fDate = cleanText((document.getElementById('cfFlightDate') || {}).value);
        lines.push('طلب حجز أو تسعير تذكرة طيران — قسم الطيران (مكتب الكرم):');
        if (route) lines.push('• خط السير (من / إلى): ' + route);
        if (fDate) lines.push('• التاريخ المقترح: ' + fDate);
      } else if (service === 'التأشيرات السياحية') {
        var vCountry = cleanText((document.getElementById('cfVisaCountry') || {}).value);
        lines.push('استفسار عن متطلبات تأشيرة سياحية — قسم التأشيرات (مكتب الكرم):');
        if (vCountry) lines.push('• الدولة المطلوبة: ' + vCountry);
      } else {
        lines.push('استفسار عام عبر الموقع الإلكتروني لمكتب الكرم:');
      }

      lines.push('• الاسم: ' + name);
      lines.push('• رقم الهاتف: ' + phone);
      lines.push('• التفاصيل: ' + message);

      dispatchWhatsApp(feedbackEl, lines.join('\n'), 'تم تجهيز رسالة الاستفسار الخاصة بخدمة (' + service + ') بنجاح.', submitBtn);
    });
  }

  /* 2. نموذج التأشيرات السياحية (service-visas.html / services.html) */
  function initVisaForm() {
    var form = document.getElementById('visaInquiryForm');
    if (!form) return;

    var countryEl = document.getElementById('vfCountry');
    var customWrap = document.getElementById('vfCustomCountryWrap');
    var customEl = document.getElementById('vfCustomCountry');
    var travelersEl = document.getElementById('vfTravelers');
    var nameEl = document.getElementById('vfName');
    var phoneEl = document.getElementById('vfPhone');
    var notesEl = document.getElementById('vfNotes');
    var feedbackEl = document.getElementById('visaFormFeedback');
    var submitBtn = form.querySelector('button[type="submit"]');

    if (countryEl && customWrap) {
      countryEl.addEventListener('change', function () {
        var isOther = countryEl.value === 'دولة أخرى';
        customWrap.style.display = isOther ? 'flex' : 'none';
        if (!isOther && customEl) {
          customEl.value = '';
          setFieldError(customEl, document.getElementById('vfCustomCountryErr'), '');
        }
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var country = cleanText(countryEl.value);
      var customCountry = cleanText(customEl ? customEl.value : '');
      var finalCountry = country === 'دولة أخرى' ? customCountry : country;
      var travelers = cleanText(travelersEl.value) || 'مسافر واحد';
      var name = cleanText(nameEl.value);
      var phone = cleanText(phoneEl.value);
      var notes = cleanText(notesEl.value);

      var ok = true;
      setFieldError(countryEl, document.getElementById('vfCountryErr'), '');
      if (customEl) setFieldError(customEl, document.getElementById('vfCustomCountryErr'), '');
      setFieldError(nameEl, document.getElementById('vfNameErr'), '');
      setFieldError(phoneEl, document.getElementById('vfPhoneErr'), '');

      if (!country) { setFieldError(countryEl, document.getElementById('vfCountryErr'), 'يرجى اختيار الدولة المطلوبة.'); ok = false; }
      if (country === 'دولة أخرى' && customCountry.length < 2) { setFieldError(customEl, document.getElementById('vfCustomCountryErr'), 'يرجى كتابة اسم الدولة.'); ok = false; }
      if (name.length < 2) { setFieldError(nameEl, document.getElementById('vfNameErr'), 'يرجى إدخال الاسم الكامل.'); ok = false; }
      if (!isValidPhone(phone)) { setFieldError(phoneEl, document.getElementById('vfPhoneErr'), 'يرجى إدخال رقم هاتف صحيح.'); ok = false; }

      if (!ok) {
        feedbackEl.className = 'form-feedback form-feedback--error is-visible';
        feedbackEl.textContent = 'يرجى استكمال الحقول المطلوبة للاستفسار عن التأشيرة.';
        return;
      }

      var lines = [
        'السلام عليكم ورحمة الله وبركاته،',
        'استفسار رسمي عن تأشيرة سياحية — مكتب الكرم:',
        '• الدولة المطلوبة: ' + finalCountry,
        '• عدد المسافرين: ' + travelers,
        '• الاسم: ' + name,
        '• رقم الهاتف: ' + phone
      ];
      if (notes) lines.push('• ملاحظات إضافية: ' + notes);

      dispatchWhatsApp(feedbackEl, lines.join('\n'), 'تم تجهيز استفسار التأشيرة السياحية لدولة (' + finalCountry + ').', submitBtn);
    });
  }

  /* 3. نموذج حجوزات الطيران المخصص (service-flights.html) */
  function initFlightsForm() {
    var form = document.getElementById('flightsInquiryForm');
    if (!form) return;

    var fromEl = document.getElementById('ffFrom');
    var toEl = document.getElementById('ffTo');
    var typeEl = document.getElementById('ffType');
    var dateEl = document.getElementById('ffDate');
    var paxEl = document.getElementById('ffPax');
    var nameEl = document.getElementById('ffName');
    var phoneEl = document.getElementById('ffPhone');
    var notesEl = document.getElementById('ffNotes');
    var feedbackEl = document.getElementById('flightsFormFeedback');
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var from = cleanText(fromEl.value);
      var to = cleanText(toEl.value);
      var tripType = cleanText(typeEl.value);
      var travelDate = cleanText(dateEl.value);
      var pax = cleanText(paxEl.value);
      var name = cleanText(nameEl.value);
      var phone = cleanText(phoneEl.value);
      var notes = cleanText(notesEl.value);

      var ok = true;
      setFieldError(fromEl, document.getElementById('ffFromErr'), '');
      setFieldError(toEl, document.getElementById('ffToErr'), '');
      setFieldError(nameEl, document.getElementById('ffNameErr'), '');
      setFieldError(phoneEl, document.getElementById('ffPhoneErr'), '');

      if (from.length < 2) { setFieldError(fromEl, document.getElementById('ffFromErr'), 'يرجى تحديد مدينة أو مطار المغادرة.'); ok = false; }
      if (to.length < 2) { setFieldError(toEl, document.getElementById('ffToErr'), 'يرجى تحديد وجهة الوصول المطلوبة.'); ok = false; }
      if (name.length < 2) { setFieldError(nameEl, document.getElementById('ffNameErr'), 'يرجى إدخال الاسم الكامل.'); ok = false; }
      if (!isValidPhone(phone)) { setFieldError(phoneEl, document.getElementById('ffPhoneErr'), 'يرجى إدخال رقم هاتف صحيح.'); ok = false; }

      if (!ok) {
        feedbackEl.className = 'form-feedback form-feedback--error is-visible';
        feedbackEl.textContent = 'يرجى تعبئة الحقول المطلوبة للبحث عن الرحلة المناسبة.';
        return;
      }

      var lines = [
        'السلام عليكم ورحمة الله وبركاته،',
        'طلب استفسار عن حجز تذكرة طيران — مكتب الكرم:',
        '• نوع الرحلة: ' + tripType,
        '• من: ' + from,
        '• إلى: ' + to,
        '• التاريخ المقترح: ' + (travelDate || 'مرن / غير محدد بعد'),
        '• عدد المسافرين: ' + pax,
        '• الاسم: ' + name,
        '• رقم الهاتف: ' + phone
      ];
      if (notes) lines.push('• ملاحظات (أوزان/ترانزيت/أطفال): ' + notes);

      dispatchWhatsApp(feedbackEl, lines.join('\n'), 'تم تجهيز طلب البحث عن تذكرة الطيران (' + from + ' ← ' + to + ').', submitBtn);
    });
  }

  /* 4. نموذج الحج والعمرة المخصص (service-hajj-umrah.html) */
  function initHajjUmrahForm() {
    var form = document.getElementById('hajjUmrahInquiryForm');
    if (!form) return;

    var progEl = document.getElementById('huProgram');
    var countEl = document.getElementById('huCount');
    var monthEl = document.getElementById('huMonth');
    var nameEl = document.getElementById('huName');
    var phoneEl = document.getElementById('huPhone');
    var notesEl = document.getElementById('huNotes');
    var feedbackEl = document.getElementById('huFormFeedback');
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var prog = cleanText(progEl.value);
      var count = cleanText(countEl.value);
      var month = cleanText(monthEl.value);
      var name = cleanText(nameEl.value);
      var phone = cleanText(phoneEl.value);
      var notes = cleanText(notesEl.value);

      var ok = true;
      setFieldError(nameEl, document.getElementById('huNameErr'), '');
      setFieldError(phoneEl, document.getElementById('huPhoneErr'), '');
      if (name.length < 2) { setFieldError(nameEl, document.getElementById('huNameErr'), 'يرجى إدخال الاسم الكامل.'); ok = false; }
      if (!isValidPhone(phone)) { setFieldError(phoneEl, document.getElementById('huPhoneErr'), 'يرجى إدخال رقم هاتف صحيح.'); ok = false; }

      if (!ok) {
        feedbackEl.className = 'form-feedback form-feedback--error is-visible';
        feedbackEl.textContent = 'يرجى إدخال الاسم ورقم الهاتف الصحيحين.';
        return;
      }

      var lines = [
        'السلام عليكم ورحمة الله وبركاته،',
        'استفسار رسمي عن برامج الحج والعمرة — مكتب الكرم:',
        '• نوع البرنامج: ' + prog,
        '• عدد الأفراد: ' + count,
        '• الفترة أو الموسم المقترح: ' + (month || 'أقرب موعد رسمي متاح'),
        '• الاسم: ' + name,
        '• رقم الهاتف: ' + phone
      ];
      if (notes) lines.push('• ملاحظات إضافية: ' + notes);

      dispatchWhatsApp(feedbackEl, lines.join('\n'), 'تم تجهيز استفسار (' + prog + ') لإرساله إلى فريق الحج والعمرة.', submitBtn);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initContactForm();
    initVisaForm();
    initFlightsForm();
    initHajjUmrahForm();
  });
})();
