// =============================================
//  LIVESHOP — data.js  (données partagées)
// =============================================

const LIVES = [
  { id: 1, title: "Pokémon Live — Écarlate & Violet", host: "Jordan K.", viewers: 1842, emoji: "⚡", bg: "linear-gradient(135deg,#1a0a3e,#0d1a3e)", category: "Pokémon"   },
  { id: 2, title: "One Piece Live — OP-09",           host: "Clara M.",  viewers: 934,  emoji: "👑", bg: "linear-gradient(135deg,#1a0008,#1a0808)", category: "One Piece" },
  { id: 3, title: "Magic Live — Modern Horizons 3",   host: "Sophie R.", viewers: 621,  emoji: "💎", bg: "linear-gradient(135deg,#0a1a00,#0a1010)", category: "Magic"     },
];

/** Couleurs par jeu (partagées catalogue + live) */
const GAME_COLORS = {
  'Pokémon':   { bg: 'rgba(255,203,5,0.12)',  border: 'rgba(255,203,5,0.3)',  text: '#f5c400' },
  'One Piece': { bg: 'rgba(220,38,38,0.12)',  border: 'rgba(220,38,38,0.3)',  text: '#ef4444' },
  'Magic':     { bg: 'rgba(168,85,247,0.12)', border: 'rgba(168,85,247,0.3)', text: '#c084fc' },
};

const PRODUCTS = [

  // ── POKÉMON ──────────────────────────────────────────────────────────────
  {
    id: 1, name: "Pokémon 151",
    emoji: "🔵", price: 4.90, oldPrice: 5.50,
    category: "Pokémon", series: "Écarlate et Violet",
    img: "https://www.pokemon.com/static-assets/content-assets/cms2/img/trading-card-game/series/sv_series/sv035/sv035-banner.png"
  },
  {
    id: 2, name: "Mascarade Crépusculaire",
    emoji: "🌙", price: 4.90, oldPrice: null,
    category: "Pokémon", series: "Écarlate et Violet",
    img: "https://www.pokemon.com/static-assets/content-assets/cms2/img/trading-card-game/series/sv_series/sv06/sv06-banner.png"
  },
  {
    id: 3, name: "Forces Temporelles",
    emoji: "⏳", price: 4.90, oldPrice: null,
    category: "Pokémon", series: "Écarlate et Violet",
    img: "https://www.pokemon.com/static-assets/content-assets/cms2/img/trading-card-game/series/sv_series/sv05/sv05-banner.png"
  },
  {
    id: 4, name: "Destinées de Paldea",
    emoji: "🌿", price: 4.50, oldPrice: 5.00,
    category: "Pokémon", series: "Écarlate et Violet",
    img: "https://www.pokemon.com/static-assets/content-assets/cms2/img/trading-card-game/series/sv_series/sv045/sv045-banner.png"
  },
  {
    id: 5, name: "Couronnes Stellaires",
    emoji: "⭐", price: 4.90, oldPrice: null,
    category: "Pokémon", series: "Écarlate et Violet",
    img: "https://www.pokemon.com/static-assets/content-assets/cms2/img/trading-card-game/series/sv_series/sv07/sv07-banner.png"
  },
  {
    id: 6, name: "Failles Paradoxes",
    emoji: "🌀", price: 4.50, oldPrice: 5.00,
    category: "Pokémon", series: "Écarlate et Violet",
    img: "https://www.pokemon.com/static-assets/content-assets/cms2/img/trading-card-game/series/sv_series/sv04/sv04-banner.png"
  },
  {
    id: 7, name: "Évolutions à Paldea",
    emoji: "🎆", price: 4.50, oldPrice: 5.50,
    category: "Pokémon", series: "Écarlate et Violet",
    img: "https://www.pokemon.com/static-assets/content-assets/cms2/img/trading-card-game/series/sv_series/sv02/sv02-banner.png"
  },

  // ── ONE PIECE ────────────────────────────────────────────────────────────
  {
    id: 8, name: "OP-01 Romance Dawn",
    emoji: "☀️", price: 6.00, oldPrice: 9.00,
    category: "One Piece", series: "OP Series",
    img: null
  },
  {
    id: 9, name: "OP-02 Paramount War",
    emoji: "⚔️", price: 5.50, oldPrice: 7.50,
    category: "One Piece", series: "OP Series",
    img: null
  },
  {
    id: 10, name: "OP-06 Wings of the Captain",
    emoji: "🦅", price: 4.90, oldPrice: 5.50,
    category: "One Piece", series: "OP Series",
    img: null
  },
  {
    id: 11, name: "OP-07 500 Years in the Future",
    emoji: "🔮", price: 4.90, oldPrice: null,
    category: "One Piece", series: "OP Series",
    img: null
  },
  {
    id: 12, name: "OP-08 Two Legends",
    emoji: "🌊", price: 5.50, oldPrice: null,
    category: "One Piece", series: "OP Series",
    img: null
  },
  {
    id: 13, name: "OP-09 The Four Emperors",
    emoji: "👑", price: 4.90, oldPrice: null,
    category: "One Piece", series: "OP Series",
    img: "https://en.onepiece-cardgame.com/products/boosters/op09/images/sp_logo.webp"
  },

  // ── MAGIC: THE GATHERING ─────────────────────────────────────────────────
  {
    id: 14, name: "Foundations",
    emoji: "🏛️", price: 4.90, oldPrice: null,
    category: "Magic", series: "Standard",
    img: "https://images.ctfassets.net/s5n2t79q9icq/AONGw6QpfRD6X6EgKy88V/53dc884ad7b3a9e942d75273683a4c36/vvudi2347bwiaojheGH.jpg?q=80"
  },
  {
    id: 15, name: "Duskmourn: House of Horror",
    emoji: "🏚️", price: 4.90, oldPrice: 5.50,
    category: "Magic", series: "Standard",
    img: "https://images.ctfassets.net/s5n2t79q9icq/3jbWmuaAzoQ54sNDGB0qqR/81902c7f070ab590ca8858d9714bd1a7/faNo9senAfml_575_x_700.jpg"
  },
  {
    id: 16, name: "Bloomburrow",
    emoji: "🌸", price: 5.50, oldPrice: 6.50,
    category: "Magic", series: "Standard",
    img: "https://images.ctfassets.net/s5n2t79q9icq/ymLNGKLzNVcliDEy4SKS9/dcf566576f6bb804eca10f763056a003/bdj387djHHdg9BNB.jpg?q=80"
  },
  {
    id: 17, name: "Modern Horizons 3",
    emoji: "💎", price: 7.90, oldPrice: null,
    category: "Magic", series: "Horizons",
    img: "https://images.ctfassets.net/s5n2t79q9icq/PbWvSQYb8MywGgibazPna/c175d608bc80376de0a611277c34dc30/vbsdiwebu49ebsjfhvl.jpg?q=80"
  },
  {
    id: 18, name: "Outlaws of Thunder Junction",
    emoji: "🤠", price: 4.50, oldPrice: 5.50,
    category: "Magic", series: "Standard",
    img: "https://images.ctfassets.net/s5n2t79q9icq/2E7j975IeZ1BWslOGBUDve/5d81f50b32c35c6f6caec1e2ba890f99/ajgek214njst-1600x1080.jpg"
  },
  {
    id: 19, name: "Murders at Karlov Manor",
    emoji: "🔍", price: 4.50, oldPrice: 5.00,
    category: "Magic", series: "Standard",
    img: "https://images.ctfassets.net/s5n2t79q9icq/3MF9zZhEyzSqEV2TMAqZYs/e0851ebdb2ced9766dc977f5c493d916/bdu389dbvfhghgGgA_.jpg"
  },

];

