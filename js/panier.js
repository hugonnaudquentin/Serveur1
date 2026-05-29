// panier.js
document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  updateCartBadge();
  renderCart();
  document.getElementById('checkout-btn').addEventListener('click', () => {
    if (!cart.length) return;

    // Récupérer le pseudo de l'utilisateur connecté
    const email = localStorage.getItem('ls_current_email');
    const users = JSON.parse(localStorage.getItem('ls_users') || '[]');
    const user  = users.find(u => u.email === email);
    const pseudo = user ? (user.pseudo || email || 'Anonyme') : 'Anonyme';

    // Enregistrer la commande avec le pseudo (utilisé par la file d'attente live)
    const order = {
      ref:     '#LS-' + String(Date.now()).slice(-5),
      date:    new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      total:   (cart.reduce((s, i) => s + i.price * i.qty, 0) + 5).toFixed(0) + ' €',
      status:  'en-cours',
      pseudo,
      items:   cart.map(i => ({ id: i.id, name: i.name, category: i.category, qty: i.qty, lang: i.lang })),
    };
    const orders = JSON.parse(localStorage.getItem('ls_orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('ls_orders', JSON.stringify(orders));

    alert(t('cart.ordered'));
    cart = [];
    saveCart();
    renderCart();
    updateCartBadge();
  });
});

function renderCart() {
  const container = document.getElementById('cart-items');
  if (!cart.length) {
    container.innerHTML = `<div class="empty-cart"><p>${t('cart.empty')}</p><a href="catalogue.html" class="btn-primary" style="display:inline-flex">${t('cart.view')}</a></div>`;
    updateTotals(0);
    return;
  }
  container.innerHTML = cart.map(item => {
    const lang = item.lang || 'FR';
    return `
    <div class="cart-line">
      <div class="cart-emoji">${item.emoji}</div>
      <div class="cart-line-info">
        <h3>${item.name} <span class="lang-badge-cart">${lang}</span></h3>
        <p>${item.category}</p>
      </div>
      <div class="cart-line-qty">
        <button onclick="updateQty(${item.id},'${lang}',-1)">−</button>
        <span>${item.qty}</span>
        <button onclick="updateQty(${item.id},'${lang}',1)">+</button>
      </div>
      <span class="cart-line-price">${(item.price * item.qty).toFixed(2).replace('.',',')} €</span>
      <button class="remove-btn" onclick="removeItem(${item.id},'${lang}')" aria-label="Supprimer">✕</button>
    </div>`;
  }).join('');
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  updateTotals(subtotal);
}

function updateTotals(subtotal) {
  const shipping = subtotal > 0 ? 5 : 0;
  document.getElementById('subtotal').textContent = subtotal.toFixed(0) + ' €';
  document.getElementById('shipping').textContent = shipping + ' €';
  document.getElementById('total').textContent = (subtotal + shipping).toFixed(0) + ' €';
}

function updateQty(id, lang, delta) {
  const item = cart.find(i => i.id === id && (i.lang || 'FR') === lang);
  if (!item) return;
  item.qty = Math.max(1, Math.min(CART_MAX_QTY, item.qty + delta));
  saveCart();
  renderCart();
  updateCartBadge();
}

function removeItem(id, lang) {
  cart = cart.filter(i => !(i.id === id && (i.lang || 'FR') === lang));
  saveCart();
  renderCart();
  updateCartBadge();
}
