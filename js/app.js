// Vape Reef — каталог, корзина, оформление заказа (уходит в api/order.mjs → Telegram и база).
(() => {
  const C = window.VP_CATALOG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const UI = {
    cart: ['Cart', 'Корзина'],
    checkout: ['Complete your order', 'Оформление заказа'],
    flavor: ['Flavor', 'Вкус'],
    choose: ['Choose a flavor', 'Выберите вкус'],
    add: ['Add to cart', 'В корзину'],
    puffs: ['puffs', 'затяжек'],
    subtotal: ['Subtotal', 'Товары'],
    delivery: ['Delivery', 'Доставка'],
    total: ['Total', 'Итого'],
    sending: ['Sending...', 'Отправка...'],
    yourOrder: ['Your Order', 'Ваш заказ'],
    addMore: ['Add more products', 'Добавить ещё товары'],
    cartEmpty: ['Your cart is empty', 'Корзина пуста'],
    alertTg: ['Please enter a valid Telegram username (e.g., @username)', 'Пожалуйста, введите корректный никнейм Telegram (например, @username)'],
    alertPhone: ['Please enter a complete phone number', 'Пожалуйста, введите полный номер телефона'],
  };

  const lang = document.documentElement.lang === 'ru' ? 'ru' : 'en'; // язык задаёт сама страница: / — en, /ru — ru
  let cart = JSON.parse(localStorage.getItem('vp_cart') || '[]');
  let view = 'cart';
  let drawerOpen = false;
  const picks = {}; // выбранные вкусы, чтобы не сбрасывались при смене языка
  let iti = null;         // intl-tel-input на поле телефона — включается, когда открыта форма и библиотека загружена
  let maxPhoneDigits = 9; // сколько цифр в мобильном номере выбранной страны — столько и можно ввести

  const ru = () => lang === 'ru';
  const T = (k) => UI[k][ru() ? 1 : 0];
  const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const money = (n) => n.toLocaleString('en-US').replace(/,/g, ' ') + C.currency;
  const model = (id) => C.models.find((m) => m.id === id);
  const groupLabel = (g) => (g.label ? g.label[ru() ? 1 : 0] : '');
  const flavorName = (g, en) => { const f = g.flavors.find((x) => x[0] === en); return f ? f[ru() ? 1 : 0] : en; };
  const fullName = (m) => m.brand + (m.model ? ' ' + m.model : '');
  const flavorCount = (m) => m.groups.reduce((a, g) => a + g.flavors.length, 0);

  // ---------- каталог ----------
  function renderProducts() {
    $('#products').innerHTML = C.models.map((m) => {
      const groups = m.groups.map((g, gi) => {
        const items = g.flavors.map((f) => `<option value="${gi}:${esc(f[0])}">${esc(f[ru() ? 1 : 0])}</option>`).join('');
        return g.label ? `<optgroup label="${esc(groupLabel(g))}">${items}</optgroup>` : items;
      }).join('');
      // В карточке — полная картинка модели целиком, по нажатию она открывается крупнее
      const name = esc(fullName(m));
      const frame = m.img
        ? `<button type="button" class="card__photo" data-full="${m.img}" aria-label="${name}"><img src="${m.cardImg || m.img}" alt="${name} — ${ru() ? 'одноразовый вейп' : 'disposable vape'}, ${m.puffs} ${T('puffs')}" loading="lazy"></button>`
        : '<div class="card__photo"><div class="photo-ph" aria-hidden="true"></div></div>';
      return `
        <article class="card" style="--tint:${m.tint}">
          <div class="card__top"><span class="tag">${esc(m.brand)}</span><span class="pill">${m.puffs} ${T('puffs')}</span></div>
          ${frame}
          <h3>${name}</h3>
          <p class="card__note">${m.note ? esc(m.note[ru() ? 1 : 0]) + ' · ' : ''}${ru() ? 'Вкусов: ' + flavorCount(m) : flavorCount(m) + ' flavors'}</p>
          <div class="price">${money(m.price)}</div>
          <label class="field">
            <span>${T('flavor')}</span>
            <select class="select" data-model="${m.id}">
              <option value="" selected disabled>${T('choose')}</option>
              ${groups}
            </select>
          </label>
          <div class="card__row">
            <div class="qty"><button type="button" data-q="-1" aria-label="Less">−</button><b>1</b><button type="button" data-q="1" aria-label="More">+</button></div>
            <button type="button" class="btn btn--dark btn--grow" data-add="${m.id}">${T('add')}</button>
          </div>
        </article>`;
    }).join('');
    $$('select[data-model]').forEach((s) => { if (picks[s.dataset.model]) s.value = picks[s.dataset.model]; });
  }

  // ---------- корзина ----------
  function totals() {
    const sum = cart.reduce((a, l) => a + model(l.id).price * l.qty, 0);
    const count = cart.reduce((a, l) => a + l.qty, 0);
    const delivery = count ? C.delivery : 0;
    return { sum, count, delivery, total: sum + delivery };
  }
  const saveCart = () => localStorage.setItem('vp_cart', JSON.stringify(cart));

  function renderCart() {
    const { sum, count, delivery, total } = totals();
    $('#cartItems').innerHTML = cart.map((l) => {
      const m = model(l.id), g = m.groups[l.gi];
      // слева — та же картинка модели, что в карточке каталога
      const thumb = m.img
        ? `<div class="line__img"><img src="${m.img}" alt="" loading="lazy"></div>`
        : `<div class="line__tint" style="background:${m.tint}"></div>`;
      return `
        <div class="line">
          ${thumb}
          <div class="line__info">
            <b>${esc(fullName(m))}</b>
            <span>${g.label ? esc(groupLabel(g)) + ' · ' : ''}${esc(flavorName(g, l.en))}</span>
            <div class="line__row">
              <b>${money(m.price * l.qty)}</b>
              <div class="qty qty--sm"><button type="button" data-cq="-1" data-key="${esc(l.key)}" aria-label="Less">−</button><b>${l.qty}</b><button type="button" data-cq="1" data-key="${esc(l.key)}" aria-label="More">+</button></div>
            </div>
          </div>
        </div>`;
    }).join('');
    $('#cartEmpty').hidden = count > 0;
    $('#totals').innerHTML = count ? `
      <div><dt>${T('subtotal')}</dt><dd>${money(sum)}</dd></div>
      <div><dt>${T('delivery')}</dt><dd>${money(delivery)}</dd></div>
      <div class="totals__total"><dt>${T('total')}</dt><dd>${money(total)}</dd></div>` : '';
    $('#checkoutBtn').hidden = !count;
    $('#cartCount').textContent = count;
    $('#cartCount').hidden = !count;
    $('#cartBar').hidden = !count || drawerOpen;
    $('#barCount').textContent = count;
    $('#barTotal').textContent = money(total);
    renderSummary();
  }

  // Состав заказа в форме оформления — как на первом сайте: позиции с количеством, доставка, итог, «добавить ещё»
  function renderSummary() {
    $('#orderSummary').innerHTML = !cart.length
      ? `<p class="summary__empty">${T('cartEmpty')}</p>`
      : `<h3>📦 ${T('yourOrder')}</h3>${cart.map((l) => {
          const m = model(l.id), g = m.groups[l.gi];
          const name = fullName(m) + (g.label ? ' · ' + groupLabel(g) : '') + ' · ' + flavorName(g, l.en);
          return `
            <div class="summary__line">
              <span>${esc(name)} × ${l.qty}</span>
              <span class="summary__ctrl">
                <span class="qty qty--sm"><button type="button" data-cq="-1" data-key="${esc(l.key)}" aria-label="Less">−</button><b>${l.qty}</b><button type="button" data-cq="1" data-key="${esc(l.key)}" aria-label="More">+</button></span>
                <b>${money(m.price * l.qty)}</b>
              </span>
            </div>`;
        }).join('')}
        <div class="summary__line"><span>${T('delivery')}</span><b>${money(C.delivery)}</b></div>
        <div class="summary__total"><span>${T('total')}</span><b>${money(totals().total)}</b></div>
        <button type="button" class="summary__more" data-more>+ ${T('addMore')}</button>`;
  }

  function addToCart(id) {
    const sel = $(`select[data-model="${id}"]`);
    if (!sel.value) { sel.classList.add('is-invalid'); sel.focus(); return; }
    const [gi, ...rest] = sel.value.split(':');
    const en = rest.join(':');
    const qty = +sel.closest('.card').querySelector('.qty b').textContent;
    const key = `${id}|${gi}|${en}`;
    const line = cart.find((l) => l.key === key);
    if (line) line.qty += qty; else cart.push({ key, id, gi: +gi, en, qty });
    saveCart();
    openDrawer('cart');
  }

  // ---------- панель корзины ----------
  function show(name) {
    view = name;
    ['cart', 'form', 'done'].forEach((v) => { $('#view-' + v).hidden = v !== name; });
    $('#backBtn').hidden = name !== 'form';
    $('#drawerTitle').textContent = name === 'form' ? T('checkout') : T('cart');
    if (name === 'form') initPhone();
  }
  function openDrawer(name) {
    show(name);
    drawerOpen = true;
    $('#drawer').classList.add('is-open');
    $('#drawer').setAttribute('aria-hidden', 'false');
    $('#scrim').hidden = false;
    document.body.classList.add('is-locked');
    renderCart();
  }
  function closeDrawer() {
    drawerOpen = false;
    $('#drawer').classList.remove('is-open');
    $('#drawer').setAttribute('aria-hidden', 'true');
    $('#scrim').hidden = true;
    document.body.classList.remove('is-locked');
    if (view === 'done') { cart = []; saveCart(); show('cart'); }
    renderCart();
  }

  // ---------- просмотр фото модели ----------
  function openLightbox(src, alt) {
    const img = $('#lightboxImg');
    img.src = src;
    img.alt = alt;
    $('#lightbox').hidden = false;
    document.body.classList.add('is-locked');
  }
  function closeLightbox() {
    $('#lightbox').hidden = true;
    document.body.classList.remove('is-locked');
  }

  // ---------- события ----------
  document.addEventListener('click', (e) => {
    const photo = e.target.closest('[data-full]');
    if (photo) return openLightbox(photo.dataset.full, photo.getAttribute('aria-label'));
    const add = e.target.closest('[data-add]');
    if (add) return addToCart(add.dataset.add);
    const q = e.target.closest('[data-q]');
    if (q) {
      const b = q.parentElement.querySelector('b');
      b.textContent = Math.min(9, Math.max(1, +b.textContent + +q.dataset.q));
      return;
    }
    const cq = e.target.closest('[data-cq]');
    if (cq) {
      const line = cart.find((l) => l.key === cq.dataset.key);
      line.qty += +cq.dataset.cq;
      if (line.qty < 1) cart = cart.filter((l) => l !== line);
      saveCart();
      renderCart();
    }
    // «+ Add more products» — закрыть оформление и показать каталог
    const more = e.target.closest('[data-more]');
    if (more) { closeDrawer(); $('#catalog').scrollIntoView({ behavior: 'smooth' }); return; }
  });
  document.addEventListener('change', (e) => {
    if (e.target.matches('select[data-model]')) {
      e.target.classList.remove('is-invalid');
      picks[e.target.dataset.model] = e.target.value;
    }
  });
  // ---------- отправка заказа: Vercel-функция api/order.mjs → Telegram и база ----------
  let orderBusy = false;
  $('#orderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (orderBusy) return;
    if (!cart.length) return show('cart');
    const f = e.target, btn = f.querySelector('[type="submit"]'), note = $('#formError');
    const telegram = $('#contactSeg .is-on').dataset.contact === 'telegram';
    const pay = $('#paySeg .is-on').dataset.pay;

    // Проверка связи — как на первом сайте: ник Telegram или полный номер телефона
    let contact;
    if (telegram) {
      contact = f.elements.contact.value.trim();
      if (!contact.startsWith('@')) contact = '@' + contact;
      if (contact.length < 3) return alert(T('alertTg'));
    } else {
      if (!phoneComplete()) return alert(T('alertPhone'));
      contact = phoneNumber();
    }

    orderBusy = true;
    btn.disabled = true;
    btn.textContent = T('sending');
    note.hidden = true;
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.elements.name.value.trim(),
          contact,
          contactLabel: telegram ? 'Telegram' : 'WhatsApp',
          address: f.elements.address.value.trim(),
          payment: pay[0].toUpperCase() + pay.slice(1),
          comment: f.elements.comment.value.trim(),
          items: cart.map((l) => {
            const m = model(l.id), g = m.groups[l.gi];
            return { name: fullName(m) + (g.label ? ' · ' + g.label[0] : '') + ' · ' + l.en, qty: l.qty, sum: m.price * l.qty };
          }),
          total: totals().total,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      cart = [];
      saveCart();
      renderCart();
      f.reset();
      show('done');
    } catch (err) {
      note.hidden = false;
    } finally {
      orderBusy = false;
      btn.disabled = false;
      btn.textContent = btn.dataset[lang];
    }
  });
  // ---------- телефон: intl-tel-input — флажок, код страны, только цифры и лимит по стране, как на первом сайте ----------
  function enforcePhone() {
    const input = $('#phoneInput');
    const digits = input.value.replace(/\D/g, '').slice(0, maxPhoneDigits);
    if (digits !== input.value) input.value = digits;
  }
  function updatePhoneLimit() {
    // Сколько цифр в примере мобильного номера выбранной страны — столько и можно ввести
    try {
      const { iso2 } = iti.getSelectedCountryData();
      const example = intlTelInputUtils.getExampleNumber(iso2, true, intlTelInputUtils.numberType.MOBILE);
      const n = (example || '').replace(/\D/g, '').length;
      maxPhoneDigits = n > 0 ? n : 15;
    } catch (err) {
      maxPhoneDigits = 15;
    }
    enforcePhone();
  }
  function initPhone() {
    const input = $('#phoneInput');
    // Библиотека приходит с CDN и нужна, только когда форма открыта; без неё поле остаётся обычным
    if (iti || !input || !window.intlTelInput || !window.intlTelInputUtils || $('#view-form').hidden) return;
    iti = window.intlTelInput(input, {
      initialCountry: 'th',
      preferredCountries: ['th', 'ru', 'us', 'gb', 'de', 'fr', 'au', 'cn', 'in', 'jp'],
      separateDialCode: true,
      utilsScript: 'https://cdn.jsdelivr.net/npm/intl-tel-input@18.2.1/build/js/utils.js',
      autoPlaceholder: 'aggressive',
      nationalMode: false,
    });
    input.addEventListener('countrychange', updatePhoneLimit);
    updatePhoneLimit();
  }
  window.VP_INIT_PHONE = initPhone; // вызывается из index.html, когда библиотека загрузится
  // Без библиотеки номер считается полным по количеству цифр и уходит с тайским кодом
  const phoneComplete = () => (iti ? iti.isValidNumber() : $('#phoneInput').value.length >= maxPhoneDigits);
  const phoneNumber = () => (iti ? iti.getNumber() : '+66' + $('#phoneInput').value);

  // Способ связи: либо телефон, либо ник Telegram — как на первом сайте
  function showContactInput() {
    const telegram = $('#contactSeg .is-on').dataset.contact === 'telegram';
    const phone = $('#phoneInput');
    (phone.closest('.iti') || phone).hidden = telegram;
    $('#contactInput').hidden = !telegram;
    if (telegram) $('#contactInput').focus();
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeLightbox();
    if (drawerOpen) closeDrawer();
  });
  $$('.seg').forEach((seg) => seg.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('button', seg).forEach((x) => x.classList.toggle('is-on', x === b));
    if (seg.id === 'contactSeg') showContactInput();
  }));

  // ---------- язык ----------
  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-en]').forEach((el) => { el.textContent = el.dataset[lang]; });
    $$('[data-ph-en]').forEach((el) => { el.placeholder = el.dataset[lang === 'ru' ? 'phRu' : 'phEn']; });
    $$('#lang [data-lang]').forEach((b) => {
      b.classList.toggle('is-on', b.dataset.lang === lang);
      if (b.dataset.lang === lang) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    const n = C.models.reduce((a, m) => a + flavorCount(m), 0);
    $('#countLine').textContent = ru() ? `${C.models.length} модели · вкусов: ${n}` : `${C.models.length} models · ${n} flavors`;
    renderProducts();
    renderCart();
    show(view);
  }
  // переключатель — ссылки: / (EN) и /ru (RU); ссылка на текущий язык никуда не ведёт
  $('#lang').addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (b && b.dataset.lang === lang) e.preventDefault();
  });

  // ---------- запуск ----------
  $('#lightbox').addEventListener('click', closeLightbox);
  $('#cartBtn').addEventListener('click', () => openDrawer('cart'));
  $('#cartBar').addEventListener('click', () => openDrawer('cart'));
  $('#checkoutBtn').addEventListener('click', () => show('form'));
  $('#backBtn').addEventListener('click', () => show('cart'));
  $('#closeBtn').addEventListener('click', closeDrawer);
  $('#scrim').addEventListener('click', closeDrawer);
  $('#doneBtn').addEventListener('click', closeDrawer);
  $('#cancelBtn').addEventListener('click', closeDrawer);
  $('#phoneInput').addEventListener('input', enforcePhone);
  $('#emptyCta').addEventListener('click', closeDrawer);
  $('#year').textContent = new Date().getFullYear();
  applyLang();
})();
