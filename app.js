/* Автотехцентр LEVEL — демо-концепт. Интерактивный прайс + запись. */
(function () {
  'use strict';

  /* Данные из официального Instagram @auto_level_by (прайс, BYN).
     from: true — цена начинается с "от". */
  var PRICE = {
    sedan: {
      label: 'Легковые',
      items: [
        { id: 'tech-wash', cat: 'complex', name: 'Тех смыв (без моющих средств)', p: 10, from: false, main: true },
        { id: 'express-1', cat: 'complex', name: 'Экспресс-1 (высокое давление, моющее средство)', p: 12, from: false, main: true },
        { id: 'express-2', cat: 'complex', name: 'Экспресс-2 (высокое давление, ручная мойка, проёмы, сушка)', p: 25, from: false, main: true },
        { id: 'wash-3', cat: 'complex', name: 'Мойка трёхфазная (ручная мойка, шампунь, проёмы, коврики, воск, сушка)', p: 40, from: false, main: true },
        { id: 'wash-lux', cat: 'complex', name: 'Мойка Люкс (трёхфазная + пылесос, стёкла, обработка пластика)', p: 60, from: false, main: true },
        { id: 'wash-level', cat: 'complex', name: 'Мойка LEVEL', p: 100, from: false, hit: true, main: true },
        { id: 'tar', cat: 'body', name: 'Удаление битума и металлических вкраплений (1 элемент)', p: 15, from: false },
        { id: 'wax', cat: 'body', name: 'Твёрдый воск', p: 50, from: true, main: true },
        { id: 'water-stone', cat: 'body', name: 'Удаление водного камня', p: 20, from: true },
        { id: 'antiraine', cat: 'body', name: 'Антидождь передняя полусфера', p: 40, from: false },
        { id: 'vacuum', cat: 'interior', name: 'Пылесос', p: 10, from: false },
        { id: 'vacuum-trunk', cat: 'interior', name: 'Пылесос багажника', p: 5, from: false },
        { id: 'glass', cat: 'interior', name: 'Стёкла', p: 10, from: false },
        { id: 'plastic', cat: 'interior', name: 'Обработка пластика салона', p: 10, from: false },
        { id: 'seat-leather', cat: 'interior', name: 'Чистка сидений кожа (1 шт.)', p: 15, from: false },
        { id: 'seat-fabric', cat: 'interior', name: 'Чистка сидений ткань (1 шт.)', p: 20, from: false },
        { id: 'door-card', cat: 'interior', name: 'Чистка дверных карт (1 шт.)', p: 15, from: false },
        { id: 'leather-cond', cat: 'interior', name: 'Обработка кожи кондиционером', p: 15, from: true },
        { id: 'carpet', cat: 'interior', name: 'Чистка ковролина', p: 50, from: true },
        { id: 'mats', cat: 'interior', name: 'Коврики мойка/пылесос', p: 5, from: false },
        { id: 'trunk', cat: 'interior', name: 'Чистка багажника', p: 30, from: true },
        { id: 'ceiling', cat: 'interior', name: 'Чистка потолка', p: 50, from: true },
        { id: 'smell', cat: 'interior', name: 'Запах в салон', p: 5, from: false },
        { id: 'engine', cat: 'tech', name: 'Мойка двигателя (моющее средство, горячая вода)', p: 20, from: true },
        { id: 'engine-cons', cat: 'tech', name: 'Мойка двигателя и подкапотного (горячая вода, диэлектрик, консервация)', p: 25, from: true, main: true },
        { id: 'tires', cat: 'tech', name: 'Чернение шин', p: 10, from: false },
        { id: 'rims', cat: 'tech', name: 'Чистка дисков (1 шт.)', p: 5, from: true },
        { id: 'dry-clean', cat: 'tech', name: 'Химчистка салона', p: 300, from: true, main: true },
        { id: 'underbody', cat: 'tech', name: 'Мойка днища на подъёмнике', p: 60, from: true, main: true },
        { id: 'underbody-wheels', cat: 'tech', name: 'Мойка днища со снятием колёс', p: 80, from: true }
      ]
    },
    crossover: {
      label: 'Кроссоверы',
      items: [
        { id: 'tech-wash', cat: 'complex', name: 'Тех смыв (без моющих средств)', p: 10, from: true, main: true },
        { id: 'express-1', cat: 'complex', name: 'Экспресс-1 (высокое давление, моющее средство)', p: 13, from: false, main: true },
        { id: 'express-2', cat: 'complex', name: 'Экспресс-2 (высокое давление, ручная мойка, проёмы, сушка)', p: 30, from: false, main: true },
        { id: 'wash-3', cat: 'complex', name: 'Мойка трёхфазная (ручная мойка, шампунь, проёмы, коврики, воск, сушка)', p: 50, from: false, main: true },
        { id: 'wash-lux', cat: 'complex', name: 'Мойка Люкс (трёхфазная + пылесос, стёкла, обработка пластика)', p: 80, from: false, main: true },
        { id: 'wash-level', cat: 'complex', name: 'Мойка LEVEL', p: 125, from: false, hit: true, main: true },
        { id: 'tar', cat: 'body', name: 'Удаление битума и металлических вкраплений (1 элемент)', p: 15, from: false },
        { id: 'wax', cat: 'body', name: 'Твёрдый воск', p: 60, from: true, main: true },
        { id: 'water-stone', cat: 'body', name: 'Удаление водного камня', p: 30, from: true },
        { id: 'antiraine', cat: 'body', name: 'Антидождь передняя полусфера', p: 40, from: false },
        { id: 'vacuum', cat: 'interior', name: 'Пылесос', p: 10, from: false },
        { id: 'vacuum-trunk', cat: 'interior', name: 'Пылесос багажника', p: 5, from: false },
        { id: 'glass', cat: 'interior', name: 'Стёкла', p: 10, from: false },
        { id: 'plastic', cat: 'interior', name: 'Обработка пластика салона', p: 10, from: false },
        { id: 'seat-leather', cat: 'interior', name: 'Чистка сидений кожа (1 шт.)', p: 15, from: false },
        { id: 'seat-fabric', cat: 'interior', name: 'Чистка сидений ткань (1 шт.)', p: 20, from: false },
        { id: 'door-card', cat: 'interior', name: 'Чистка дверных карт (1 шт.)', p: 16, from: false },
        { id: 'leather-cond', cat: 'interior', name: 'Обработка кожи кондиционером', p: 15, from: true },
        { id: 'carpet', cat: 'interior', name: 'Чистка ковролина', p: 55, from: true },
        { id: 'mats', cat: 'interior', name: 'Коврики мойка/пылесос', p: 6, from: false },
        { id: 'trunk', cat: 'interior', name: 'Чистка багажника', p: 40, from: true },
        { id: 'ceiling', cat: 'interior', name: 'Чистка потолка', p: 60, from: true },
        { id: 'smell', cat: 'interior', name: 'Запах в салон', p: 5, from: false },
        { id: 'engine', cat: 'tech', name: 'Мойка двигателя (моющее средство, горячая вода)', p: 30, from: true },
        { id: 'engine-cons', cat: 'tech', name: 'Мойка двигателя и подкапотного (горячая вода, диэлектрик, консервация)', p: 30, from: true, main: true },
        { id: 'tires', cat: 'tech', name: 'Чернение шин', p: 10, from: false },
        { id: 'rims', cat: 'tech', name: 'Чистка дисков (1 шт.)', p: 5, from: true },
        { id: 'dry-clean', cat: 'tech', name: 'Химчистка салона', p: 350, from: true, main: true },
        { id: 'underbody', cat: 'tech', name: 'Мойка днища на подъёмнике', p: 70, from: true, main: true },
        { id: 'underbody-wheels', cat: 'tech', name: 'Мойка днища со снятием колёс', p: 90, from: true }
      ]
    },
    suv: {
      label: 'Внедорожники',
      items: [
        { id: 'tech-wash', cat: 'complex', name: 'Тех смыв (без моющих средств)', p: 15, from: false, main: true },
        { id: 'express-1', cat: 'complex', name: 'Экспресс-1 (высокое давление, моющее средство)', p: 15, from: false, main: true },
        { id: 'express-2', cat: 'complex', name: 'Экспресс-2 (высокое давление, ручная мойка, проёмы, сушка)', p: 35, from: false, main: true },
        { id: 'wash-3', cat: 'complex', name: 'Мойка трёхфазная (ручная мойка, шампунь, проёмы, коврики, воск, сушка)', p: 60, from: false, main: true },
        { id: 'wash-lux', cat: 'complex', name: 'Мойка Люкс (трёхфазная + пылесос, стёкла, обработка пластика)', p: 100, from: false, main: true },
        { id: 'wash-level', cat: 'complex', name: 'Мойка LEVEL', p: 150, from: false, hit: true, main: true },
        { id: 'tar', cat: 'body', name: 'Удаление битума и металлических вкраплений (1 элемент)', p: 20, from: false },
        { id: 'wax', cat: 'body', name: 'Твёрдый воск', p: 70, from: true, main: true },
        { id: 'water-stone', cat: 'body', name: 'Удаление водного камня', p: 40, from: true },
        { id: 'antiraine', cat: 'body', name: 'Антидождь передняя полусфера', p: 40, from: false },
        { id: 'vacuum', cat: 'interior', name: 'Пылесос', p: 15, from: false },
        { id: 'vacuum-trunk', cat: 'interior', name: 'Пылесос багажника', p: 5, from: false },
        { id: 'glass', cat: 'interior', name: 'Стёкла', p: 15, from: false },
        { id: 'plastic', cat: 'interior', name: 'Обработка пластика салона', p: 15, from: false },
        { id: 'seat-leather', cat: 'interior', name: 'Чистка сидений кожа (1 шт.)', p: 15, from: false },
        { id: 'seat-fabric', cat: 'interior', name: 'Чистка сидений ткань (1 шт.)', p: 20, from: false },
        { id: 'door-card', cat: 'interior', name: 'Чистка дверных карт (1 шт.)', p: 17, from: false },
        { id: 'leather-cond', cat: 'interior', name: 'Обработка кожи кондиционером', p: 15, from: true },
        { id: 'carpet', cat: 'interior', name: 'Чистка ковролина', p: 60, from: true },
        { id: 'mats', cat: 'interior', name: 'Коврики мойка/пылесос', p: 7, from: false },
        { id: 'trunk', cat: 'interior', name: 'Чистка багажника', p: 50, from: true },
        { id: 'ceiling', cat: 'interior', name: 'Чистка потолка', p: 70, from: true },
        { id: 'smell', cat: 'interior', name: 'Запах в салон', p: 5, from: false },
        { id: 'engine', cat: 'tech', name: 'Мойка двигателя (моющее средство, горячая вода)', p: 40, from: true },
        { id: 'engine-cons', cat: 'tech', name: 'Мойка двигателя и подкапотного (горячая вода, диэлектрик, консервация)', p: 35, from: true, main: true },
        { id: 'tires', cat: 'tech', name: 'Чернение шин', p: 10, from: false },
        { id: 'rims', cat: 'tech', name: 'Чистка дисков (1 шт.)', p: 5, from: true },
        { id: 'dry-clean', cat: 'tech', name: 'Химчистка салона', p: 400, from: true, main: true },
        { id: 'underbody', cat: 'tech', name: 'Мойка днища на подъёмнике', p: 80, from: true, main: true },
        { id: 'underbody-wheels', cat: 'tech', name: 'Мойка днища со снятием колёс', p: 100, from: true }
      ]
    },
    minibus: {
      label: 'Микроавтобусы',
      items: [
        { id: 'tech-wash', cat: 'complex', name: 'Тех смыв (без моющих средств)', p: 15, from: true, main: true },
        { id: 'express-1', cat: 'complex', name: 'Экспресс-1 (высокое давление, моющее средство)', p: 20, from: true, main: true },
        { id: 'express-2', cat: 'complex', name: 'Экспресс-2 (высокое давление, ручная мойка, проёмы, сушка)', p: 40, from: true, main: true },
        { id: 'wash-3', cat: 'complex', name: 'Мойка трёхфазная (ручная мойка, шампунь, проёмы, коврики, воск, сушка)', p: 70, from: true, main: true },
        { id: 'wash-lux', cat: 'complex', name: 'Мойка Люкс (трёхфазная + пылесос, стёкла, обработка пластика)', p: 120, from: true, main: true },
        { id: 'wash-level', cat: 'complex', name: 'Мойка LEVEL', p: 170, from: false, hit: true, main: true },
        { id: 'tar', cat: 'body', name: 'Удаление битума и металлических вкраплений (1 элемент)', p: 25, from: true },
        { id: 'wax', cat: 'body', name: 'Твёрдый воск', p: 80, from: true, main: true },
        { id: 'water-stone', cat: 'body', name: 'Удаление водного камня', p: 30, from: true },
        { id: 'antiraine', cat: 'body', name: 'Антидождь передняя полусфера', p: 40, from: true },
        { id: 'vacuum', cat: 'interior', name: 'Пылесос', p: 15, from: true },
        { id: 'vacuum-trunk', cat: 'interior', name: 'Пылесос багажника', p: 5, from: true },
        { id: 'glass', cat: 'interior', name: 'Стёкла', p: 10, from: true },
        { id: 'plastic', cat: 'interior', name: 'Обработка пластика салона', p: 15, from: true },
        { id: 'seat-leather', cat: 'interior', name: 'Чистка сидений кожа (1 шт.)', p: 15, from: false },
        { id: 'seat-fabric', cat: 'interior', name: 'Чистка сидений ткань (1 шт.)', p: 20, from: false },
        { id: 'door-card', cat: 'interior', name: 'Чистка дверных карт (1 шт.)', p: 20, from: false },
        { id: 'leather-cond', cat: 'interior', name: 'Обработка кожи кондиционером', p: 20, from: true },
        { id: 'carpet', cat: 'interior', name: 'Чистка ковролина', p: 50, from: true },
        { id: 'mats', cat: 'interior', name: 'Коврики мойка/пылесос', p: 8, from: false },
        { id: 'trunk', cat: 'interior', name: 'Чистка багажника', p: 30, from: true },
        { id: 'ceiling', cat: 'interior', name: 'Чистка потолка', p: 30, from: true },
        { id: 'smell', cat: 'interior', name: 'Запах в салон', p: 5, from: false },
        { id: 'engine', cat: 'tech', name: 'Мойка двигателя (моющее средство, горячая вода)', p: 40, from: true },
        { id: 'engine-cons', cat: 'tech', name: 'Мойка двигателя и подкапотного (горячая вода, диэлектрик, консервация)', p: 40, from: true, main: true },
        { id: 'tires', cat: 'tech', name: 'Чернение шин', p: 10, from: false },
        { id: 'rims', cat: 'tech', name: 'Чистка дисков (1 шт.)', p: 10, from: true },
        { id: 'dry-clean', cat: 'tech', name: 'Химчистка салона', p: 400, from: true, main: true },
        { id: 'underbody', cat: 'tech', name: 'Мойка днища на подъёмнике', p: 100, from: true, main: true },
        { id: 'underbody-wheels', cat: 'tech', name: 'Мойка днища со снятием колёс', p: 120, from: true }
      ]
    }
  };

  var CATS = [
    { id: 'complex', title: 'Комплексы мойки' },
    { id: 'body', title: 'Защита кузова' },
    { id: 'interior', title: 'Уход за салоном' },
    { id: 'tech', title: 'Двигатель, диски и днище' }
  ];

  var state = {
    cls: 'sedan',
    expanded: false,
    dir: 'aqua',      // 'aqua' | 'repair'
    repairName: '',   // выбранная услуга авторемонта
    picked: []        // [{key, name, price, from}] — только услуги Аква-зоны
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- render ---------- */
  function priceLabel(item) {
    return (item.from ? '<small>от</small>' : '') + item.p + ' <small>BYN</small>';
  }

  function renderPrice() {
    var data = PRICE[state.cls];
    var host = $('#priceGroups');
    if (!host) return;
    var html = '';

    CATS.forEach(function (cat) {
      var items = data.items.filter(function (it) {
        return it.cat === cat.id && (state.expanded || it.main);
      });
      if (!items.length) return;

      html += '<div class="price-group" data-cat="' + cat.id + '">';
      html += '<div class="price-group-head"><h3>' + cat.title + '</h3><span>' + items.length + ' поз.</span></div>';
      items.forEach(function (it) {
        var key = state.cls + ':' + it.id;
        var picked = state.picked.some(function (p) { return p.key === key; });
        html += '<button class="service-row' + (picked ? ' is-picked' : '') + '" type="button"' +
          ' data-key="' + key + '" data-id="' + it.id + '" data-name="' + it.name.replace(/"/g, '&quot;') + '"' +
          ' data-price="' + it.p + '" data-from="' + (it.from ? '1' : '0') + '">' +
          '<span class="service-name">' + it.name + (it.hit ? '<span class="hit">ХИТ</span>' : '') + '</span>' +
          '<span class="service-price">' + priceLabel(it) + '</span>' +
          '<span class="service-pick" aria-hidden="true">' + (picked ? '✓' : '+') + '</span>' +
          '</button>';
      });
      html += '</div>';
    });

    host.innerHTML = html;

    var btn = $('#expandPrice');
    if (btn) {
      btn.setAttribute('aria-expanded', state.expanded ? 'true' : 'false');
      $('#expandLabel').textContent = state.expanded
        ? 'Свернуть прайс'
        : 'Показать весь прайс (30 услуг)';
    }
  }

  function renderTabs() {
    $$('.price-tab').forEach(function (t) {
      var on = t.dataset.class === state.cls;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  /* ---------- calculator ---------- */
  function totalPrice() {
    return state.picked.reduce(function (s, p) { return s + p.price; }, 0);
  }

  function hasFrom() {
    return state.picked.some(function (p) { return p.from; });
  }

  function renderBar() {
    var bar = $('#calcBar');
    if (!bar) return;
    var n = state.picked.length;
    bar.classList.toggle('is-hidden', n === 0 || state.dir === 'repair');
    $('#calcCount').textContent = n;
    $('#calcTotal').textContent = (hasFrom() ? 'от ' : '') + totalPrice() + ' BYN';
    renderSummary();
  }

  function renderSummary() {
    var wrap = $('#bookingSummary');
    if (!wrap) return;

    // Авторемонт: услуга без цены, класс авто не нужен
    if (state.dir === 'repair') {
      if (!state.repairName) { wrap.hidden = true; return; }
      wrap.hidden = false;
      $('#summaryServices').textContent = state.repairName;
      $('#summaryTotal').textContent = 'уточняется по телефону';
      $('#formServices').value = state.repairName;
      $('#formClass').value = '';
      return;
    }

    // Аква-зона
    if (!state.picked.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    $('#summaryServices').textContent = state.picked.map(function (p) {
      return p.name + ' — ' + (p.from ? 'от ' : '') + p.price + ' BYN';
    }).join('; ');
    $('#summaryTotal').textContent = (hasFrom() ? 'от ' : '') + totalPrice() + ' BYN';
    $('#formServices').value = state.picked.map(function (p) {
      return p.name + ' (' + (p.from ? 'от ' : '') + p.price + ' BYN)';
    }).join('; ');
    $('#formClass').value = PRICE[state.cls].label;
  }

  function toggleService(row) {
    var key = row.dataset.key;
    var idx = -1;
    state.picked.forEach(function (p, i) { if (p.key === key) idx = i; });
    if (idx >= 0) {
      state.picked.splice(idx, 1);
      row.classList.remove('is-picked');
      var box = $('.service-pick', row);
      if (box) box.textContent = '+';
    } else {
      state.picked.push({
        key: key,
        name: row.dataset.name,
        price: parseInt(row.dataset.price, 10) || 0,
        from: row.dataset.from === '1'
      });
      row.classList.add('is-picked');
      var b2 = $('.service-pick', row);
      if (b2) b2.textContent = '✓';
    }
    renderBar();
  }

  /* ---------- booking form ---------- */
  function setDirection(dir) {
    state.dir = dir;
    $$('.switch-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.dir === dir);
    });
    renderBar();
  }

  function openModal(text) {
    var modal = $('#modal');
    var body = $('#modalBody');
    if (!modal || !body) return;
    body.innerHTML = text;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    var modal = $('#modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function submitForm(e) {
    e.preventDefault();
    var car = $('#carModel');
    var phone = $('#phone');
    var comment = $('#comment');
    var ok = true;

    [car, phone].forEach(function (f) {
      if (!f) return;
      if (!f.value.trim()) { f.classList.add('is-error'); ok = false; }
      else f.classList.remove('is-error');
    });
    if (!ok) return;

    var isRepair = state.dir === 'repair';
    var dirLabel = isRepair ? 'Авторемонт' : 'Аква-зона';
    var services = $('#formServices').value;
    var cls = $('#formClass').value;

    var rows =
      '<div class="mb-row"><b>Направление:</b> ' + esc(dirLabel) + '</div>' +
      (!isRepair && services ? '<div class="mb-row"><b>Класс авто:</b> ' + esc(cls) + '</div>' : '') +
      (services ? '<div class="mb-row"><b>Услуги:</b> ' + esc(services) + '</div>' : '') +
      (!isRepair && services ? '<div class="mb-row"><b>Ориентировочно:</b> ' + (hasFrom() ? 'от ' : '') + totalPrice() + ' BYN</div>' : '') +
      (isRepair && services ? '<div class="mb-row"><b>Стоимость:</b> уточнит мастер по телефону</div>' : '') +
      '<div class="mb-row"><b>Авто:</b> ' + esc(car.value.trim()) + '</div>' +
      '<div class="mb-row"><b>Телефон:</b> ' + esc(phone.value.trim()) + '</div>' +
      (comment && comment.value.trim() ? '<div class="mb-row"><b>Комментарий:</b> ' + esc(comment.value.trim()) + '</div>' : '');

    openModal(rows);
  }

  function goBookingWith(name) {
    state.repairName = name;
    setDirection('repair');
    renderSummary();
    var target = $('#booking');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var tab = e.target.closest ? e.target.closest('.price-tab') : null;
    if (tab) {
      state.cls = tab.dataset.class;
      renderTabs();
      renderPrice();
      renderBar();
      return;
    }

    var row = e.target.closest ? e.target.closest('.service-row') : null;
    if (row) { toggleService(row); return; }

    var rep = e.target.closest ? e.target.closest('.repair-row') : null;
    if (rep) { goBookingWith(rep.dataset.service); return; }

    var sw = e.target.closest ? e.target.closest('.switch-btn') : null;
    if (sw) { setDirection(sw.dataset.dir); return; }

    if (e.target.closest && e.target.closest('[data-close]')) { closeModal(); return; }
    if (e.target && e.target.id === 'expandPrice') { return; }
  });

  var expandBtn = $('#expandPrice');
  if (expandBtn) {
    expandBtn.addEventListener('click', function () {
      state.expanded = !state.expanded;
      renderPrice();
    });
  }

  var calcClear = $('#calcClear');
  if (calcClear) {
    calcClear.addEventListener('click', function () {
      state.picked = [];
      state.repairName = '';
      renderPrice();
      renderBar();
      var fs = $('#formServices');
      if (fs) fs.value = '';
    });
  }

  var calcBook = $('#calcBook');
  if (calcBook) {
    calcBook.addEventListener('click', function () {
      state.repairName = '';
      setDirection('aqua');
      renderSummary();
      var target = $('#booking');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  var form = $('#bookingForm');
  if (form) form.addEventListener('submit', submitForm);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  /* ---------- init ---------- */
  renderTabs();
  renderPrice();
  renderBar();
})();
