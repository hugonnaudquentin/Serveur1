// panier.js
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderCart();
  document.getElementById('checkout-btn').addEventListener('click', () => {
    alert('🎉 Commande passée ! Merci pour votre achat.');
    cart = [];
    saveCart();
    renderCart();
    updateCartBadge();
  });
});

function renderCart() {
  const container = document.getElementById('cart-items');
  if (!cart.length) {
    container.innerHTML = `<div class="empty-cart"><p>Votre panier est vide.</p><a href="catalogue.html" class="btn-primary" style="display:inline-flex">Voir le catalogue</a></div>`;
    updateTotals(0);
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-line">
      <div class="cart-emoji">${item.emoji}</div>
      <div class="cart-line-info">
        <h3>${item.name}</h3>
        <p>${item.category}</p>
      </div>
      <div class="cart-line-qty">
        <button onclick="updateQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="updateQty(${item.id}, 1)">+</button>
      </div>
      <span class="cart-line-price">${(item.price * item.qty).toFixed(0)} €</span>
      <button class="remove-btn" onclick="removeItem(${item.id})" aria-label="Supprimer">✕</button>
    </div>
  `).join('');
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  updateTotals(subtotal);
}

function updateTotals(subtotal) {
  const shipping = subtotal > 0 ? 5 : 0;
  document.getElementById('subtotal').textContent = subtotal.toFixed(0) + ' €';
  document.getElementById('shipping').textContent = shipping + ' €';
  document.getElementById('total').textContent = (subtotal + shipping).toFixed(0) + ' €';
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
  updateCartBadge();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
  updateCartBadge();
}