/**
 * Renvoie le HTML image du booster avec fallback emoji si l'image échoue.
 */
function imgOrEmoji(p) {
  if (!p.img) return `<span class="product-emoji">${p.emoji}</span>`;
  return `<img src="${p.img}" alt="${p.name}" loading="lazy"
    onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">` +
    `<span class="product-emoji" style="display:none">${p.emoji}</span>`;
}

let cart = JSON.parse(localStorage.getItem('ls_cart') || '[]');

function saveCart() {
  localStorage.setItem('ls_cart', JSON.stringify(cart));
}

// ── TOP OUVERTURES (carousel live) ───────────────────────────────────────
const TOP_OPENINGS = [
  { rank: 1,  name: "Dracaufeu ex Full Art",     game: "Pokémon",   rarity: "★★★", value: "289 €", emoji: "🔥", color: "#ff6b35" },
  { rank: 2,  name: "Pikachu Illustrateur",      game: "Pokémon",   rarity: "★★★", value: "450 €", emoji: "⚡", color: "#ffcc02" },
  { rank: 3,  name: "Luffy Alternate Art SR",    game: "One Piece", rarity: "★★★", value: "195 €", emoji: "👑", color: "#ef4444" },
  { rank: 4,  name: "Mox Diamond",               game: "Magic",     rarity: "★★★", value: "340 €", emoji: "💎", color: "#a855f7" },
  { rank: 5,  name: "Mewtwo ex SAR",             game: "Pokémon",   rarity: "★★",  value: "98 €",  emoji: "🌀", color: "#818cf8" },
  { rank: 6,  name: "Shanks Leader Full Art",    game: "One Piece", rarity: "★★",  value: "125 €", emoji: "⚔️", color: "#ef4444" },
  { rank: 7,  name: "Liliana of the Veil",       game: "Magic",     rarity: "★★",  value: "85 €",  emoji: "🖤", color: "#a855f7" },
  { rank: 8,  name: "Eevee SAR 151",             game: "Pokémon",   rarity: "★★",  value: "74 €",  emoji: "🦊", color: "#f97316" },
  { rank: 9,  name: "Nami Full Art OP-09",       game: "One Piece", rarity: "★★",  value: "68 €",  emoji: "🗺️", color: "#ef4444" },
  { rank: 10, name: "Force of Will",             game: "Magic",     rarity: "★★",  value: "112 €", emoji: "💫", color: "#a855f7" },
];

const CART_MAX_QTY = 5;

/**
 * Retourne : 'ok' | 'max' | 'conflict'
 * - 'ok'       : ajout réussi
 * - 'max'      : quantité max (5) atteinte
 * - 'conflict' : un produit différent est déjà dans le panier
 */
function addToCart(productId, lang = 'FR') {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product || product.hidden) return 'ok';

  // Règle 2 : un seul type de produit par commande
  if (cart.length > 0) {
    const first = cart[0];
    if (first.id !== productId || first.lang !== lang) {
      return 'conflict';
    }
  }

  const existing = cart.find(i => i.id === productId && i.lang === lang);

  // Règle 1 : max 5 unités
  const currentQty = existing ? existing.qty : 0;
  if (currentQty >= CART_MAX_QTY) {
    return 'max';
  }

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, lang, qty: 1 });
  }
  saveCart();
  updateCartBadge();
  return 'ok';
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = total);
}
