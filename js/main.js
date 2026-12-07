// 渲染商品、分类筛选和购物袋；全部数据保存在当前浏览器中。
const page = document.body.dataset.page;
const cartKey = 'shichang-cart';
let cart = readCart();
let toastTimer;

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey) || '[]');
    return Array.isArray(saved) ? saved.filter(item => products.some(product => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch (error) { /* 浏览器禁止存储时仍可在当前页面使用 */ }
  renderCart();
}

function productCard(product) {
  return `<article class="product-card"><a href="product.html?id=${product.id}" aria-label="查看${product.name}"><div class="product-image"><div class="shot shot-${product.image}" role="img" aria-label="${product.name}"></div><span class="product-badge">${product.tag}</span></div><div class="product-info"><span class="product-meta">${product.categoryName}</span><h3>${product.name}</h3><p>${product.short}</p><span class="product-price"><small>¥</small> ${product.price}</span></div></a></article>`;
}

function renderCart() {
  const container = document.querySelector('#cart-items');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + products.find(product => product.id === item.id).price * item.quantity, 0);
  document.querySelector('#cart-count').textContent = count;
  document.querySelector('#cart-total').textContent = `¥${total}`;
  container.innerHTML = cart.length ? cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    return `<div class="cart-item"><a class="cart-item-image shot shot-${product.image}" href="product.html?id=${product.id}" aria-label="查看${product.name}"></a><div class="cart-item-info"><strong>${product.name}</strong><p>${product.color} · 数量 ${item.quantity}</p><b>¥${product.price * item.quantity}</b></div><button class="cart-item-remove" type="button" data-remove="${product.id}">移除</button></div>`;
  }).join('') : '<div class="cart-empty">购物袋还是空的<br>去挑选喜欢的好物吧</div>';
}

function showToast(message) {
  const toast = document.querySelector('.toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

const drawer = document.querySelector('.cart-drawer');
const backdrop = document.querySelector('.drawer-backdrop');
function openCart() {
  backdrop.hidden = false;
  drawer.inert = false;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');
  drawer.querySelector('.drawer-close').focus();
}
function closeCart() {
  const wasOpen = drawer.classList.contains('open');
  backdrop.hidden = true;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.inert = true;
  document.body.classList.remove('drawer-open');
  if (wasOpen) document.querySelector('.cart-trigger').focus();
}
document.querySelector('.cart-trigger').addEventListener('click', openCart);
document.querySelector('.drawer-close').addEventListener('click', closeCart);
backdrop.addEventListener('click', closeCart);
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCart(); });
document.querySelector('#cart-items').addEventListener('click', event => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  cart = cart.filter(item => item.id !== button.dataset.remove);
  saveCart();
});
document.querySelector('.checkout-button').addEventListener('click', () => showToast(cart.length ? '演示商城暂不支持真实结算' : '购物袋还是空的'));
renderCart();

if (page === 'home') {
  document.querySelector('#home-products').innerHTML = products.slice(0, 4).map(productCard).join('');
}

if (page === 'category') {
  const params = new URLSearchParams(location.search);
  const types = { all: '全部好物', drink: '杯壶水具', storage: '居家收纳', daily: '生活杂货' };
  let selected = types[params.get('type')] ? params.get('type') : 'all';
  const keyword = (params.get('q') || '').trim();
  const sort = document.querySelector('#sort-products');
  document.querySelector('#header-search').value = keyword;

  function renderCatalog() {
    let shown = products.filter(product => (selected === 'all' || product.category === selected) && (!keyword || `${product.name}${product.categoryName}${product.short}`.toLowerCase().includes(keyword.toLowerCase())));
    if (sort.value === 'low') shown.sort((a, b) => a.price - b.price);
    if (sort.value === 'high') shown.sort((a, b) => b.price - a.price);
    document.querySelector('#category-title').textContent = keyword ? `“${keyword}”的搜索结果` : types[selected];
    document.querySelector('#result-count').textContent = `共 ${shown.length} 件好物`;
    document.querySelector('#catalog-products').innerHTML = shown.map(productCard).join('');
    document.querySelector('#empty-state').hidden = shown.length !== 0;
    document.querySelectorAll('.filter').forEach(button => {
      const active = button.dataset.category === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }
  document.querySelector('.category-filters').addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    selected = button.dataset.category;
    renderCatalog();
  });
  sort.addEventListener('change', renderCatalog);
  renderCatalog();
}

if (page === 'product') {
  const id = new URLSearchParams(location.search).get('id');
  const product = products.find(item => item.id === id) || products[0];
  document.title = `${product.name} | 拾常生活`;
  document.querySelector('#breadcrumb-product').textContent = product.name;
  document.querySelector('#product-detail').innerHTML = `<div class="detail-image shot shot-${product.image}" role="img" aria-label="${product.name}"></div><div class="detail-copy"><span class="product-meta">${product.categoryName} / DAILY OBJECTS</span><h1>${product.name}</h1><p class="detail-subtitle">${product.short}</p><div class="detail-price"><small>¥</small> ${product.price}</div><p class="detail-description">${product.description}</p><div class="detail-row"><span class="detail-label">颜色</span><span class="variant">${product.color}</span></div><div class="detail-row"><span class="detail-label">数量</span><div class="quantity"><button type="button" id="decrease" aria-label="减少数量" disabled>−</button><output id="quantity">1</output><button type="button" id="increase" aria-label="增加数量">+</button></div></div><button class="button button-dark add-cart" type="button">加入购物袋</button><div class="detail-promise"><span>用心挑选</span><span>日常适用</span><span>自然质感</span></div></div>`;
  document.querySelector('#product-story').innerHTML = `<p>${product.description}</p><dl><div><dt>材质</dt><dd>${product.material}</dd></div><div><dt>参考规格</dt><dd>${product.size}</dd></div><div><dt>颜色</dt><dd>${product.color}</dd></div></dl>`;
  document.querySelector('#related-products').innerHTML = products.filter(item => item.id !== product.id).slice(0, 4).map(productCard).join('');
  let quantity = 1;
  const output = document.querySelector('#quantity');
  const decrease = document.querySelector('#decrease');
  const increase = document.querySelector('#increase');
  function updateQuantity() { output.textContent = quantity; decrease.disabled = quantity === 1; increase.disabled = quantity === 99; }
  decrease.addEventListener('click', () => { quantity = Math.max(1, quantity - 1); updateQuantity(); });
  increase.addEventListener('click', () => { quantity = Math.min(99, quantity + 1); updateQuantity(); });
  document.querySelector('.add-cart').addEventListener('click', () => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) existing.quantity += quantity;
    else cart.push({ id: product.id, quantity });
    saveCart();
    showToast('已加入购物袋');
  });
}
