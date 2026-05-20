// =============================================
//  LIVESHOP — main.js  (index.html)
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  updateCartBadge();
  renderLives();
  renderProducts();
});

function setCardLang(btn, lang) {
  const card = btn.closest('.product-card');
  card.dataset.lang = lang;
  card.querySelectorAll('.lang-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function renderLives() {
  const grid = document.getElementById('lives-grid');
  if (!grid) return;
  grid.innerHTML = LIVES.map(live => {
    const gc = GAME_COLORS[live.category] || {};
    return `
    <a href="pages/live.html" class="live-card">
      <div class="live-thumb" style="background:${live.bg}">
        <span style="font-size:40px;opacity:0.85">${live.emoji}</span>
        <span class="live-chip">🔴 LIVE</span>
        <span class="live-viewers">👁 ${live.viewers.toLocaleString()}</span>
      </div>
      <div class="live-info">
        <span class="game-badge"
              style="background:${gc.bg};border:1px solid ${gc.border};color:${gc.text};font-size:10px">
          ${live.category}
        </span>
        <h3>${live.title}</h3>
        <p>${t('live.hosted')} ${live.host}</p>
      </div>
    </a>`;
  }).join('');
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.slice(0, 8).map(p => `
    <div class="product-card" data-lang="FR" onclick="addToCart(${p.id}, this.dataset.lang)">
      <div class="product-img">${imgOrEmoji(p)}</div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <div class="price-row">
          <span class="price-new">${p.price.toFixed(2).replace('.',',')} €</span>
          ${p.oldPrice ? `<span class="price-old">${p.oldPrice.toFixed(2).replace('.',',')} €</span>
          <span class="badge-promo">-${Math.round((1 - p.price/p.oldPrice)*100)}%</span>` : ''}
        </div>
        <div class="lang-selector">
          <button class="lang-pill active" onclick="setCardLang(this,'FR');event.stopPropagation()">FR</button>
          <button class="lang-pill"        onclick="setCardLang(this,'EN');event.stopPropagation()">EN</button>
        </div>
      </div>
    </div>
  `).join('');
}
