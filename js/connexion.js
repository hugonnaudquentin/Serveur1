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

async function handleLogin(e) {
  e.preventDefault();

  const email    = document.getElementById('input-email').value.trim().toLowerCase();
  const password = document.getElementById('input-password').value;
  const btn      = document.querySelector('#login-form button[type="submit"]');

  if (!email || !password) {
    showError('Veuillez remplir tous les champs.');
    return;
  }

  // Désactive le bouton pendant la requête
  btn.disabled    = true;
  btn.textContent = 'Connexion…';

  try {
    await apiLogin(email, password);
    window.location.href = '../index.html';

  } catch (err) {
    // Si email inconnu → rediriger vers inscription
    if (err.message.includes('incorrect')) {
      showError('Mot de passe incorrect.');
      document.getElementById('input-password').value = '';
      document.getElementById('input-password').focus();
    } else {
      window.location.href = 'inscription.html?email=' + encodeURIComponent(email);
    }
  } finally {
    btn.disabled    = false;
    btn.textContent = 'Se connecter';
  }
}

function showError(msg) {
  const el = document.getElementById('auth-error');
  el.textContent = msg;
  el.classList.add('show');
}
