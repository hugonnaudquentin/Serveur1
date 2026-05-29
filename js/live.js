// =============================================
//  LIVESHOP — live.js  (3 lives indépendants)
// =============================================

// ── File d'attente par jeu ───────────────────────────────────────────────
const WAITLIST_DATA = {
  'Pokémon':   [],
  'One Piece': [],
  'Magic':     [],
};


// État de la file par live (clé : liveId — un live = une catégorie)
const WAITLIST_STATE = {};
LIVES.forEach(l => { WAITLIST_STATE[l.id] = [...WAITLIST_DATA[l.category]]; });

// ── Messages de chat par jeu ─────────────────────────────────────────────
const CHAT_DATA = {
  'Pokémon': {
    init: [
      { user: "Marie L.",  color: "#a855f7", initials: "ML", text: "Incroyable ce Charizard en foil 🔥" },
      { user: "Julien D.", color: "#1D9E75", initials: "JD", text: "SV035 c'est le meilleur set 💯" },
      { user: "Sophie A.", color: "#D85A30", initials: "SA", text: "J'ai eu un EX hier dans mon booster !" },
      { user: "Thomas M.", color: "#378ADD", initials: "TM", text: "Prix parfait pour du 151 !" },
      { user: "Clara L.",  color: "#BA7517", initials: "CL", text: "Combien de boosters dans la boîte ?" },
      { user: "Nico B.",   color: "#E24B4A", initials: "NB", text: "Forces Temporelles ou 151 ? 🤔" },
    ],
    auto: [
      { user: "Lena R.",  initials: "LR", color: "#0F6E56", text: "Réimpression de 151 prévue ?" },
      { user: "Max P.",   initials: "MP", color: "#185FA5", text: "Je commande 10 boosters !" },
      { user: "Ambre C.", initials: "AC", color: "#993C1D", text: "Flip ! Flip ! Flip ! 😍" },
      { user: "Kévin S.", initials: "KS", color: "#534AB7", text: "EX en vue ? 👀" },
      { user: "Inès B.",  initials: "IB", color: "#854F0B", text: "Mascarade aussi dispo ?" },
    ],
  },
  'One Piece': {
    init: [
      { user: "LuffyFan",  color: "#ef4444", initials: "LF", text: "OP-09 c'est trop bien 🔥" },
      { user: "ZoroKing",  color: "#1D9E75", initials: "ZK", text: "Shanks Leader en vue ?" },
      { user: "NamiCrew",  color: "#D85A30", initials: "NC", text: "Mon SR Luffy est magnifique 🔥" },
      { user: "SanjiFan",  color: "#378ADD", initials: "SF", text: "OP-10 disponible bientôt ?" },
      { user: "RobinD.",   color: "#BA7517", initials: "RD", text: "Romance Dawn encore dispo ?" },
      { user: "ChopperM.", color: "#E24B4A", initials: "CM", text: "EV par booster c'est combien ? 👀" },
    ],
    auto: [
      { user: "AceFire",   initials: "AF", color: "#0F6E56", text: "Paramount War trop cher en secondaire" },
      { user: "BrookSoul", initials: "BS", color: "#185FA5", text: "Je veux du OP-01 !! 😤" },
      { user: "FrankyS.",  initials: "FS", color: "#993C1D", text: "Foil alternate art 🤩" },
      { user: "UsoGod",    initials: "UG", color: "#534AB7", text: "J'achète tout OP-09 !" },
      { user: "NamiTr.",   initials: "NT", color: "#854F0B", text: "Les Four Emperors sont incroyables !" },
    ],
  },
  'Magic': {
    init: [
      { user: "Tarmogoyf", color: "#c084fc", initials: "TG", text: "Modern Horizons 3 est chargé 💎" },
      { user: "LilianaF.", color: "#1D9E75", initials: "LF", text: "Bloomburrow est magnifique 🌸" },
      { user: "JaceM.",    color: "#378ADD", initials: "JM", text: "Draft ou sealed ce soir ?" },
      { user: "GarrukW.",  color: "#D85A30", initials: "GW", text: "EV par booster MH3 ?" },
      { user: "ChandraF.", color: "#BA7517", initials: "CF", text: "Foundations parfait pour débuter 👍" },
      { user: "NissaR.",   color: "#E24B4A", initials: "NR", text: "Karlov Manor les arts sont 🔥" },
    ],
    auto: [
      { user: "ElspethSk.", initials: "ES", color: "#0F6E56", text: "Restockage MH3 prévu ?" },
      { user: "TeferiH.",   initials: "TH", color: "#185FA5", text: "OTJ c'est sous-coté !" },
      { user: "SorinM.",    initials: "SM", color: "#993C1D", text: "Duskmourn trop bon 🏚️" },
      { user: "AjaniG.",    initials: "AG", color: "#534AB7", text: "Je commande direct !" },
      { user: "KioraM.",    initials: "KM", color: "#854F0B", text: "Planeswalker en rare possible ?" },
    ],
  },
};

