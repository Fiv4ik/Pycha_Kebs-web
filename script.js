const products = [
    { emoji: '🌯', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Классический кебаб',               desc: 'Говядина на гриле, овощи, лаваш, соус айран.',       price: 24 },
    { emoji: '🌯', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Тортила вегетарианская',           desc: 'Хрустящий фалафель, хумус, свежие овощи.',           price: 26 },
    { emoji: '🍔', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Кебаб в булке',                    desc: 'Нежная курица, корейская морковь, сырный соус.',     price: 22 },
    { emoji: '🌶️', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Кебаб в тортиле',                  desc: 'Курица в остром маринаде, халапеньо, соус чили.',    price: 20 },
    { emoji: '🍟', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Кебаб с картошкой',                desc: 'Сочная курица, болгарский перец, соус чесночный.',   price: 23 },
    { emoji: '🍽️', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Servets(мясо + картошка)',         desc: 'Молодой ягнёнок, специи, мята, томатный соус.',      price: 28 },
    { emoji: '🍱', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Кебаб комбо(мясо, картошка, сыр)', desc: 'Три мини-шаурмы на выбор — отлично для компании.',   price: 24 },
    { emoji: '📦', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Кебаб в боксе',                    desc: 'Говядина, маринованный лук, соус тахини.',           price: 32 },
    { emoji: '🍟', bg: 'linear-gradient(135deg,#fdf0d8,#f6dca0)', name: 'Картофель фри',                    desc: 'Хрустящая картошка с фирменной приправой.',          price: 12 },
    { emoji: '🧃', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Свежевыжатый сок',                 desc: 'Апельсин, яблоко или микс — на выбор.',              price: 10 },
    { emoji: '🥤', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Кока-Кола',                        desc: 'Классическая или Зеро на ваш выбор.',                price: 6 },
    { emoji: '🟢', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Спрайт',                           desc: 'Освежающий лимонно-лаймовый вкус.',                  price: 6 },
    { emoji: '🔵', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Пепси',                            desc: 'Классический или Зеро на ваш выбор.',                price: 6 },
  ];
  
  // корзина { name -> { emoji, price, qty } }
  const cart = {};
  
  const fmt = (n) => n.toFixed(2).replace('.', ',') + ' zł';
  
  // обновить бейдж и дровер
  const updateCart = () => {
    const items = Object.values(cart);
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
    const count = items.reduce((s, i) => s + i.qty, 0);
  
    // бейдж
    const badge = document.getElementById('cart-badge');
    badge.textContent = count;
    badge.classList.toggle('show', count > 0);
  
    // список
    const wrap = document.getElementById('cart-items');
    if (!items.length) {
      wrap.innerHTML = '<p class="cart-empty">Пока пусто</p>';
    } else {
      wrap.innerHTML = items.map(i => `
        <div class="cart-item">
          <div class="cart-item-emoji">${i.emoji}</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${i.name}</div>
            <div class="cart-item-price">${fmt(i.price * i.qty)}</div>
          </div>
          <div class="qty-ctrl">
            <button class="qty-btn" data-action="minus" data-name="${i.name}">−</button>
            <span class="qty-num">${i.qty}</span>
            <button class="qty-btn" data-action="plus" data-name="${i.name}">+</button>
          </div>
        </div>
      `).join('');
    }
  
    // итого
    document.getElementById('cart-total').textContent = fmt(total);
  
    // кнопка оплатить
    document.getElementById('checkout-btn').disabled = count === 0;
  };
  
  // добавить в корзину
  const addToCart = (p) => {
    if (cart[p.name]) {
      cart[p.name].qty++;
    } else {
      cart[p.name] = { emoji: p.emoji, name: p.name, price: p.price, qty: 1 };
    }
    updateCart();
  };
  
  // +/- в дровере
  document.getElementById('cart-items').addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;
    const name = btn.dataset.name;
    if (btn.dataset.action === 'plus') {
      cart[name].qty++;
    } else {
      cart[name].qty--;
      if (cart[name].qty <= 0) delete cart[name];
    }
    updateCart();
  });
  
  // карточки (х3 для бесконечного скролла)
  const lane = document.getElementById('scroll-lane');
  
  const renderCards = (items) => items.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card product-card flex-shrink-0';
    card.innerHTML = `
      <div class="card-img-top product-thumb" style="background: ${p.bg}">${p.emoji}</div>
      <div class="card-body">
        <h5 class="card-title">${p.name}</h5>
        <p class="card-text">${p.desc}</p>
        <div class="d-flex justify-content-between align-items-center mt-2">
          <span class="price">${fmt(p.price)}</span>
          <button class="btn btn-primary btn-sm add-btn">В корзину</button>
        </div>
      </div>
    `;
    card.querySelector('.add-btn').addEventListener('click', () => addToCart(p));
    lane.appendChild(card);
  });
  
  renderCards(products);
  renderCards(products);
  renderCards(products);
  
  // старт с середины
  lane.scrollLeft = lane.scrollWidth / 3;
  
  // стрелки
  const step = 260;
  
  document.getElementById('prev').addEventListener('click', () => {
    lane.scrollBy({ left: -step, behavior: 'smooth' });
  });
  document.getElementById('next').addEventListener('click', () => {
    lane.scrollBy({ left: step, behavior: 'smooth' });
  });
  
  // петля
  lane.addEventListener('scroll', () => {
    const third = lane.scrollWidth / 3;
    if (lane.scrollLeft < 50) lane.scrollLeft += third;
    else if (lane.scrollLeft > third * 2 - 50) lane.scrollLeft -= third;
  });
  
  // автоскролл
  let autoTimer = setInterval(() => {
    lane.scrollBy({ left: step, behavior: 'smooth' });
  }, 3000);
  
  lane.addEventListener('mouseenter', () => clearInterval(autoTimer));
  lane.addEventListener('mouseleave', () => {
    autoTimer = setInterval(() => lane.scrollBy({ left: step, behavior: 'smooth' }), 3000);
  });
  
  // drag
  let isDown = false;
  let startX, scrollStart;
  
  lane.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - lane.offsetLeft;
    scrollStart = lane.scrollLeft;
    lane.style.cursor = 'grabbing';
    clearInterval(autoTimer);
  });
  document.addEventListener('mouseup', () => {
    isDown = false;
    lane.style.cursor = 'grab';
  });
  lane.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    lane.scrollLeft = scrollStart - (e.pageX - lane.offsetLeft - startX);
  });
  
  // открыть/закрыть дровер
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('overlay');
  
  const openCart = () => { drawer.classList.add('open'); overlay.classList.add('show'); };
  const closeCart = () => { drawer.classList.remove('open'); overlay.classList.remove('show'); };
  
  document.getElementById('cart-toggle').addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  
  // бургер
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  
  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });
  
  // закрыть меню по клику на ссылку
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });
  
  // открыть/закрыть модалку оформления
  const orderModal = document.getElementById('order-modal');
  
  const openOrder = () => {
    // заполняем список товаров
    const items = Object.values(cart);
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  
    document.getElementById('order-summary').innerHTML =
      items.map(i => `
        <div class="order-summary-item">
          <span>${i.emoji} ${i.name} × ${i.qty}</span>
          <span>${fmt(i.price * i.qty)}</span>
        </div>
      `).join('') +
      `<div class="order-summary-total">
        <span>Итого</span><span>${fmt(total)}</span>
      </div>`;
  
    // сбрасываем на форму если открывали раньше
    document.getElementById('order-form-wrap').style.display = 'block';
    document.getElementById('order-success').style.display = 'none';
    document.getElementById('order-form').reset();
  
    closeCart();
    orderModal.classList.add('show');
  };
  
  const closeOrder = () => orderModal.classList.remove('show');
  
  document.getElementById('checkout-btn').addEventListener('click', openOrder);
  document.getElementById('order-close').addEventListener('click', closeOrder);
  document.getElementById('success-close').addEventListener('click', closeOrder);
  
  // клик по фону закрывает
  orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) closeOrder();
  });
  
  // отправка формы
  document.getElementById('order-form').addEventListener('submit', (e) => {
    e.preventDefault();
  
    // в реальном проекте тут fetch на бэкенд
    // сейчас просто чистим корзину и показываем успех
    Object.keys(cart).forEach(k => delete cart[k]);
    updateCart();
  
    document.getElementById('order-form-wrap').style.display = 'none';
    document.getElementById('order-success').style.display = 'flex';
  });