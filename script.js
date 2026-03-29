const products = [
  { id: 1, title: 'Kabellose Kopfhörer', category: 'tech', price: 89.99, img: 'https://via.placeholder.com/320x180?text=Kopfhörer', description: 'Bluetooth 5.2, 30 Std. Akku' },
  { id: 2, title: 'Smartwatch', category: 'tech', price: 129.99, img: 'https://via.placeholder.com/320x180?text=Smartwatch', description: '24/7 Tracking, 2 Tage Akkulaufzeit' },
  { id: 3, title: 'LED Schreibtischlampe', category: 'home', price: 39.99, img: 'https://via.placeholder.com/320x180?text=Lampe', description: 'Dimmbare Lichtsteuerung inkl. USB-Port' },
  { id: 4, title: 'Kaffeemaschine', category: 'home', price: 79.99, img: 'https://via.placeholder.com/320x180?text=Kaffeemaschine', description: 'Automatische Brühfunktion, 1,5L Tank' },
  { id: 5, title: 'Campingzelt', category: 'outdoor', price: 149.99, img: 'https://via.placeholder.com/320x180?text=Zelt', description: '2-Personen, wetterfest' },
  { id: 6, title: 'Rucksack', category: 'outdoor', price: 54.99, img: 'https://via.placeholder.com/320x180?text=Rucksack', description: '30L, wasserabweisend' }
];

let cart = JSON.parse(localStorage.getItem('shopCart')) || [];

const productGrid = document.getElementById('productGrid');
const productSearch = document.getElementById('productSearch');
const categoryFilter = document.getElementById('categoryFilter');
const cartToggle = document.getElementById('cartToggle');
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const themeToggle = document.getElementById('themeToggle');

function renderProducts(items) {
  if (!productGrid) return;
  productGrid.innerHTML = items
    .map(
      (product) => `
    <article class="product-card">
      <img src="${product.img}" alt="${product.title}">
      <div class="card-body">
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <div class="price">${product.price.toFixed(2)} €</div>
        <button class="btn" data-id="${product.id}">In den Warenkorb</button>
      </div>
    </article>`
    )
    .join('');

  productGrid.querySelectorAll('.btn').forEach((button) => {
    button.addEventListener('click', () => addToCart(parseInt(button.dataset.id, 10)));
  });
}

function renderCart() {
  const hasItems = cart.length > 0;
  cartItemsEl.innerHTML = hasItems
    ? cart
        .map(
          (item) => `
      <div class="cart-item">
        <div>
          <h4>${item.title}</h4>
          <p>${item.qty} x ${item.price.toFixed(2)} €</p>
        </div>
        <div class="qty-actions">
          <button aria-label="Menge verringern" data-action="decrement" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button aria-label="Menge erhöhen" data-action="increment" data-id="${item.id}">+</button>
        </div>
      </div>`
        )
        .join('')
    : '<p>Dein Warenkorb ist leer.</p>';

  cartItemsEl.querySelectorAll('.qty-actions button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      updateQty(id, btn.dataset.action);
    });
  });

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotalEl.textContent = `${cartTotal.toFixed(2)} €`;
  cartCountEl.textContent = cart.reduce((count, item) => count + item.qty, 0);
  checkoutBtn.disabled = !hasItems;

  localStorage.setItem('shopCart', JSON.stringify(cart));
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const exist = cart.find((item) => item.id === productId);
  if (exist) {
    exist.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  renderCart();
  if (!cartPanel.classList.contains('open')) toggleCart();
}

function updateQty(productId, action) {
  cart = cart
    .map((item) => {
      if (item.id !== productId) return item;
      const newQty = action === 'increment' ? item.qty + 1 : item.qty - 1;
      return { ...item, qty: Math.max(newQty, 0) };
    })
    .filter((item) => item.qty > 0);

  renderCart();
}

function filterProducts() {
  const query = productSearch?.value.toLowerCase() || '';
  const category = categoryFilter?.value || 'all';

  const filtered = products.filter((product) => {
    const matchQuery = product.title.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
    const matchCategory = category === 'all' ? true : product.category === category;
    return matchQuery && matchCategory;
  });

  renderProducts(filtered);
}

function toggleCart() {
  cartPanel.classList.toggle('open');
  cartOverlay.hidden = !cartPanel.classList.contains('open');
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    themeToggle.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
  });
}

if (productSearch) productSearch.addEventListener('input', filterProducts);
if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
if (cartToggle) cartToggle.addEventListener('click', toggleCart);
if (cartClose) cartClose.addEventListener('click', toggleCart);
if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    alert('Danke für Ihre Bestellung! Weiterleitung zur Bezahlseite...');
    cart = [];
    renderCart();
    toggleCart();
  });
}

initTheme();
filterProducts();
renderCart();