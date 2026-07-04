const products = [
    { emoji: '🥙', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Классический кебаб',    desc: 'Говядина на гриле, овощи, лаваш, соус айран.',            price: '24,00 zł' },
    { emoji: '🌶️', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Острый кебаб',           desc: 'Курица в остром маринаде, халапеньо, соус чили.',         price: '26,00 zł' },
    { emoji: '🌯', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Шаурма с курицей',       desc: 'Нежная курица, корейская морковь, сырный соус.',          price: '22,00 zł' },
    { emoji: '🧆', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Шаурма с фалафелем',     desc: 'Хрустящий фалафель, хумус, свежие овощи.',               price: '20,00 zł' },
    { emoji: '🍗', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Кебаб с курицей',        desc: 'Сочная курица, болгарский перец, соус чесночный.',        price: '23,00 zł' },
    { emoji: '🥩', bg: 'linear-gradient(135deg,#fbe6da,#f6cdb4)', name: 'Кебаб из ягнёнка',      desc: 'Молодой ягнёнок, специи, мята, томатный соус.',           price: '28,00 zł' },
    { emoji: '🫓', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Шаурма с говядиной',     desc: 'Говядина, маринованный лук, соус тахини.',               price: '24,00 zł' },
    { emoji: '🥗', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Греческий салат',        desc: 'Помидоры, огурцы, оливки, фета, орегано.',               price: '14,00 zł' },
    { emoji: '🫔', bg: 'linear-gradient(135deg,#fbeccb,#f2d899)', name: 'Мини-шаурма х3',         desc: 'Три мини-шаурмы на выбор — отлично для компании.',       price: '32,00 zł' },
    { emoji: '🍟', bg: 'linear-gradient(135deg,#fdf0d8,#f6dca0)', name: 'Картофель фри',          desc: 'Хрустящая картошка с фирменной приправой.',              price: '12,00 zł' },
    { emoji: '🧄', bg: 'linear-gradient(135deg,#fdf0d8,#f6dca0)', name: 'Картофель с чесноком',   desc: 'Жареный картофель, чеснок, зелень, оливковое масло.',     price: '13,00 zł' },
    { emoji: '🫕', bg: 'linear-gradient(135deg,#fdf0d8,#f6dca0)', name: 'Хумус с лавашом',        desc: 'Нежный хумус, паприка, оливковое масло, свежий лаваш.',  price: '11,00 zł' },
    { emoji: '🧃', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Свежевыжатый сок',       desc: 'Апельсин, яблоко или микс — на выбор.',                  price: '10,00 zł' },
    { emoji: '🫖', bg: 'linear-gradient(135deg,#e9f1ee,#cfe3da)', name: 'Кола/Спрайт/Пепси (Зеро)',desc: 'Вкусные напитки в банке или в бутылке',  price:  '5,00 zł/8,00 zł' },
  ];
  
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
          <span class="price">${p.price}</span>
          <button class="btn btn-primary btn-sm">В корзину</button>
        </div>
      </div>
    `;
    lane.appendChild(card);
  });
  
  renderCards(products);
  renderCards(products);
  renderCards(products);
  
  // старт с середины
  lane.scrollLeft = lane.scrollWidth / 3;
  
  // кнопки стрелок
  const step = 260;
  
  document.getElementById('prev').addEventListener('click', () => {
    lane.scrollBy({ left: -step, behavior: 'smooth' });
  });
  document.getElementById('next').addEventListener('click', () => {
    lane.scrollBy({ left: step, behavior: 'smooth' });
  });
  
  // петля — прыжок на середину при достижении края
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
  
  // drag мышкой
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