// =============================================
//  LIVESHOP — connexion.js
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  updateCartBadge();

  // Si déjà connecté → rediriger vers l'accueil
  if (localStorage.getItem('ls_current_email')) {
    window.location.href = '../index.html';
    return;
  }

  // Pré-remplir l'email si transmis depuis inscription
  const params = new URLSearchParams(window.location.search);
  const pre    = params.get('email');
  if (pre) {
    document.getElementById('input-email').value = pre;
    document.getElementById('input-password').focus();
  }

  document.getElementById('login-form').addEventListener('submit', handleLogin);
});

function handleLogin(e) {
  e.preventDefault();
  const email    = document.getElementById('input-email').value.trim().toLowerCase();
  const password = document.getElementById('input-password').value;

  if (!email || !password) {
    showError('Veuillez remplir tous les champs.');
    return;
  }

  const users = JSON.parse(localStorage.getItem('ls_users') || '[]');
  const user  = users.find(u => u.email === email);

  if (!user) {
    // Email inconnu → rediriger vers inscription avec l'email pré-rempli
    window.location.href = 'inscription.html?email=' + encodeURIComponent(email);
    return;
  }

  if (user.password !== password) {
    showError('Mot de passe incorrect.');
    document.getElementById('input-password').value = '';
    document.getElementById('input-password').focus();
    return;
  }

  // Connexion réussie
  localStorage.setItem('ls_current_email', email);
  window.location.href = '../index.html';
}

function showError(msg) {
  const el = document.getElementById('auth-error');
  el.textContent = msg;
  el.classList.add('show');
}
