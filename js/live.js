// =============================================
//  LIVESHOP — live.js  (3 lives indépendants)
// =============================================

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

  document.getElementById('play-btn').addEventListener('click', togglePlay);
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
  const gameProducts = PRODUCTS.filter(p => p.category === live.category);
  currentProduct = gameProducts[0] || PRODUCTS[0];
  renderLiveProducts(gameProducts);
  updateBuyPanel(currentProduct);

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
  qty = Math.max(1, Math.min(10, qty + delta));
  document.getElementById('qty-val').textContent = qty;
}

function addCurrentToCart() {
  if (!currentProduct) return;
  for (let i = 0; i < qty; i++) addToCart(currentProduct.id, currentLang);
  const btn = document.querySelector('.buy-panel .btn-primary');
  const orig = t('live.add');
  btn.textContent      = t('live.added');
  btn.style.background = '#1D9E75';
  setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 1500);
}

/** Sélecteur de langue du booster via la liste déroulante */
function setLiveLangSelect(value) {
  currentLang = value;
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