// ── État indépendant par live ─────────────────────────────────────────────
const LIVE_STATE = {};
LIVES.forEach(live => {
  LIVE_STATE[live.id] = {
    viewers:       live.viewers,
    playing:       false,
    elapsed:       0,
    timerInterval: null,
    chat:          [...CHAT_DATA[live.category].init],
  };
});

let currentLiveId = LIVES[0].id;
let currentProduct = null;
let qty  = 1;
let currentLang = 'FR';

// ── Initialisation ────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  updateCartBadge();
  renderLiveTabs();

  // Lire le paramètre ?live= dans l'URL (depuis catalogue)
  const params    = new URLSearchParams(window.location.search);
  const liveParam = parseInt(params.get('live'));
  const startId   = LIVES.find(l => l.id === liveParam) ? liveParam : LIVES[0].id;
  switchLive(startId);

  startViewerFluctuation();
  startAutoChats();

  // Aligner la hauteur du panel waitlist sur la vidéo
  requestAnimationFrame(matchWaitlistHeight);
  window.addEventListener('resize', matchWaitlistHeight);

  document.getElementById('play-btn').addEventListener('click', togglePlay);
  document.getElementById('order-modal-overlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeOrderModal();
  });
  document.getElementById('register-modal-overlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeLiveModal('register-modal-overlay');
  });
  document.getElementById('profile-modal-overlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeLiveModal('profile-modal-overlay');
  });
  document.getElementById('delivery-modal-overlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) answerDelivery(false);
  });
  document.getElementById('send-btn').addEventListener('click', sendMessage);
  document.getElementById('chat-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage();
  });
});

// ── Rendu des onglets (3 cartes mini-caméra) ──────────────────────────────
function renderLiveTabs() {
  const container = document.getElementById('live-tabs');
  container.innerHTML = LIVES.map(live => {
    const gc    = GAME_COLORS[live.category] || {};
    const state = LIVE_STATE[live.id];
    const isActive = live.id === currentLiveId;
    return `
    <button class="live-tab-card${isActive ? ' active' : ''}"
            data-id="${live.id}" onclick="switchLive(${live.id})">
      <div class="ltc-thumb" style="background:${live.bg}">
        <span class="ltc-emoji">${live.emoji}</span>
        <span class="live-chip" style="font-size:9px;padding:2px 7px">🔴 LIVE</span>
      </div>
      <div class="ltc-info">
        <span class="game-badge ltc-badge"
              style="background:${gc.bg};border:1px solid ${gc.border};color:${gc.text}">
          ${live.category}
        </span>
        <p class="ltc-title">${live.title}</p>
        <small>${live.host} &nbsp;·&nbsp;
          <span id="tab-viewers-${live.id}">👁 ${state.viewers.toLocaleString()}</span>
        </small>
      </div>
    </button>`;
  }).join('');
}

