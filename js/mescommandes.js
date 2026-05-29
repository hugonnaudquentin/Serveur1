// =============================================
//  LIVESHOP — mescommandes.js
// =============================================

let _currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  updateCartBadge();

  // Redirige vers la connexion si non connecté
  if (!localStorage.getItem('ls_current_email')) {
    window.location.href = 'connexion.html';
    return;
  }

  renderOrders();
});

function filterOrders(status, btn) {
  _currentFilter = status;
  document.querySelectorAll('.mc-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderOrders();
}

async function renderOrders() {
  const container = document.getElementById('mc-list');
  container.innerHTML = '<div class="mc-empty"><div class="mc-empty-icon">⏳</div><p>Chargement…</p></div>';

  let orders = [];
  try {
    const email = localStorage.getItem('ls_current_email');
    if (email) {
      orders = await apiGetOrders(email);
      // Normalise les clés API → format UI
      orders = orders.map(o => ({
        ref:       o.ref,
        date:      o.date,
        product:   o.product,
        lang:      o.lang,
        qty:       o.qty,
        unitPrice: o.unit_price,
        total:     o.total,
        status:    o.status,
      }));
    }
  } catch (err) {
    // Fallback localStorage si API indisponible
    orders = JSON.parse(localStorage.getItem('ls_orders') || '[]');
  }

  if (_currentFilter !== 'all') {
    orders = orders.filter(o => o.status === _currentFilter);
  }

  if (!orders.length) {
    container.innerHTML = `
      <div class="mc-empty">
        <div class="mc-empty-icon">📭</div>
        <p>${_currentFilter === 'all' ? t('mc.empty.all') : t('mc.empty.filter')}</p>
        <a href="live.html" class="btn-primary" style="margin-top:16px;display:inline-flex">
          ${t('mc.join')}
        </a>
      </div>`;
    return;
  }

  container.innerHTML = orders.map(o => `
    <div class="mc-item">
      <div class="mc-item-left">
        <span class="mc-ref">${o.ref}</span>
        <span class="mc-product">${o.product || '—'}${o.qty > 1 ? ' <span class="mc-qty">× ' + o.qty + '</span>' : ''}</span>
        ${o.lang && o.lang !== '—' ? `<span class="mc-lang">${o.lang}</span>` : ''}
        <span class="mc-date">${o.date}</span>
      </div>
      <div class="mc-item-right">
        <span class="mc-status status-${o.status}">
          ${ o.status === 'en-attente-paiement'       ? t('status.waiting_payment')
           : o.status === 'file-d-attente'            ? t('status.queue')
           : o.status === 'en-cours'                  ? t('status.in_progress')
           : o.status === 'ouvert'                    ? t('status.open')
           : o.status === 'ouvert-sans-livraison'     ? t('status.open_no_ship')
           : o.status === 'ouvert-livraison-en-cours' ? t('status.open_shipping')
           : t('status.delivered') }
        </span>
        <span class="mc-total">${o.total}</span>
      </div>
    </div>
  `).join('');
}
