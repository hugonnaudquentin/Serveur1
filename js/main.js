// =============================================
//  LIVESHOP — main.js  (index.html)
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderLives();
  renderProducts();
});

function renderLives() {
  const grid = document.getElementById('lives-grid');
  if (!grid) return;
  grid.innerHTML = LIVES.map(live => `
    <a href="pages/live.html?id=${live.id}" class="live-card">
      <div class="live-thumb" style="background:${live.bg}">
        ${live.emoji}
        <span class="live-chip">🔴 LIVE</span>
        <span class="live-viewers">👁 ${live.viewers.toLocaleString()}</span>
      </div>
      <div class="live-info">
        <h3>${live.title}</h3>
        <p>Animé par ${live.host} · ${live.category}</p>
      </div>
    </a>
  `).join('');
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.slice(0, 8).map(p => `
    <div class="product-card" onclick="addToCart(${p.id})">
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <div class="price-row">
          <span class="price-new">${p.price} €</span>
          ${p.oldPrice ? `<span class="price-old">${p.oldPrice} €</span>
          <span class="badge-promo">-${Math.round((1 - p.price/p.oldPrice)*100)}%</span>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}