// ── Changement de live ────────────────────────────────────────────────────
function switchLive(id) {
  // Pause et sauvegarde du live précédent
  const prev = LIVE_STATE[currentLiveId];
  if (prev && prev.playing) {
    clearInterval(prev.timerInterval);
    prev.timerInterval = null;
    prev.playing = false;
  }

  currentLiveId = id;
  const live  = LIVES.find(l => l.id === id);
  const state = LIVE_STATE[id];

  // Mise à jour des onglets
  document.querySelectorAll('.live-tab-card').forEach(el =>
    el.classList.toggle('active', +el.dataset.id === id)
  );

  // Caméra : fond + emoji watermark + barre hôte
  const screen = document.getElementById('player-screen');
  screen.style.background = live.bg;
  document.getElementById('player-emoji-bg').textContent  = live.emoji;
  document.getElementById('player-host-bar').textContent  = live.title + ' — ' + t('live.hosted') + ' ' + live.host;
  document.getElementById('viewers').textContent          = '👁 ' + state.viewers.toLocaleString();
  document.getElementById('play-btn').textContent         = state.playing ? '⏸' : '▶';

  // Barre de progression
  const fill = document.getElementById('prog-fill');
  const time = document.getElementById('prog-time');
  if (fill) fill.style.width = Math.min(100, (state.elapsed / 3600) * 100) + '%';
  if (time) {
    const m = String(Math.floor(state.elapsed / 60)).padStart(2, '0');
    const s = String(state.elapsed % 60).padStart(2, '0');
    time.textContent = m + ':' + s;
  }

  // Produits filtrés par jeu
  const gameProducts = PRODUCTS.filter(p => p.category === live.category && !p.hidden);
  currentProduct = gameProducts[0] || PRODUCTS[0];
  renderLiveProducts(gameProducts);
  updateBuyPanel(currentProduct);

  // File d'attente filtrée par jeu
  renderWaitlist(id);

  // Carousel filtré par jeu
  renderCarousel(live.category);

  // Chat du live
  renderChat(state.chat);
}

// ── Produits du live ──────────────────────────────────────────────────────
function renderLiveProducts(gameProducts) {
  const row = document.getElementById('live-products-row');
  row.innerHTML = gameProducts.map(p => `
    <div class="lp-card${currentProduct && p.id === currentProduct.id ? ' active' : ''}"
         id="lp-${p.id}" onclick="selectProduct(PRODUCTS.find(x=>x.id===${p.id}))">
      <div class="lp-img">${imgOrEmoji(p)}</div>
      <div class="lp-info">
        <p>${p.name}</p>
        <span>${p.price.toFixed(2).replace('.', ',')} €</span>
      </div>
    </div>
  `).join('');
}

function selectProduct(p) {
  if (!p) return;
  currentProduct = p;
  updateBuyPanel(p);
  document.querySelectorAll('.lp-card').forEach(el => el.classList.remove('active'));
  const lp = document.getElementById('lp-' + p.id);
  if (lp) lp.classList.add('active');
}

function updateBuyPanel(p) {
  if (!p) return;
  const fmt = v => v.toFixed(2).replace('.', ',') + ' €';
  document.getElementById('buy-img-wrap').innerHTML = imgOrEmoji(p);
  document.getElementById('buy-name').textContent   = p.name;
  document.getElementById('buy-price').textContent  = fmt(p.price);
  qty = 1;
  document.getElementById('qty-val').textContent = 1;
  // Réinitialise la langue à FR et met à jour la liste déroulante
  currentLang = 'FR';
  const sel = document.getElementById('live-lang-select');
  if (sel) {
    sel.innerHTML = `
      <option value="FR">${p.name} / ${t('live.lang.fr')}</option>
      <option value="EN">${p.name} / ${t('live.lang.en')}</option>
    `;
    sel.value = 'FR';
  }
}

// ── Quantité + ajout panier ───────────────────────────────────────────────
function changeQty(delta) {
  qty = Math.max(1, Math.min(CART_MAX_QTY, qty + delta));
  document.getElementById('qty-val').textContent = qty;
}

function addCurrentToCart() {
  if (!currentProduct) return;
  checkAuthBeforeOrder();
}

