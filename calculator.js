/* حاسبة السعر التقديري — أسعارها مأخوذة من باقات الموقع نفسها */
(function () {
  'use strict';

  var WHATSAPP = '201555695569';
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  function toArabic(value) {
    return String(value).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }

  function roundTo250(value) {
    return Math.round(value / 250) * 250;
  }

  var TYPES = {
    social: {
      unit: 'عدد البوستات في الشهر',
      word: 'بوست',
      min: 4, max: 40, start: 12,
      price: function (n) {
        if (n <= 12) return 7500;
        if (n <= 20) return 7500 + (n - 12) * 937.5;
        if (n <= 30) return 15000 + (n - 20) * 1000;
        return 25000 + (n - 30) * 1000;
      },
      note: function (n) {
        if (n <= 12) return 'ده سعر باقة بداية (١٢ بوست) بالظبط.';
        if (n <= 20) return 'بين باقة بداية ونمو. أقرب باقة جاهزة: نمو (٢٠ بوست) بـ ١٥٠٠٠ جنيه.';
        if (n <= 30) return 'بين باقة نمو وإدارة كاملة. أقرب باقة جاهزة: إدارة كاملة (٣٠ بوست) بـ ٢٥٠٠٠ جنيه.';
        return 'أكتر من باقة إدارة كاملة (٣٠ بوست) — السعر النهائي بنتفق عليه في مكالمة.';
      },
      message: function (n, price) {
        return 'عايز أعرف سعر إدارة حسابات السوشيال ميديا: ' + toArabic(n) + ' بوست في الشهر.\n' +
               'السعر التقديري من حاسبة الموقع: ' + toArabic(price) + ' جنيه في الشهر.';
      }
    },
    posts: {
      unit: 'عدد البوستات في الشهر',
      word: 'بوست',
      min: 4, max: 30, start: 12,
      price: function (n) {
        return n <= 12 ? 3000 : 3000 + (n - 12) * 250;
      },
      note: function (n) {
        if (n <= 12) return 'ده سعر باقة محتوى الصفحة (١٢ بوست) بالظبط.';
        return 'باقة محتوى الصفحة: ١٢ بوست بـ ٣٠٠٠ جنيه، وكل بوست زيادة بـ ٢٥٠ جنيه.';
      },
      message: function (n, price) {
        return 'عايز أعرف سعر كتابة محتوى (بوستات وكابشنات): ' + toArabic(n) + ' بوست في الشهر.\n' +
               'السعر التقديري من حاسبة الموقع: ' + toArabic(price) + ' جنيه في الشهر.';
      }
    },
    scripts: {
      unit: 'عدد السكريبتات في الشهر',
      word: 'سكريبت',
      min: 2, max: 16, start: 8,
      price: function (n) {
        return n <= 8 ? 3500 : 3500 + (n - 8) * 437.5;
      },
      note: function (n) {
        if (n <= 8) return 'ده سعر باقة سكريبتات الفيديو (٨ سكريبتات) بالظبط.';
        return 'باقة سكريبتات الفيديو: ٨ سكريبتات بـ ٣٥٠٠ جنيه، وكل سكريبت زيادة بـ ٤٣٧٫٥ جنيه.';
      },
      message: function (n, price) {
        return 'عايز أعرف سعر كتابة سكريبتات فيديو: ' + toArabic(n) + ' سكريبت في الشهر.\n' +
               'السعر التقديري من حاسبة الموقع: ' + toArabic(price) + ' جنيه في الشهر.';
      }
    },
    articles: {
      unit: 'عدد المقالات في الشهر',
      word: 'مقال',
      min: 1, max: 12, start: 4,
      price: function (n) {
        return n <= 4 ? 4500 : 4500 + (n - 4) * 1125;
      },
      note: function (n) {
        if (n <= 4) return 'ده سعر باقة محتوى عام (٤ مقالات) بالظبط.';
        return 'باقة محتوى عام: ٤ مقالات بـ ٤٥٠٠ جنيه، وكل مقال زيادة بـ ١١٢٥ جنيه.';
      },
      message: function (n, price) {
        return 'عايز أعرف سعر كتابة مقالات: ' + toArabic(n) + ' مقال في الشهر.\n' +
               'السعر التقديري من حاسبة الموقع: ' + toArabic(price) + ' جنيه في الشهر.';
      }
    }
  };

  function init(root) {
    var typeSelect = root.querySelector('[data-calc-type]');
    var range = root.querySelector('[data-calc-range]');
    var unitLabel = root.querySelector('[data-calc-unit]');
    var qtyLabel = root.querySelector('[data-calc-qty]');
    var minLabel = root.querySelector('[data-calc-min]');
    var maxLabel = root.querySelector('[data-calc-max]');
    var priceLabel = root.querySelector('[data-calc-price]');
    var packageLabel = root.querySelector('[data-calc-package]');
    var waLink = root.querySelector('[data-calc-wa]');
    if (!typeSelect || !range || !priceLabel) return;

    function current() {
      return TYPES[typeSelect.value] || TYPES.social;
    }

    function update() {
      var cfg = current();
      var n = parseInt(range.value, 10);
      if (isNaN(n)) n = cfg.start;
      n = Math.max(cfg.min, Math.min(cfg.max, n));
      var price = roundTo250(cfg.price(n));

      if (qtyLabel) qtyLabel.textContent = toArabic(n);
      priceLabel.textContent = toArabic(price);
      if (packageLabel) packageLabel.textContent = cfg.note(n);
      if (waLink) {
        waLink.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(cfg.message(n, price));
      }
    }

    function syncType() {
      var cfg = current();
      range.min = String(cfg.min);
      range.max = String(cfg.max);
      range.step = '1';
      if (unitLabel) unitLabel.textContent = cfg.unit;
      if (minLabel) minLabel.textContent = toArabic(cfg.min) + ' ' + cfg.word;
      if (maxLabel) maxLabel.textContent = toArabic(cfg.max) + ' ' + cfg.word;
    }

    function applyType() {
      syncType();
      range.value = String(current().start);
      update();
    }

    typeSelect.addEventListener('change', applyType);
    range.addEventListener('input', update);
    range.addEventListener('change', update);
    syncType();
    update();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-calc]'), init);
})();

