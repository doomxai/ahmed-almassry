/* وصفات الموقع — كل وصفة عبارة عن كارت.
   عشان تضيف وصفة جديدة: ضيف كائن جديد في آخر المصفوفة دي وخلاص.
   الحقول:
     id        معرف ثابت بالحروف اللاتينية (بيستخدم في لينك الوصفة #id)
     title     اسم الوصفة
     brand     البراند اللي الوصفة نزلت عليه (فكرة / ريلزاوي / مصر اليوم)
     note      سطر صغير تحت العنوان (اختياري)
     image     لينك صورة/ثمبنيل الوصفة (اختياري — لو فاضي بيظهر غلاف بالاسم)
     ingredients  المقادير بالحرف زي ما هي في الفيديو
     steps     الخطوات بالترتيب (اختياري — لو فاضية مش بيظهر قسم الطريقة)
     videos    لينكات الفيديو: [{ label: 'فيسبوك', url: '...' }]
*/
window.RECIPES = [
  {
    id: 'cerelac-cake',
    title: 'كيكة السيريلاك',
    brand: 'فكرة',
    note: 'المقادير مكتوبة بالحرف زي ما هي في الفيديو.',
    image: '',
    ingredients: [
      '١ كوب سيريلاك',
      '٢ ملعقة كريم شانتيه (أو كريمة خفق)',
      '٦ قطع جبنة مثلثات أو كريم تشيز',
      'علبة قشطة',
      'باكيت كريم كراميل',
      'ظرف كريم شانتي (أو كريم ويبنج)',
      'بسكويت شاي أو بسكويت أولكر للتغميس',
      'سيريلاك للرش'
    ],
    steps: [],
    videos: [
      { label: 'فيسبوك', url: 'https://www.facebook.com/reel/4452653028317284' },
      { label: 'إنستجرام', url: 'https://www.instagram.com/reel/Dg9MhYyNJv0/' }
    ]
  }
];

(function () {
  'use strict';

  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function toArabic(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function buildCard(recipe, index) {
    var card = el('article', 'recipe');
    card.id = recipe.id;

    var cover = el('div', 'recipe-cover');
    if (recipe.image) {
      var img = document.createElement('img');
      img.src = recipe.image;
      img.alt = recipe.title;
      img.loading = 'lazy';
      cover.appendChild(img);
    } else {
      cover.classList.add('recipe-cover-plain');
      cover.appendChild(el('span', 'recipe-cover-label', 'وصفة'));
      cover.appendChild(el('span', 'recipe-cover-title', recipe.title));
    }
    card.appendChild(cover);

    var body = el('div', 'recipe-body');

    var head = el('div', 'recipe-head');
    head.appendChild(el('h3', null, recipe.title));
    if (recipe.brand) head.appendChild(el('span', 'recipe-tag', recipe.brand));
    body.appendChild(head);

    if (recipe.note) body.appendChild(el('p', 'recipe-note', recipe.note));

    if (recipe.ingredients && recipe.ingredients.length) {
      body.appendChild(el('h4', 'recipe-sub', 'المقادير'));
      var ul = el('ul', 'recipe-ingredients');
      recipe.ingredients.forEach(function (item) {
        ul.appendChild(el('li', null, item));
      });
      body.appendChild(ul);
    }

    if (recipe.steps && recipe.steps.length) {
      body.appendChild(el('h4', 'recipe-sub', 'الطريقة'));
      var ol = el('ol', 'recipe-steps');
      recipe.steps.forEach(function (step) {
        ol.appendChild(el('li', null, step));
      });
      body.appendChild(ol);
    }

    if (recipe.videos && recipe.videos.length) {
      var links = el('div', 'recipe-links');
      recipe.videos.forEach(function (video) {
        var a = document.createElement('a');
        a.href = video.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = 'الفيديو على ' + video.label;
        links.appendChild(a);
      });
      body.appendChild(links);
    }

    card.appendChild(body);
    return card;
  }

  function render() {
    var list = document.getElementById('recipes-list');
    var count = document.getElementById('recipes-count');
    if (!list) return;
    var recipes = window.RECIPES || [];
    list.textContent = '';
    recipes.forEach(function (recipe, i) { list.appendChild(buildCard(recipe, i)); });
    if (count) {
      count.textContent = recipes.length === 1
        ? 'وصفة واحدة لحد دلوقتي'
        : toArabic(recipes.length) + ' وصفات';
    }
    document.documentElement.classList.add('recipes-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