// ── Auth & profil avant commande ─────────────────────────────────────────
function checkAuthBeforeOrder() {
  const email = localStorage.getItem('ls_current_email');
  if (!email) { openLiveRegisterModal(); return; }

  const users = JSON.parse(localStorage.getItem('ls_users') || '[]');
  const user  = users.find(u => u.email === email);
  if (!user)  { openLiveRegisterModal(); return; }

  const missing = [];
  if (!user.nom?.trim())        missing.push({ key: 'nom',        label: 'Nom',          type: 'text' });
  if (!user.prenom?.trim())     missing.push({ key: 'prenom',     label: 'Prénom',       type: 'text' });
  if (!user.pseudo?.trim())     missing.push({ key: 'pseudo',     label: 'Pseudo',       type: 'text' });
  if (!user.adresse?.trim())    missing.push({ key: 'adresse',    label: 'Adresse',      type: 'text' });
  if (!user.codePostal?.trim()) missing.push({ key: 'codePostal', label: 'Code postal',  type: 'text' });
  if (!user.ville?.trim())      missing.push({ key: 'ville',      label: 'Ville',        type: 'text' });
  if (!user.pays?.trim())       missing.push({ key: 'pays',       label: 'Pays',         type: 'text' });

  if (missing.length > 0) { openLiveProfileModal(missing); return; }
  openOrderModal();
}

function openLiveRegisterModal() {
  document.getElementById('reg-email').value       = '';
  document.getElementById('reg-password').value    = '';
  document.getElementById('reg-error').textContent = '';
  document.getElementById('register-modal-overlay').classList.add('open');
}

function closeLiveModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

function submitLiveRegister() {
  const email    = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const errEl    = document.getElementById('reg-error');

  if (!email || !password) {
    errEl.textContent = 'Veuillez remplir tous les champs.';
    return;
  }
  if (password.length < 6) {
    errEl.textContent = 'Le mot de passe doit contenir au moins 6 caractères.';
    return;
  }

  const users = JSON.parse(localStorage.getItem('ls_users') || '[]');
  if (users.find(u => u.email === email)) {
    errEl.textContent = 'Un compte avec cet e-mail existe déjà.';
    return;
  }

  const newUser = {
    email,
    password,
    pseudo:     '',
    prenom:     '',
    nom:        '',
    tel:        '',
    adresse:    '',
    codePostal: '',
    ville:      '',
    pays:       '',
    createdAt:  new Date().toISOString(),
  };
  users.push(newUser);
  localStorage.setItem('ls_users', JSON.stringify(users));
  localStorage.setItem('ls_current_email', email);

  closeLiveModal('register-modal-overlay');
  updateNavWelcome();
  updateNavAuth();

  // Enchaîne sur la vérification du profil
  checkAuthBeforeOrder();
}

function openLiveProfileModal(missingFields) {
  const container = document.getElementById('profile-modal-fields');
  container.innerHTML = missingFields.map(f => `
    <div class="auth-field" style="margin-top:12px">
      <label>${f.label}</label>
      <input type="${f.type}" id="pf-${f.key}" placeholder="${f.label}" />
    </div>
  `).join('');
  document.getElementById('profile-error').textContent = '';
  // Mémorise la liste des champs manquants sur l'overlay
  document.getElementById('profile-modal-overlay').dataset.fields = JSON.stringify(missingFields);
  document.getElementById('profile-modal-overlay').classList.add('open');
}

function submitLiveProfile() {
  const overlay       = document.getElementById('profile-modal-overlay');
  const missingFields = JSON.parse(overlay.dataset.fields || '[]');
  const errEl         = document.getElementById('profile-error');

  // Validation : tous les champs doivent être renseignés
  for (const f of missingFields) {
    const val = (document.getElementById('pf-' + f.key)?.value || '').trim();
    if (!val) {
      errEl.textContent = 'Veuillez renseigner votre ' + f.label.toLowerCase() + '.';
      return;
    }
  }

  // Vérification unicité du pseudo
  const pseudoInput = document.getElementById('pf-pseudo');
  if (pseudoInput) {
    const newPseudo = pseudoInput.value.trim();
    const email     = localStorage.getItem('ls_current_email');
    const allUsers  = JSON.parse(localStorage.getItem('ls_users') || '[]');
    const taken     = allUsers.some(u => u.email !== email && u.pseudo?.toLowerCase() === newPseudo.toLowerCase());
    if (taken) {
      errEl.textContent = 'Ce pseudo est déjà utilisé par un autre membre.';
      pseudoInput.focus();
      return;
    }
  }

  // Sauvegarde dans le profil utilisateur
  const email = localStorage.getItem('ls_current_email');
  const users = JSON.parse(localStorage.getItem('ls_users') || '[]');
  const idx   = users.findIndex(u => u.email === email);
  if (idx === -1) { errEl.textContent = 'Erreur : utilisateur introuvable.'; return; }

  for (const f of missingFields) {
    users[idx][f.key] = document.getElementById('pf-' + f.key).value.trim();
  }
  localStorage.setItem('ls_users', JSON.stringify(users));

  // Met à jour le pseudo dans la navbar si nouvellement défini
  updateNavWelcome();

  closeLiveModal('profile-modal-overlay');
  openOrderModal();
}

