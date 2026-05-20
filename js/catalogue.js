// catalogue.js
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  applyFilters();
});

function updatePriceLabel() {
  const v = document.getElementById('price-range').value;
  document.getElementById('price-label').textContent = v + ' €';
}

function applyFilters() {
  const checkedCats = [...document.querySelectorAll('.filter-group input[type=checkbox]:not(#promo-only):checked')].map(el => el.value);
  const maxPrice = +document.getElementById('price-range').value;
  const promoOnly = document.getElementById('promo-only').checked;
  let filtered = PRODUCTS.filter(p => {
    if (checkedCats.length && !checkedCats.includes(p.category)) return false;
    if (p.price > maxPrice) return false;
    if (promoOnly && !p.oldPrice) return false;
    return true;
  });
  renderCatalogue(filtered);
  document.getElementById('count-label').textContent = filtered.length + ' produit' + (filtered.length > 1 ? 's' : '');
}

function renderCatalogue(products) {
  const grid = document.getElementById('catalogue-grid');
  if (!products.length) { grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:40px 0">Aucun produit trouvé.</p>'; return; }
  grid.innerHTML = products.map(p => `
    <div class="product-card" onclick="addToCart(${p.id}); this.querySelector('.add-flash').style.opacity=1; setTimeout(()=>this.querySelector('.add-flash').style.opacity=0,1000)">
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p style="font-size:12px;color:var(--text-muted);margin-bottom:6px">${p.category}</p>
        <div class="price-row">
          <span class="price-new">${p.price} €</span>
          ${p.oldPrice ? `<span class="price-old">${p.oldPrice} €</span><span class="badge-promo">-${Math.round((1-p.price/p.oldPrice)*100)}%</span>` : ''}
        </div>
        <div class="add-flash" style="opacity:0;transition:opacity 0.3s;font-size:12px;color:#1D9E75;margin-top:6px;font-weight:500">✓ Ajouté au panier</div>
      </div>
    </div>
  `).join('');
}
