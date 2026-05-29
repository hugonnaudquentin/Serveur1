// catalogue.js
document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  updateCartBadge();
  applyFilters();
});

function updatePriceLabel() {
  const v = parseFloat(document.getElementById('price-range').value).toFixed(2).replace('.', ',');
  document.getElementById('price-label').textContent = v + ' €';
}

function applyFilters() {
  const checkedGames = [...document.querySelectorAll('.filter-group input[type=checkbox]:not(#promo-only):checked')].map(el => el.value);
  const maxPrice = +document.getElementById('price-range').value;
  const promoOnly = document.getElementById('promo-only').checked;

  let filtered = PRODUCTS.filter(p => {
    if (p.hidden) return false;
    if (checkedGames.length && !checkedGames.includes(p.category)) return false;
    if (p.price > maxPrice) return false;
    if (promoOnly && !p.oldPrice) return false;
    return true;
  });

  renderCatalogue(filtered);
  const word = filtered.length > 1 ? t('cat.products') : t('cat.product');
  document.getElementById('count-label').textContent = filtered.length + ' ' + word;
}

// GAME_COLORS est défini dans data.js

/** Retourne l'id du live correspondant à une catégorie */
function getLiveId(category) {
  const live = LIVES.find(l => l.category === category);
  return live ? live.id : LIVES[0].id;
}

function renderCatalogue(products) {
  const grid = document.getElementById('catalogue-grid');
  if (!products.length) {
    grid.innerHTML = `<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:40px 0">${t('cat.none')}</p>`;
    return;
  }

  grid.innerHTML = products.map(p => {
    const gc     = GAME_COLORS[p.category] || { bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.1)', text: '#888' };
    const liveId = getLiveId(p.category);
    return `
    <div class="product-card product-card--link" data-lang="FR"
         onclick="window.location.href='live.html?live=${liveId}'">
      <div class="product-img">${imgOrEmoji(p)}</div>
      <div class="product-body">
        <span class="game-badge" style="background:${gc.bg};border:1px solid ${gc.border};color:${gc.text}">${p.category}</span>
        <h3>${p.name}</h3>
        <p style="font-size:11px;color:var(--text-muted);margin-bottom:6px">${p.series}</p>
        <div class="price-row">
          <span class="price-new">${p.price.toFixed(2).replace('.',',')} €</span>
          ${p.oldPrice ? `<span class="price-old">${p.oldPrice.toFixed(2).replace('.',',')} €</span><span class="badge-promo">-${Math.round((1-p.price/p.oldPrice)*100)}%</span>` : ''}
        </div>
        <div class="lang-selector" onclick="event.stopPropagation()">
          <button class="lang-pill active" onclick="setCardLang(this,'FR')">FR</button>
          <button class="lang-pill"        onclick="setCardLang(this,'EN')">EN</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

/** Met à jour la langue sélectionnée sur une carte produit */
function setCardLang(btn, lang) {
  const card = btn.closest('.product-card');
  card.dataset.lang = lang;
  card.querySelectorAll('.lang-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}