// ── Modal de confirmation ─────────────────────────────────────────────────
function openOrderModal() {
  const p    = currentProduct;
  const fmt  = v => v.toFixed(2).replace('.', ',') + ' €';
  const lang = currentLang;

  document.getElementById('modal-img').innerHTML        = imgOrEmoji(p);
  document.getElementById('modal-name').textContent     = p.name;
  document.getElementById('modal-lang').textContent     = lang === 'FR' ? '🇫🇷 Cartes françaises' : '🇬🇧 Cartes anglaises';
  document.getElementById('modal-qty').textContent      = qty;
  document.getElementById('modal-unit-price').textContent = fmt(p.price);
  document.getElementById('modal-total').textContent    = fmt(p.price * qty);
  document.getElementById('modal-error').textContent    = '';

  document.getElementById('order-modal-overlay').classList.add('open');
}

function closeOrderModal() {
  document.getElementById('order-modal-overlay').classList.remove('open');
}

// ── Processeur séquentiel de la file d'attente ───────────────────────────
const _queueBusy = {}; // liveId → true si une commande est en cours de traitement

function tryProcessNext(liveId) {
  if (_queueBusy[liveId]) return; // une commande est déjà en traitement

  // Première commande en attente, triée par ref croissante (uniquement les vraies commandes avec ref)
  const next = (WAITLIST_STATE[liveId] || [])
    .filter(o => o.status === 'file-d-attente' && o.ref)
    .sort((a, b) => {
      return (parseInt((a.ref || '').replace(/\D/g, ''), 10) || 0)
           - (parseInt((b.ref || '').replace(/\D/g, ''), 10) || 0);
    })[0];

  if (!next) return; // file vide

  _queueBusy[liveId] = true;

  // → "en-cours" dans localStorage + BDD
  const stored1 = JSON.parse(localStorage.getItem('ls_orders') || '[]');
  const idx1    = stored1.findIndex(o => o.ref === next.ref);
  if (idx1 !== -1) { stored1[idx1].status = 'en-cours'; localStorage.setItem('ls_orders', JSON.stringify(stored1)); }
  apiUpdateOrderStatus(next.ref, 'en-cours').catch(() => {});

  // → "ouvert" après 10 s : retire de la file, libère le verrou, traite la suivante
  const capturedRef = next.ref;
  setTimeout(() => {
    const stored2 = JSON.parse(localStorage.getItem('ls_orders') || '[]');
    const idx2    = stored2.findIndex(o => o.ref === capturedRef);
    if (idx2 !== -1) { stored2[idx2].status = 'ouvert'; localStorage.setItem('ls_orders', JSON.stringify(stored2)); }
    apiUpdateOrderStatus(capturedRef, 'ouvert').catch(() => {});

    // Retire de la file maintenant que la commande est traitée
    WAITLIST_STATE[liveId] = WAITLIST_STATE[liveId].filter(o => o.ref !== capturedRef);
    if (currentLiveId === liveId) renderWaitlist(liveId);

    openDeliveryModal(capturedRef);

    _queueBusy[liveId] = false;
    tryProcessNext(liveId); // commande suivante
  }, 10000);
}

