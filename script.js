const products = [
  { emoji: '🌯', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Класичний кебаб',                    desc: 'Яловичина на грилі, овочі, лаваш, соус айран.',      price: 264 },
  { emoji: '🌯', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Тортила вегетаріанська',             desc: 'Хрусткий фалафель, хумус, свіжі овочі.',             price: 286 },
  { emoji: '🍔', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Кебаб у булці',                      desc: 'Ніжна курка, корейська морква, сирний соус.',         price: 242 },
  { emoji: '🌶️', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Кебаб у тортилі',                    desc: 'Курка в гострому маринаді, халапеньо, соус чилі.',   price: 220 },
  { emoji: '🍟', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Кебаб з картоплею',                  desc: 'Соковита курка, болгарський перець, часниковий соус.',price: 253 },
  { emoji: '🍽️', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Сервет (мʼясо + картопля)',          desc: 'Молодий ягнятко, спеції, мʼята, томатний соус.',     price: 308 },
  { emoji: '🍱', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Кебаб комбо (мʼясо, картопля, сир)', desc: 'Три міні-шаурми на вибір — чудово для компанії.',    price: 264 },
  { emoji: '📦', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Кебаб у боксі',                      desc: 'Яловичина, маринована цибуля, соус тахіні.',         price: 352 },
  { emoji: '🍟', bg: 'linear-gradient(135deg,#fdf0d8,#f6dca0)', name: 'Картопля фрі',                       desc: 'Хрустка картопля з фірмовою приправою.',             price: 132 },
  { emoji: '🧃', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Свіжовичавлений сік',                desc: 'Апельсин, яблуко або мікс — на вибір.',              price: 110 },
  { emoji: '🥤', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Кока-Кола',                          desc: 'Класична або Зеро на ваш вибір.',                    price: 66 },
  { emoji: '🟢', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Спрайт',                             desc: 'Освіжаючий лимонно-лаймовий смак.',                  price: 66 },
  { emoji: '🔵', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Пепсі',                              desc: 'Класична або Зеро на ваш вибір.',                    price: 66 },
];

// кошик { name -> { emoji, price, qty } }
const cart = {};

const fmt = (n) => n.toFixed(2).replace('.', ',') + ' ₴';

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
      <span>Разом</span><span>${fmt(total)}</span>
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

// отзывы
const reviews = [
  { name: 'Андрій', rating: 5, text: 'Найкращий кебаб у місті, беру вже втретє поспіль!' },
  { name: 'Марта',  rating: 4, text: 'Дуже смачно, рекомендую шаурму з куркою.' },
  { name: 'Олена',  rating: 5, text: 'Соковите мʼясо, швидка доставка. Дякую!' },
];

const renderReviews = () => {
  const list = document.getElementById('reviews-list');
  if (!reviews.length) {
    list.innerHTML = '<p class="reviews-empty">Поки немає відгуків — будьте першим!</p>';
    return;
  }
  list.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-card-top">
        <span class="review-card-name">${r.name}</span>
        <span class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
      </div>
      <p class="review-card-text">${r.text}</p>
    </div>
  `).join('');
};

renderReviews();

// выбор звёзд
let selectedRating = 5;

const starBtns = document.querySelectorAll('#star-pick button');

const paintStars = (val) => {
  starBtns.forEach(b => b.classList.toggle('active', +b.dataset.val <= val));
};

paintStars(selectedRating);

starBtns.forEach(b => {
  b.addEventListener('click', () => {
    selectedRating = +b.dataset.val;
    paintStars(selectedRating);
  });
});

// отправка отзыва
document.getElementById('review-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const text = form.text.value.trim();
  if (!name || !text) return;

  reviews.unshift({ name, rating: selectedRating, text });
  renderReviews();

  form.reset();
  selectedRating = 5;
  paintStars(5);
});