// =============================================
//  LIVESHOP — inscription.js
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  updateCartBadge();

  // Si déjà connecté → rediriger vers l'accueil
  if (localStorage.getItem('ls_current_email')) {
    window.location.href = '../index.html';
    return;
  }

  // Pré-remplir l'email si transmis depuis connexion
  const params = new URLSearchParams(window.location.search);
  const pre    = params.get('email');
  if (pre) {
    document.getElementById('input-email').value = pre;
    const sub = document.getElementById('auth-subtitle');
    if (sub) sub.textContent = 'Aucun compte trouvé pour cet email — créez-en un !';
    document.getElementById('input-password').focus();
  }

  document.getElementById('register-form').addEventListener('submit', handleRegister);
});

async function handleRegister(e) {
  e.preventDefault();

  const email    = document.getElementById('input-email').value.trim().toLowerCase();
  const password = document.getElementById('input-password').value;
  const confirm  = document.getElementById('input-confirm').value;
  const pseudo   = document.getElementById('input-pseudo').value.trim();
  const btn      = document.querySelector('#register-form button[type="submit"]');

  // Validations locales
  if (!email || !password || !confirm || !pseudo) {
    showError('Veuillez remplir tous les champs obligatoires.');
    return;
  }
  if (password !== confirm) {
    showError('Les mots de passe ne correspondent pas.');
    return;
  }
  if (password.length < 6) {
    showError('Mot de passe trop court (6 caractères minimum).');
    return;
  }

  // Désactive le bouton pendant la requête
  btn.disabled    = true;
  btn.textContent = 'Création…';

  try {
    await apiRegister(email, password, pseudo);
    window.location.href = '../index.html';

  } catch (err) {
    if (err.message.includes('Email')) {
      showError('Cette adresse e-mail est déjà utilisée. <a href="connexion.html?email=' +
                encodeURIComponent(email) + '" style="color:#c084fc">Se connecter</a>');
    } else if (err.message.includes('Pseudo')) {
      showError('Ce pseudo est déjà utilisé par un autre membre.');
      document.getElementById('input-pseudo').focus();
    } else {
      showError(err.message);
    }
  } finally {
    btn.disabled    = false;
    btn.textContent = 'Créer mon compte';
  }
}

function showError(html) {
  const el = document.getElementById('auth-error');
  el.innerHTML = html;
  el.classList.add('show');
}