function confirmOrder() {
  const user = getCurrentUser();
  if (!user) { document.getElementById('modal-error').textContent = 'Erreur : utilisateur introuvable.'; return; }

  const p         = currentProduct;
  const now       = new Date();
  const date      = now.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const langLabel = currentLang === 'FR' ? 'Cartes françaises' : 'Cartes anglaises';
  const unitPrice = p.price.toFixed(2).replace('.', ',') + ' €';
  const live      = LIVES.find(l => l.id === currentLiveId);

  // Une commande par unité
  for (let i = 0; i < qty; i++) {
    const nextNum        = (parseInt(localStorage.getItem('ls_order_counter') || '0', 10) + 1);
    localStorage.setItem('ls_order_counter', String(nextNum));
    const ref            = '#LS-' + String(nextNum).padStart(5, '0');
    const capturedRef    = ref;
    const capturedLiveId = currentLiveId;

    const orderData = {
      ref,
      date,
      product:    p.name,
      lang:       langLabel,
      qty:        1,
      unitPrice,
      total:      unitPrice,
      status:     'en-attente-paiement',
      liveId:     currentLiveId,
      userEmail:  user.email,
      userPseudo: user.pseudo || '',
    };

    // 1. Création en BDD + localStorage (cache UI)
    apiCreateOrder(orderData).catch(err => console.warn('API order:', err));
    const orders = JSON.parse(localStorage.getItem('ls_orders') || '[]');
    orders.unshift(orderData);
    localStorage.setItem('ls_orders', JSON.stringify(orders));

    // 2. Après 5 s → "file-d-attente" + entrée dans le panel + déclenchement du processeur
    setTimeout(() => {
      const s1 = JSON.parse(localStorage.getItem('ls_orders') || '[]');
      const i1 = s1.findIndex(o => o.ref === capturedRef);
      if (i1 !== -1) { s1[i1].status = 'file-d-attente'; localStorage.setItem('ls_orders', JSON.stringify(s1)); }
      apiUpdateOrderStatus(capturedRef, 'file-d-attente').catch(() => {});
      if (live) {
        WAITLIST_STATE[capturedLiveId].unshift({
          user:    user.pseudo || user.email,
          product: p.name,
          qty:     1,
          ago:     'à l\'instant',
          status:  'file-d-attente',
          ref:     capturedRef,
        });
        if (currentLiveId === capturedLiveId) renderWaitlist(capturedLiveId);
      }
      tryProcessNext(capturedLiveId);
    }, 5000);
  }

  closeOrderModal();

  // Feedback sur le bouton
  const btn = document.querySelector('.buy-panel .btn-primary');
  if (btn) {
    btn.textContent      = t('order.confirmed');
    btn.style.background = '#1D9E75';
    setTimeout(() => { btn.textContent = t('live.add'); btn.style.background = ''; }, 2500);
  }
}

/** Sélecteur de langue du booster via la liste déroulante */
function setLiveLangSelect(value) {
  currentLang = value;
}

// ── Alignement hauteur waitlist = vidéo ──────────────────────────────────
function matchWaitlistHeight() {
  const screen  = document.getElementById('player-screen');
  const panel   = document.querySelector('.waitlist-panel');
  if (!screen || !panel) return;
  panel.style.height = screen.offsetHeight + 'px';
}

// ── File d'attente ────────────────────────────────────────────────────────
function renderWaitlist(liveId) {
  const body  = document.getElementById('waitlist-body');
  const count = document.getElementById('waitlist-count');
  if (!body) return;

  const orders = (WAITLIST_STATE[liveId] || [])
    .filter(o => o.status === 'file-d-attente')
    .sort((a, b) => {
      const numA = parseInt((a.ref || '').replace(/\D/g, ''), 10) || 0;
      const numB = parseInt((b.ref || '').replace(/\D/g, ''), 10) || 0;
      return numA - numB;
    });
  const word   = orders.length > 1 ? t('waitlist.orders') : t('waitlist.order');
  if (count) count.textContent = orders.length + ' ' + word;

  if (!orders.length) {
    body.innerHTML = '<p class="waitlist-empty">' + t('waitlist.empty') + '</p>';
    return;
  }

  body.innerHTML = orders.map((o, i) => `
    <div class="waitlist-item">
      <span class="wl-position${i === 0 ? ' wl-position--next' : ''}">${i === 0 ? t('waitlist.next') : i + 1}</span>
      <div class="wl-info">
        <p class="wl-user">${o.user}</p>
        <p class="wl-product">${o.product}</p>
      </div>
    </div>
  `).join('');
}


