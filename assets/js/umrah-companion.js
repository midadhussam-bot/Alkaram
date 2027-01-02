/* ==========================================================================
   دليل أداء العمرة التفاعلي V2 — رافقني في أداء العمرة + حفظ تلقائي + عدادات
   الطواف والسعي + شريط تقدم القراءة + فهرس ScrollSpy + تحكم بحجم الخط + طباعة PDF
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'alkaram_umrah_companion_v2';

  var STEPS = [
    {
      title: '1. الاستعداد والنية الصادقة',
      shortLabel: 'الاستعداد',
      desc: 'ابدأ رحلتك الإيمانية بإخلاص النية لله تعالى، والتوبة الصادقة، وردّ المظالم والحقوق، وتحرّي النفقة الحلال، ومراجعة أحكام العمرة الصحيحة قبل السفر.',
      instructions: [
        'الاغتسال وتقليم الأظافر والنظافة الشخصية قبل الإحرام.',
        'تحضير لباس الإحرام للرجل (إزار ورداء أبيضان نظيفان غير مخيطين).',
        'ترتدي المرأة لباسها الشرعي الساتر المعتاد دون نقاب أو قفازين حال الإحرام.'
      ],
      dhikrLabel: 'توجيه شرعي عند الإهلال',
      dhikr: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً.',
      source: 'متفق على مشروعية الإهلال بالنسك عند الميقات — صحيح البخاري ومسلم',
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Great_Mosque_of_Mecca1.jpg?width=960", caption: "المسجد الحرام",

      svg: '<svg viewBox="0 0 280 185" aria-label="رسم توضيحي للاستعداد"><rect x="8" y="8" width="264" height="169" rx="14" fill="#052416" stroke="#c59d47" stroke-opacity="0.45"/><path d="M140 32 C100 58 84 80 84 138 L196 138 C196 80 180 58 140 32 Z" fill="none" stroke="#d6b66a" stroke-width="2.2"/><circle cx="140" cy="92" r="24" fill="#11472f" stroke="#d6b66a" stroke-width="1.8"/><path d="M130 92 l7 7 l14 -15" fill="none" stroke="#fbf7ec" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="140" y="160" text-anchor="middle" fill="#e6d29c" font-size="11.5" font-family="Alexandria, sans-serif">إخلاص النية والتهيؤ للميقات</text></svg>'
    },
    {
      title: '2. الإحرام من الميقات',
      shortLabel: 'الإحرام',
      desc: 'عند الوصول إلى الميقات المكاني أو محاذاته في الطائرة (وميقات أهل الشام ومصر: الجحفة / رابغ)، تنوي الدخول في نسك العمرة وتُهلّ بالتلبية، وتجتنب محظورات الإحرام.',
      instructions: [
        'ينزع الرجل المخيط ويلبس الإزار والرداء، ويُسن التطيب في البدن قبل عقد النية (لا في ثياب الإحرام).',
        'في الطائرة: استعد قبل تنبيه الطاقم وأحرم عند محاذاة الميقات دون تجاوزه.',
        'اجتنب محظورات الإحرام: الطيب، قص الشعر والأظافر، تغطية الرأس للرجل، الجماع، الصيد.'
      ],
      dhikrLabel: 'لفظ التلبية الثابت',
      dhikr: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ.',
      source: 'متفق عليه: رواه البخاري (1549) ومسلم (1184)',
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Ihram_clothing_during_Hajj.jpg?width=960", caption: "ملابس الإحرام",

      svg: '<svg viewBox="0 0 280 185" aria-label="رسم توضيحي للميقات"><rect x="8" y="8" width="264" height="169" rx="14" fill="#052416" stroke="#c59d47" stroke-opacity="0.45"/><circle cx="140" cy="88" r="50" fill="none" stroke="#d6b66a" stroke-dasharray="5 4" stroke-width="1.8"/><rect x="126" y="74" width="28" height="28" fill="#11472f" stroke="#d6b66a" stroke-width="2"/><line x1="126" y1="82" x2="154" y2="82" stroke="#d6b66a" stroke-width="2.2"/><circle cx="92" cy="64" r="6" fill="#d6b66a"/><text x="64" y="54" fill="#fbf7ec" font-size="10.5" font-family="Alexandria, sans-serif">الجحفة</text><text x="140" y="160" text-anchor="middle" fill="#e6d29c" font-size="11.5" font-family="Alexandria, sans-serif">الإهلال بالعمرة قبل تجاوز الميقات</text></svg>'
    },
    {
      title: '3. مواصلة التلبية حتى بدء الطواف',
      shortLabel: 'التلبية',
      desc: 'يُكثر المعتمر من التلبية في طريقه إلى مكة المكرمة بخشوع وطمأنينة، ويرفع الرجل صوته بها من غير إيذاء، وتُسرّ المرأة بها، وتنقطع التلبية عند الشروع في الطواف.',
      instructions: [
        'جدّد الخشوع واستشعر عظمة التوجه إلى بيت الله الحرام.',
        'تأكد من وضوئك وطهارتك قبل التوجه إلى صحن المطاف.',
        'اقطع التلبية عند بداية الشوط الأول من الطواف.'
      ],
      dhikrLabel: 'التلبية المتواصلة',
      dhikr: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ.',
      source: 'ثبت عن ابن عمر وغيره قطع التلبية عند الشروع في الطواف',
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Kaaba_during_Hajj.jpg?width=960", caption: "المسجد الحرام، مقصد الملبّين",

      svg: '<svg viewBox="0 0 280 185" aria-label="رسم توضيحي للتوجه إلى مكة"><rect x="8" y="8" width="264" height="169" rx="14" fill="#052416" stroke="#c59d47" stroke-opacity="0.45"/><path d="M40 124 Q140 42 236 102" fill="none" stroke="#d6b66a" stroke-width="2.4" stroke-dasharray="6 4"/><circle cx="40" cy="124" r="5.5" fill="#7bb396"/><rect x="216" y="84" width="28" height="30" fill="#11472f" stroke="#d6b66a" stroke-width="2"/><line x1="216" y1="93" x2="244" y2="93" stroke="#d6b66a" stroke-width="2.4"/><text x="140" y="160" text-anchor="middle" fill="#e6d29c" font-size="11.5" font-family="Alexandria, sans-serif">التلبية في الطريق حتى بدء الطواف</text></svg>'
    },
    {
      title: '4. دخول المسجد الحرام',
      shortLabel: 'دخول الحرم',
      desc: 'ادخل المسجد الحرام بسكينة ووقار مقدّماً رجلك اليمنى، وصلّ على النبي صلى الله عليه وسلم وقل دعاء دخول المسجد الثابت في السنة.',
      instructions: [
        'قدّم الرجل اليمنى عند الدخول.',
        'احرص على الرفق والسكينة وعدم مزاحمة المصلين.',
        'توجّه إلى صحن المطاف؛ فتحية المسجد الحرام للمعتمر هي الطواف.'
      ],
      dhikrLabel: 'دعاء دخول المسجد',
      dhikr: 'بِسْمِ اللهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.',
      source: 'صحيح مسلم (713) وأبو داود والنسائي',
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Inside_Masjid_al-Haram.jpg?width=960", caption: "داخل المسجد الحرام",

      svg: '<svg viewBox="0 0 280 185" aria-label="رسم توضيحي لدخول المسجد الحرام"><rect x="8" y="8" width="264" height="169" rx="14" fill="#052416" stroke="#c59d47" stroke-opacity="0.45"/><path d="M92 140 L92 80 Q92 52 140 32 Q188 52 188 80 L188 140" fill="none" stroke="#d6b66a" stroke-width="2.5"/><path d="M108 140 L108 86 Q108 66 140 50 Q172 66 172 86 L172 140" fill="#11472f" fill-opacity="0.6" stroke="#c59d47" stroke-width="1.5"/><text x="140" y="160" text-anchor="middle" fill="#e6d29c" font-size="11.5" font-family="Alexandria, sans-serif">الدخول باليمنى بخشوع وسكينة</text></svg>'
    },
    {
      title: '5. الطواف حول الكعبة المشرفة (7 أشواط)',
      shortLabel: 'الطواف',
      counterType: 'tawaf',
      desc: 'ابدأ من محاذاة الحجر الأسود جاعلاً الكعبة عن يسارك (عكس عقارب الساعة)، وطُف سبعة أشواط كاملة خارج حجر إسماعيل. يُسن للرجل الاضطباع في الطواف كله، والرَّمَل في الأشواط الثلاثة الأولى.',
      instructions: [
        'أشر بيدك اليمنى إلى الحجر الأسود قائلاً «الله أكبر» عند بداية كل شوط دون مزاحمة.',
        'الطواف خارج حجر إسماعيل (الحطيم) لأن جزءاً منه من الكعبة.',
        'لا يوجد دعاء مخصص لكل شوط؛ ادعُ الله بما شئت، واحرص على الدعاء الثابت بين الركن اليماني والحجر الأسود.'
      ],
      dhikrLabel: 'بين الركن اليماني والحجر الأسود',
      dhikr: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
      source: 'سورة البقرة: 201 — رواه أبو داود (1892)',
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Masjid_al-Haram%2C_Tawaf_20092012_1130PM_%288008466944%29.jpg?width=960", caption: "الطواف حول الكعبة",

      svg: '<svg viewBox="0 0 280 185" aria-label="رسم توضيحي لاتجاه الطواف"><rect x="8" y="8" width="264" height="169" rx="14" fill="#052416" stroke="#c59d47" stroke-opacity="0.45"/><circle cx="140" cy="86" r="54" fill="none" stroke="#d6b66a" stroke-width="2" stroke-dasharray="6 3"/><polygon points="193,76 187,90 199,90" fill="#d6b66a"/><rect x="122" y="68" width="36" height="36" fill="#11472f" stroke="#d6b66a" stroke-width="2"/><line x1="122" y1="77" x2="158" y2="77" stroke="#d6b66a" stroke-width="2.4"/><path d="M122 62 A18 15 0 0 1 158 62" fill="none" stroke="#a0b8a4" stroke-width="2"/><circle cx="158" cy="104" r="4.5" fill="#d6b66a"/><text x="140" y="160" text-anchor="middle" fill="#e6d29c" font-size="11.5" font-family="Alexandria, sans-serif">7 أشواط عكس عقارب الساعة</text></svg>'
    },
    {
      title: '6. ركعتا الطواف وشرب ماء زمزم',
      shortLabel: 'ركعتا الطواف',
      desc: 'بعد إتمام الشوط السابع، يغطي الرجل كتفه الأيمن (ينهي الاضطباع)، ويصلي ركعتين خلف مقام إبراهيم إن تيسّر ذلك، وإلا ففي أي موضع من المسجد الحرام.',
      instructions: [
        'يُسن عند التوجه إلى المقام تلاوة: «وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى».',
        'يُسن قراءة سورة «الكافرون» في الركعة الأولى و«الإخلاص» في الثانية بعد الفاتحة.',
        'يُستحب بعد الصلاة شرب ماء زمزم والدعاء بما شاء من خيري الدنيا والآخرة.'
      ],
      dhikrLabel: 'الآية المأثورة عند التوجه إلى المقام',
      dhikr: 'وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى.',
      source: 'سورة البقرة: 125 — صحيح مسلم (1218)',
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Maqam_Ibrahim%2C_Makkah.jpg?width=960", caption: "مقام إبراهيم",

      svg: '<svg viewBox="0 0 280 185" aria-label="رسم توضيحي لمقام إبراهيم"><rect x="8" y="8" width="264" height="169" rx="14" fill="#052416" stroke="#c59d47" stroke-opacity="0.45"/><rect x="122" y="42" width="36" height="62" rx="18" fill="#11472f" stroke="#d6b66a" stroke-width="2"/><line x1="104" y1="108" x2="176" y2="108" stroke="#d6b66a" stroke-width="2"/><rect x="102" y="118" width="76" height="20" rx="5" fill="none" stroke="#a0b8a4" stroke-width="1.6"/><text x="140" y="160" text-anchor="middle" fill="#e6d29c" font-size="11.5" font-family="Alexandria, sans-serif">ركعتان خلف المقام أو بالمسجد</text></svg>'
    },
    {
      title: '7. السعي بين الصفا والمروة (7 أشواط)',
      shortLabel: 'السعي',
      counterType: 'sai',
      desc: 'اتجه إلى الصفا لبدء السعي؛ فالذهاب من الصفا إلى المروة شوط واحد، والرجوع من المروة إلى الصفا شوط ثانٍ، حتى تُتم سبعة أشواط تنتهي عند المروة.',
      instructions: [
        'عند دنوّك من الصفا في الشوط الأول فقط اقرأ آية الصفا والمروة ثم قل: «أبدأ بما بدأ الله به».',
        'استقبل القبلة على الصفا والمروة واذكر الله بالذكر المأثور ثلاث مرات وادعُ بينها.',
        'يُسن للرجال الإسراع (الهرولة) بين الميلين الأخضرين، وتمشي المرأة مشيها المعتاد.'
      ],
      dhikrLabel: 'الذكر الثابت على الصفا والمروة (ثلاثاً مع الدعاء بينها)',
      dhikr: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ.',
      source: 'صحيح مسلم (1218) من حديث جابر رضي الله عنه',
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Sa%27y_between_Safa_and_Marwa_01.jpg?width=960", caption: "السعي بين الصفا والمروة",

      svg: '<svg viewBox="0 0 280 185" aria-label="رسم توضيحي لمسار السعي"><rect x="8" y="8" width="264" height="169" rx="14" fill="#052416" stroke="#c59d47" stroke-opacity="0.45"/><circle cx="226" cy="86" r="20" fill="#11472f" stroke="#d6b66a" stroke-width="2"/><text x="226" y="90" text-anchor="middle" fill="#fbf7ec" font-size="10.5" font-family="Alexandria, sans-serif">الصفا</text><circle cx="54" cy="86" r="20" fill="#11472f" stroke="#d6b66a" stroke-width="2"/><text x="54" y="90" text-anchor="middle" fill="#fbf7ec" font-size="10.5" font-family="Alexandria, sans-serif">المروة</text><rect x="116" y="58" width="48" height="56" rx="6" fill="#297352" fill-opacity="0.4" stroke="#7bb396" stroke-dasharray="3 2"/><line x1="200" y1="76" x2="80" y2="76" stroke="#d6b66a" stroke-width="2.2"/><polyline points="88,71 79,76 88,81" fill="none" stroke="#d6b66a" stroke-width="2.2"/><line x1="80" y1="96" x2="200" y2="96" stroke="#a0b8a4" stroke-width="2.2"/><polyline points="192,91 201,96 192,101" fill="none" stroke="#a0b8a4" stroke-width="2.2"/><text x="140" y="160" text-anchor="middle" fill="#e6d29c" font-size="11.5" font-family="Alexandria, sans-serif">7 أشواط: البداية بالصفا والختام بالمروة</text></svg>'
    },
    {
      title: '8. الحلق أو التقصير وإتمام العمرة',
      shortLabel: 'التحلل',
      desc: 'بعد إتمام الشوط السابع عند المروة، يحلق الرجل رأسه (وهو الأفضل) أو يقصّر من جميع شعر رأسه، وتأخذ المرأة من أطراف شعرها قدر أُنملة (نحو 1–2 سم)، وبذلك تتحلل وتتم عمرتك بحمد الله.',
      instructions: [
        'للرجل: الحلق أفضل لدعاء النبي صلى الله عليه وسلم للمحلّقين ثلاثاً وللمقصرين مرة.',
        'إن اختار الرجل التقصير فليعمّ جميع نواحي الرأس خروجاً من الخلاف الفقهي.',
        'للمرأة: تقص من أطراف شعرها قدر أُنملة فقط ولا تحلق.'
      ],
      dhikrLabel: 'ختاماً',
      dhikr: 'تقبّل الله عمرتك وسعيك، وجعلها عمرةً مبرورةً وسعياً مشكوراً وذنباً مغفوراً.',
      source: 'فضل الحلق والتقصير في الصحيحين (البخاري 1727، مسلم 1301)',
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Marwah.JPG?width=960", caption: "المروة، حيث ينتهي السعي",

      svg: '<svg viewBox="0 0 280 185" aria-label="رسم توضيحي لإتمام العمرة"><rect x="8" y="8" width="264" height="169" rx="14" fill="#052416" stroke="#c59d47" stroke-opacity="0.45"/><circle cx="140" cy="84" r="36" fill="#11472f" stroke="#d6b66a" stroke-width="2.5"/><path d="M123 84 l12 12 l23 -25" fill="none" stroke="#e6d29c" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><text x="140" y="160" text-anchor="middle" fill="#e6d29c" font-size="11.5" font-family="Alexandria, sans-serif">التحلل التام وإتمام مناسك العمرة</text></svg>'
    }
  ];

  var state = { stepIdx: 0, tawafCount: 0, saiCount: 0 };

  function loadState() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && typeof saved.stepIdx === 'number') {
        state.stepIdx = Math.max(0, Math.min(STEPS.length - 1, saved.stepIdx));
        state.tawafCount = Math.max(0, Math.min(7, saved.tawafCount || 0));
        state.saiCount = Math.max(0, Math.min(7, saved.saiCount || 0));
      }
    } catch (e) {}
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function buildLapPips(count) {
    var html = '<div class="lap-pips" aria-hidden="true">';
    for (var i = 1; i <= 7; i++) {
      html += '<div class="lap-pip' + (i <= count ? ' is-filled' : '') + '">' + i + '</div>';
    }
    return html + '</div>';
  }

  function renderCompanion() {
    var root = document.getElementById('umrahCompanionRoot');
    if (!root) return;

    var step = STEPS[state.stepIdx];
    var esc = window.AlKaramUI.escapeHtml;
    var checkIcon = window.AlKaramUI.icons.check;
    var pct = Math.round(((state.stepIdx + 1) / STEPS.length) * 100);

    var dotsHtml = STEPS.map(function (s, i) {
      var cls = i === state.stepIdx ? ' is-current' : (i < state.stepIdx ? ' is-done' : '');
      return '<button type="button" class="step-dot' + cls + '" data-jump-step="' + i + '">' + (i + 1) + '. ' + esc(s.shortLabel) + '</button>';
    }).join('');

    var listHtml = step.instructions.map(function (line) {
      return '<li>' + checkIcon + '<span>' + esc(line) + '</span></li>';
    }).join('');

    var counterHtml = '';
    if (step.counterType === 'tawaf') {
      var tHint = state.tawafCount === 0
        ? 'اضغط «+ شوط» عند كل مرور بالحجر الأسود (يُحفظ العدّ تلقائياً على جهازك).'
        : (state.tawafCount <= 3
          ? 'الشوط ' + state.tawafCount + ' من 7 — يُسن للرجل الرَّمَل في الأشواط الثلاثة الأولى.'
          : (state.tawafCount < 7
            ? 'الشوط ' + state.tawafCount + ' من 7 — امشِ بسكينة وطمأنينة وادعُ بما شئت.'
            : 'أتممت بحمد الله 7 أشواط كاملة! انتقل الآن إلى ركعتي الطواف.'));
      counterHtml =
        '<div class="companion-counter">' +
          '<div class="companion-counter__top">' +
            '<div>' +
              '<div style="font-size:0.8rem;color:var(--emerald-700);font-weight:700;">عدّاد الطواف التفاعلي (حفظ تلقائي)</div>' +
              '<div class="companion-counter__num">' + state.tawafCount + ' / 7 أشواط</div>' +
            '</div>' +
            '<div class="cluster">' +
              '<button type="button" class="btn btn--primary btn--sm" id="btnIncTawaf"' + (state.tawafCount >= 7 ? ' disabled' : '') + '>+ شوط</button>' +
              '<button type="button" class="btn btn--subtle btn--sm" id="btnDecTawaf"' + (state.tawafCount <= 0 ? ' disabled' : '') + ' aria-label="تراجع شوط">−1</button>' +
              '<button type="button" class="btn btn--subtle btn--sm" id="btnResetTawaf">تصفير</button>' +
            '</div>' +
          '</div>' +
          buildLapPips(state.tawafCount) +
          '<div style="font-size:0.85rem;color:var(--charcoal-700);">' + esc(tHint) + '</div>' +
        '</div>';
    } else if (step.counterType === 'sai') {
      var sHint = state.saiCount === 0
        ? 'ابدأ من جبل الصفا متجهاً إلى المروة (يُحفظ العدّ تلقائياً على جهازك).'
        : (state.saiCount < 7
          ? (state.saiCount % 2 === 1
            ? 'أنهيت الشوط ' + state.saiCount + ' عند المروة — اتجه الآن من المروة إلى الصفا.'
            : 'أنهيت الشوط ' + state.saiCount + ' عند الصفا — اتجه الآن من الصفا إلى المروة.')
          : 'أتممت بحمد الله 7 أشواط عند المروة! انتقل الآن إلى الحلق أو التقصير.');
      counterHtml =
        '<div class="companion-counter">' +
          '<div class="companion-counter__top">' +
            '<div>' +
              '<div style="font-size:0.8rem;color:var(--emerald-700);font-weight:700;">عدّاد السعي التفاعلي (حفظ تلقائي)</div>' +
              '<div class="companion-counter__num">' + state.saiCount + ' / 7 أشواط</div>' +
            '</div>' +
            '<div class="cluster">' +
              '<button type="button" class="btn btn--primary btn--sm" id="btnIncSai"' + (state.saiCount >= 7 ? ' disabled' : '') + '>+ شوط</button>' +
              '<button type="button" class="btn btn--subtle btn--sm" id="btnDecSai"' + (state.saiCount <= 0 ? ' disabled' : '') + ' aria-label="تراجع شوط">−1</button>' +
              '<button type="button" class="btn btn--subtle btn--sm" id="btnResetSai">تصفير</button>' +
            '</div>' +
          '</div>' +
          buildLapPips(state.saiCount) +
          '<div style="font-size:0.85rem;color:var(--charcoal-700);">' + esc(sHint) + '</div>' +
        '</div>';
    }

    root.innerHTML =
      '<div class="companion-head">' +
        '<div>' +
          '<span class="eyebrow" style="margin-bottom:0.35rem;">تجربة تفاعلية مرافقة</span>' +
          '<h2 style="margin-bottom:0.15rem;font-size:1.5rem;">رافقني في أداء العمرة</h2>' +
        '</div>' +
        '<div style="font-family:var(--font-heading);font-size:0.9rem;color:var(--emerald-800);font-weight:700;">الخطوة ' + (state.stepIdx + 1) + ' من ' + STEPS.length + ' (' + pct + '%)</div>' +
      '</div>' +
      '<div class="companion-progress-track" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="تقدم خطوات العمرة">' +
        '<div class="companion-progress-fill" style="width:' + pct + '%;"></div>' +
      '</div>' +
      '<div class="companion-steps-dots">' + dotsHtml + '</div>' +
      '<div class="companion-stage">' +
        '<div>' +
          '<h3 style="margin-bottom:0.65rem;color:var(--emerald-900);">' + esc(step.title) + '</h3>' +
          '<p>' + esc(step.desc) + '</p>' +
          '<ul class="check-list">' + listHtml + '</ul>' +
          '<div class="dua-card">' +
            '<div class="cluster cluster--between" style="margin-bottom:0.4rem;">' +
              '<span class="dua-card__label mb-0">' + esc(step.dhikrLabel) + '</span>' +
              '<button type="button" class="btn btn--subtle btn--sm" id="btnCopyDhikr" style="min-height:34px;padding:0.25rem 0.7rem;font-size:0.78rem;">نسخ الذكر</button>' +
            '</div>' +
            '<p class="dua-card__text">' + esc(step.dhikr) + '</p>' +
            '<p class="dua-card__source">المصدر: ' + esc(step.source) + '</p>' +
          '</div>' +
          counterHtml +
        '</div>' +
        '<div class="companion-media"><figure class="companion-photo"><img src="' + step.photo + '" alt="' + step.caption + '" loading="lazy"><figcaption>' + step.caption + '</figcaption></figure>' + (/الطواف|السعي/.test(step.svg.slice(0,90)) ? '<div class="companion-visual">' + step.svg + '</div>' : '') + '</div>' +
      '</div>' +
      '<div class="companion-nav">' +
        '<div class="cluster">' +
          '<button type="button" class="btn btn--subtle" id="btnCompPrev"' + (state.stepIdx === 0 ? ' disabled' : '') + '>الخطوة السابقة</button>' +
          '<button type="button" class="btn btn--primary" id="btnCompNext"' + (state.stepIdx === STEPS.length - 1 ? ' disabled' : '') + '>الخطوة التالية</button>' +
        '</div>' +
        '<button type="button" class="btn btn--outline btn--sm" id="btnCompReset">إعادة الخطوات والعدادات</button>' +
      '</div>';

    root.querySelectorAll('[data-jump-step]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.stepIdx = parseInt(b.getAttribute('data-jump-step'), 10);
        saveState();
        renderCompanion();
      });
    });

    var prevBtn = document.getElementById('btnCompPrev');
    var nextBtn = document.getElementById('btnCompNext');
    var resetBtn = document.getElementById('btnCompReset');
    var copyBtn = document.getElementById('btnCopyDhikr');

    if (prevBtn) prevBtn.addEventListener('click', function () { if (state.stepIdx > 0) { state.stepIdx--; saveState(); renderCompanion(); } });
    if (nextBtn) nextBtn.addEventListener('click', function () { if (state.stepIdx < STEPS.length - 1) { state.stepIdx++; saveState(); renderCompanion(); } });
    if (resetBtn) resetBtn.addEventListener('click', function () {
      state = { stepIdx: 0, tawafCount: 0, saiCount: 0 };
      saveState();
      renderCompanion();
      window.AlKaramUI.showToast('تمت إعادة خطوات المرافقة والعدادات من البداية');
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        window.AlKaramUI.copyToClipboard(step.dhikr, 'تم نسخ الذكر إلى الحافظة');
      });
    }

    var incT = document.getElementById('btnIncTawaf');
    var decT = document.getElementById('btnDecTawaf');
    var rstT = document.getElementById('btnResetTawaf');
    if (incT) incT.addEventListener('click', function () { if (state.tawafCount < 7) { state.tawafCount++; saveState(); renderCompanion(); } });
    if (decT) decT.addEventListener('click', function () { if (state.tawafCount > 0) { state.tawafCount--; saveState(); renderCompanion(); } });
    if (rstT) rstT.addEventListener('click', function () { state.tawafCount = 0; saveState(); renderCompanion(); });

    var incS = document.getElementById('btnIncSai');
    var decS = document.getElementById('btnDecSai');
    var rstS = document.getElementById('btnResetSai');
    if (incS) incS.addEventListener('click', function () { if (state.saiCount < 7) { state.saiCount++; saveState(); renderCompanion(); } });
    if (decS) decS.addEventListener('click', function () { if (state.saiCount > 0) { state.saiCount--; saveState(); renderCompanion(); } });
    if (rstS) rstS.addEventListener('click', function () { state.saiCount = 0; saveState(); renderCompanion(); });
  }

  /* شريط تقدم القراءة + ScrollSpy للفهرس الجانبي + التحكم بحجم الخط */
  function initReaderEnhancements() {
    var progressBar = document.getElementById('readingProgressBar');
    var prose = document.getElementById('guideProseRoot');
    var tocLinks = document.querySelectorAll('.guide-toc__list a[href^="#"]');

    if (progressBar) {
      window.addEventListener('scroll', function () {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        progressBar.style.width = pct + '%';
      }, { passive: true });
    }

    if (tocLinks.length && 'IntersectionObserver' in window) {
      var sections = [];
      tocLinks.forEach(function (link) {
        var target = document.querySelector(link.getAttribute('href'));
        if (target) sections.push({ id: target.id, el: target, link: link });
      });

      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            tocLinks.forEach(function (l) { l.classList.remove('is-active'); });
            var match = sections.find(function (s) { return s.id === entry.target.id; });
            if (match) match.link.classList.add('is-active');
          }
        });
      }, { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 });

      sections.forEach(function (s) { io.observe(s.el); });
    }

    if (prose) {
      var fontBtns = document.querySelectorAll('[data-font-size]');
      fontBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var sz = btn.getAttribute('data-font-size');
          prose.classList.remove('font-sm', 'font-lg');
          if (sz === 'sm') prose.classList.add('font-sm');
          if (sz === 'lg') prose.classList.add('font-lg');
          fontBtns.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadState();
    renderCompanion();
    initReaderEnhancements();
    document.querySelectorAll('[data-print-guide]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.print(); });
    });
  });
})();
