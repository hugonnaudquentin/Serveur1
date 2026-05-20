// =============================================
//  LIVESHOP — live.js
// =============================================

const CHAT_MESSAGES = [
  { user: "Marie L.", color: "#a855f7", initials: "ML", text: "Ces sneakers sont trop stylées 😍" },
  { user: "Julien D.", color: "#1D9E75", initials: "JD", text: "Dispo en taille 44 ?" },
  { user: "Sophie A.", color: "#D85A30", initials: "SA", text: "J'ai commandé hier, déjà reçu 🚀" },
  { user: "Thomas M.", color: "#378ADD", initials: "TM", text: "Un code promo dispo ?" },
  { user: "Clara L.", color: "#BA7517", initials: "CL", text: "Coloris blanc aussi ?" },
  { user: "Nico B.", color: "#E24B4A", initials: "NB", text: "Le prix est déjà dingue 🔥" },
];

let currentProduct = PRODUCTS[0];
let qty = 1;
let selectedSize = null;
let playing = false;
let elapsed = 0;
let timerInterval = null;

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderLiveProducts();
  renderChat();
  startAutoChat();
  startViewerFluctuation();
  selectProduct(PRODUCTS[0]);

  document.getElementById('play-btn').addEventListener('click', togglePlay);
  document.getElementById('send-btn').addEventListener('click', sendMessage);
  document.getElementById('chat-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage();
  });
});

function renderLiveProducts() {
  const row = document.getElementById('live-products-row');
  row.innerHTML = PRODUCTS.slice(0, 6).map(p => `
    <div class="lp-card ${p.id === currentProduct.id ? 'active' : ''}" id="lp-${p.id}" onclick="selectProduct(PRODUCTS.find(x=>x.id===${p.id}))">
      <div class="lp-img">${p.emoji}</div>
      <div class="lp-info">
        <p>${p.name}</p>
        <span>${p.price} €</span>
      </div>
    </div>
  `).join('');
}

function selectProduct(p) {
  currentProduct = p;
  document.getElementById('tp-emoji').textContent = p.emoji;
  document.getElementById('tp-name').textContent = p.name;
  document.getElementById('tp-price').textContent = p.price + ' €';
  document.getElementById('buy-emoji').textContent = p.emoji;
  document.getElementById('buy-name').textContent = p.name;
  document.getElementById('buy-price').textContent = p.price + ' €';
  qty = 1;
  document.getElementById('qty-val').textContent = 1;
  renderSizes();
  document.querySelectorAll('.lp-card').forEach(el => el.classList.remove('active'));
  const lp = document.getElementById('lp-' + p.id);
  if (lp) lp.classList.add('active');
}

function renderSizes() {
  const sizes = ['36','38','40','42','44','46'];
  const container = document.getElementById('sizes');
  selectedSize = null;
  container.innerHTML = sizes.map(s => `
    <button class="size-btn" onclick="selectSize('${s}', this)">${s}</button>
  `).join('');
}

function selectSize(s, btn) {
  selectedSize = s;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function changeQty(delta) {
  qty = Math.max(1, Math.min(10, qty + delta));
  document.getElementById('qty-val').textContent = qty;
}

function addCurrentToCart() {
  for (let i = 0; i < qty; i++) addToCart(currentProduct.id);
  const btn = document.querySelector('.buy-panel .btn-primary');
  const orig = btn.textContent;
  btn.textContent = '✓ Ajouté !';
  btn.style.background = '#1D9E75';
  setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 1500);
}

function handleTaggedAdd() {
  addToCart(currentProduct.id);
}

function renderChat() {
  const body = document.getElementById('chat-body');
  body.innerHTML = CHAT_MESSAGES.map(m => chatMsgHTML(m)).join('');
  body.scrollTop = body.scrollHeight;
}

function chatMsgHTML(m) {
  return `<div class="chat-msg">
    <div class="chat-avatar" style="background:${m.color}22;color:${m.color}">${m.initials}</div>
    <div class="chat-msg-content"><p><strong>${m.user}</strong> ${m.text}</p></div>
  </div>`;
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  const msg = { user: 'Vous', color: '#a855f7', initials: 'V', text };
  appendChat(msg);
  input.value = '';
}

function appendChat(msg) {
  const body = document.getElementById('chat-body');
  body.insertAdjacentHTML('beforeend', chatMsgHTML(msg));
  body.scrollTop = body.scrollHeight;
}

const AUTO_MSGS = [
  { user: "Lena R.", initials: "LR", color: "#0F6E56", text: "Livraison en 24h ?" },
  { user: "Max P.", initials: "MP", color: "#185FA5", text: "Je commande direct !" },
  { user: "Ambre C.", initials: "AC", color: "#993C1D", text: "Trop beau 😍" },
  { user: "Kévin S.", initials: "KS", color: "#534AB7", text: "Restockage prévu ?" },
  { user: "Inès B.", initials: "IB", color: "#854F0B", text: "Disponible en rouge ?" },
];

function startAutoChat() {
  setInterval(() => {
    const m = AUTO_MSGS[Math.floor(Math.random() * AUTO_MSGS.length)];
    appendChat(m);
  }, 3500);
}

function startViewerFluctuation() {
  let v = 1248;
  setInterval(() => {
    v += Math.floor(Math.random() * 20) - 8;
    v = Math.max(800, Math.min(2000, v));
    const el = document.getElementById('viewers');
    if (el) el.textContent = '👁 ' + v.toLocaleString();
  }, 2000);
}

function togglePlay() {
  playing = !playing;
  const btn = document.getElementById('play-btn');
  btn.textContent = playing ? '⏸' : '▶';
  if (playing) {
    timerInterval = setInterval(() => {
      elapsed++;
      const fill = document.getElementById('prog-fill');
      const time = document.getElementById('prog-time');
      if (fill) fill.style.width = Math.min(100, (elapsed / 3600) * 100) + '%';
      if (time) {
        const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
        const s = String(elapsed % 60).padStart(2, '0');
        time.textContent = m + ':' + s;
      }
    }, 1000);
  } else {
    clearInterval(timerInterval);
  }
}