// ── Carousel Top Ouvertures ───────────────────────────────────────────────
let _carouselOffset  = 0;
let _carouselPaused  = false;
let _carouselHalfW   = 0;
let _carouselRunning = false;

function renderCarousel(category) {
  const track = document.getElementById('carousel-track');
  if (!track) return;

  // Filtrer les cartes selon la catégorie du live actif
  const filtered = TOP_OPENINGS.filter(c => c.game === category);

  // Dupliquer suffisamment pour un défilement fluide (min 10 items visibles)
  const repeat   = Math.ceil(10 / filtered.length) + 1;
  const allCards = Array.from({ length: repeat }, () => filtered).flat();

  const cardHTML = allCards.map((c, i) => `
    <div class="opening-card">
      <div class="opening-img" style="background:${c.color}11">
        <span>${c.emoji}</span>
      </div>
      <div class="opening-body">
        <div class="opening-rank-row">
          <span class="opening-rank">#${c.rank}</span>
          <span class="opening-value" style="color:${c.color}">${c.value}</span>
        </div>
        <p class="opening-name">${c.name}</p>
        <span class="opening-game" style="color:${c.color}">${c.game} · ${c.rarity}</span>
      </div>
    </div>
  `).join('');

  // Duplication ×2 pour boucle infinie sans saut
  track.innerHTML = cardHTML + cardHTML;
  _carouselOffset = 0;

  // Pause au survol (une seule fois)
  const wrap = track.closest('.carousel-wrap');
  if (wrap && !wrap.dataset.hoverBound) {
    wrap.dataset.hoverBound = '1';
    wrap.addEventListener('mouseenter', () => { _carouselPaused = true;  });
    wrap.addEventListener('mouseleave', () => { _carouselPaused = false; });
  }

  // Mesure la largeur réelle après rendu et démarre l'animation une seule fois
  requestAnimationFrame(() => {
    _carouselHalfW = track.scrollWidth / 2;
    if (!_carouselRunning) {
      _carouselRunning = true;
      _animateCarousel();
    }
  });
}

function _animateCarousel() {
  if (!_carouselPaused) {
    _carouselOffset += 0.6; // vitesse en pixels/frame
    if (_carouselOffset >= _carouselHalfW) _carouselOffset = 0;
    const track = document.getElementById('carousel-track');
    if (track) track.style.transform = `translateX(-${_carouselOffset}px)`;
  }
  requestAnimationFrame(_animateCarousel);
}

// ── Chat ──────────────────────────────────────────────────────────────────
function renderChat(messages) {
  const body = document.getElementById('chat-body');
  body.innerHTML = messages.map(chatMsgHTML).join('');
  body.scrollTop  = body.scrollHeight;
}

function chatMsgHTML(m) {
  return `<div class="chat-msg">
    <div class="chat-avatar" style="background:${m.color}22;color:${m.color}">${m.initials}</div>
    <div class="chat-msg-content"><p><strong>${m.user}</strong> ${m.text}</p></div>
  </div>`;
}

function sendMessage() {
  const input  = document.getElementById('chat-input');
  const text   = input.value.trim();
  if (!text) return;
  const pseudo   = localStorage.getItem('ls_pseudo') || 'Vous';
  const initials = pseudo.slice(0, 2).toUpperCase();
  const msg = { user: pseudo, color: '#a855f7', initials, text };
  LIVE_STATE[currentLiveId].chat.push(msg);
  appendChat(msg);
  input.value = '';
}

function appendChat(msg) {
  const body = document.getElementById('chat-body');
  body.insertAdjacentHTML('beforeend', chatMsgHTML(msg));
  body.scrollTop = body.scrollHeight;
}

// Auto-chat indépendant par live
function startAutoChats() {
  LIVES.forEach(live => {
    const msgs  = CHAT_DATA[live.category].auto;
    const delay = 3200 + live.id * 900; // intervalles décalés
    setInterval(() => {
      const m = msgs[Math.floor(Math.random() * msgs.length)];
      LIVE_STATE[live.id].chat.push(m);
      if (live.id === currentLiveId) appendChat(m);
    }, delay);
  });
}

