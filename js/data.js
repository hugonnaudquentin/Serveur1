// =============================================
//  LIVESHOP — data.js  (données partagées)
// =============================================

const LIVES = [
  { id: 1, title: "Sneakers & Streetwear", host: "Jordan K.", viewers: 1248, emoji: "👟", bg: "#1a0a3e", category: "Mode" },
  { id: 2, title: "Montres & Bijoux", host: "Clara M.", viewers: 523, emoji: "⌚", bg: "#0a2a1a", category: "Accessoires" },
  { id: 3, title: "Maroquinerie Luxe", host: "Sophie R.", viewers: 317, emoji: "👜", bg: "#2a1a0a", category: "Sacs" },
  { id: 4, title: "Déco Maison", host: "Tom V.", viewers: 891, emoji: "🏺", bg: "#0a1a2a", category: "Maison" },
];

const PRODUCTS = [
  { id: 1, name: "Sneaker Air Pro", emoji: "👟", price: 79, oldPrice: 110, category: "Chaussures" },
  { id: 2, name: "T-shirt Oversize", emoji: "👕", price: 29, oldPrice: 45, category: "Vêtements" },
  { id: 3, name: "Casquette Logo", emoji: "🧢", price: 22, oldPrice: null, category: "Accessoires" },
  { id: 4, name: "Sac à Main", emoji: "👜", price: 149, oldPrice: 190, category: "Sacs" },
  { id: 5, name: "Montre Slim", emoji: "⌚", price: 199, oldPrice: null, category: "Montres" },
  { id: 6, name: "Veste Bomber", emoji: "🧥", price: 89, oldPrice: 130, category: "Vêtements" },
  { id: 7, name: "Sac à Dos", emoji: "🎒", price: 59, oldPrice: null, category: "Sacs" },
  { id: 8, name: "Lunettes Rétro", emoji: "🕶️", price: 45, oldPrice: 65, category: "Accessoires" },
];

let cart = JSON.parse(localStorage.getItem('ls_cart') || '[]');

function saveCart() {
  localStorage.setItem('ls_cart', JSON.stringify(cart));
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartBadge();
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = total);
}