/* حاسبة الميديا باينينج (المشاهدات) — سعر الألف مشاهدة قابل للتعديل من الصفحة */
(function () {
  'use strict';

  var WHATSAPP = '201555695569';
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  function toArabic(value) {
    return String(value).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }

  function fmt(num) {
    var parts = Math.round(num).toString().split('');
    var out = '';
    var count = 0;
    for (var i = parts.length - 1; i >= 0; i--) {
      out = parts[i] + out;
      count++;
      if (count % 3 === 0 && i > 0) out = '٬' + out;
    }
    return toArabic(out);
  }

  var NAMES = {
    tiktok: 'تيك توك',
    youtube: 'يوتيوب',
    instagram: 'إنستجرام',
    facebook: 'فيسبوك'
  };

  function init(root) {
    var rows = root.querySelectorAll('.media-row');
    var totalLabel = root.querySelector('[data-media-total]');
    var detailLabel = root.querySelector('[data-media-detail]');
    var waLink = root.querySelector('[data-media-wa]');
    if (!rows.length || !totalLabel) return;

    function read() {
      var out = [];
      for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var nameEl = row.querySelector('.media-name');
        var viewsEl = row.querySelector('[data-media-views]');
        var rateEl = row.querySelector('[data-media-rate]');
        var key = nameEl ? nameEl.textContent.trim() : '';
        var views = Math.max(0, parseInt(viewsEl && viewsEl.value, 10) || 0);
        var rate = Math.max(0, parseFloat(rateEl && rateEl.value) || 0);
        out.push({ name: key, views: views, rate: rate, cost: (views / 1000) * rate });
      }
      return out;
    }

    function update() {
      var data = read();
      var total = 0;
      var lines = [];
      for (var i = 0; i < data.length; i++) {
        var d = data[i];
        total += d.cost;
        if (d.views > 0) {
          lines.push(d.name + ': ' + fmt(d.views) + ' مشاهدة × ' + toArabic(d.rate) + ' جنيه للألف = ' + fmt(d.cost) + ' جنيه');
        }
      }
      totalLabel.textContent = fmt(total);
      if (detailLabel) {
        if (!lines.length) {
          detailLabel.textContent = 'اكتب عدد المشاهدات على المنصات اللي محتاجها.';
        } else {
          detailLabel.innerHTML = lines.join('<br>');
        }
      }
      if (waLink) {
        var msg = 'عايز أعرف تكلفة ميديا باينينج (مشاهدات):\n' + (lines.length ? lines.join('\n') : 'لسه مش محدّد الأرقام') +
                  '\n\nالتكلفة التقديرية من حاسبة الموقع: ' + fmt(total) + ' جنيه.';
        waLink.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
      }
    }

    for (var i = 0; i < rows.length; i++) {
      var inputs = rows[i].querySelectorAll('input');
      for (var j = 0; j < inputs.length; j++) {
        inputs[j].addEventListener('input', update);
        inputs[j].addEventListener('change', update);
      }
    }
    update();
  }

  var roots = document.querySelectorAll('[data-media-calc]');
  for (var k = 0; k < roots.length; k++) init(roots[k]);
})();