// ── Viewers (fluctuation indépendante par live) ───────────────────────────
function startViewerFluctuation() {
  LIVES.forEach(live => {
    setInterval(() => {
      const state = LIVE_STATE[live.id];
      state.viewers += Math.floor(Math.random() * 22) - 9;
      state.viewers  = Math.max(300, Math.min(3500, state.viewers));

      // Tab toujours mis à jour
      const tabEl = document.getElementById('tab-viewers-' + live.id);
      if (tabEl) tabEl.textContent = '👁 ' + state.viewers.toLocaleString();

      // Compteur principal seulement si live actif
      if (live.id === currentLiveId) {
        const el = document.getElementById('viewers');
        if (el) el.textContent = '👁 ' + state.viewers.toLocaleString();
      }
    }, 2000 + live.id * 370); // décalages différents
  });
}

// ── Modal livraison ───────────────────────────────────────────────────────
let _deliveryTimerInterval  = null;
let _deliveryOrderRef       = null;
const DELIVERY_DURATION     = 20;
const DELIVERY_CIRCUMFERENCE = 100;

function openDeliveryModal(ref) {
  _deliveryOrderRef = ref;
  let remaining = DELIVERY_DURATION;

  const countEl = document.getElementById('delivery-timer-count');
  const fillEl  = document.getElementById('delivery-timer-fill');
  const refEl   = document.getElementById('delivery-ref');

  if (refEl) refEl.textContent  = t('delivery.order') + ' ' + ref;
  countEl.textContent           = remaining;
  fillEl.style.transition       = 'none';
  fillEl.style.strokeDashoffset = 0;
  document.getElementById('delivery-modal-overlay').classList.add('open');

  clearInterval(_deliveryTimerInterval);
  _deliveryTimerInterval = setInterval(() => {
    remaining--;
    countEl.textContent           = remaining;
    fillEl.style.transition       = 'stroke-dashoffset 1s linear';
    fillEl.style.strokeDashoffset = DELIVERY_CIRCUMFERENCE * (1 - remaining / DELIVERY_DURATION);
    if (remaining <= 0) answerDelivery(false);
  }, 1000);
}

function answerDelivery(wantsDelivery) {
  clearInterval(_deliveryTimerInterval);
  _deliveryTimerInterval = null;

  const newStatus   = wantsDelivery ? 'ouvert-livraison-en-cours' : 'ouvert-sans-livraison';
  const capturedRef = _deliveryOrderRef;

  if (capturedRef) {
    const orders = JSON.parse(localStorage.getItem('ls_orders') || '[]');
    const idx    = orders.findIndex(o => o.ref === capturedRef);
    if (idx !== -1) {
      orders[idx].status = newStatus;
      localStorage.setItem('ls_orders', JSON.stringify(orders));
    }
    apiUpdateOrderStatus(capturedRef, newStatus).catch(() => {});

    // Si livraison choisie → passage à "livré" après 10 secondes
    if (wantsDelivery) {
      setTimeout(() => {
        const stored = JSON.parse(localStorage.getItem('ls_orders') || '[]');
        const i      = stored.findIndex(o => o.ref === capturedRef);
        if (i !== -1) {
          stored[i].status = 'livré';
          localStorage.setItem('ls_orders', JSON.stringify(stored));
        }
        apiUpdateOrderStatus(capturedRef, 'livré').catch(() => {});
      }, 10000);
    }
  }

  document.getElementById('delivery-modal-overlay').classList.remove('open');
  _deliveryOrderRef = null;
}

// ── Lecteur (état indépendant par live) ──────────────────────────────────
function togglePlay() {
  const state = LIVE_STATE[currentLiveId];
  state.playing = !state.playing;
  document.getElementById('play-btn').textContent = state.playing ? '⏸' : '▶';

  if (state.playing) {
    state.timerInterval = setInterval(() => {
      state.elapsed++;
      const fill = document.getElementById('prog-fill');
      const time = document.getElementById('prog-time');
      if (fill) fill.style.width = Math.min(100, (state.elapsed / 3600) * 100) + '%';
      if (time) {
        const m = String(Math.floor(state.elapsed / 60)).padStart(2, '0');
        const s = String(state.elapsed % 60).padStart(2, '0');
        time.textContent = m + ':' + s;
      }
    }, 1000);
  } else {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}
