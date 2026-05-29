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

  // Pré-remplir l'email si transmis depuis connexion (email inconnu)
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

function handleRegister(e) {
  e.preventDefault();

  const email   = document.getElementById('input-email').value.trim().toLowerCase();
  const password = document.getElementById('input-password').value;
  const confirm  = document.getElementById('input-confirm').value;
  const pseudo   = document.getElementById('input-pseudo').value.trim();

  // Validations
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

  const users = JSON.parse(localStorage.getItem('ls_users') || '[]');

  if (users.find(u => u.email === email)) {
    showError('Cette adresse e-mail est déjà utilisée. <a href="connexion.html?email=' +
              encodeURIComponent(email) + '" style="color:#c084fc">Se connecter</a>');
    return;
  }

  if (users.some(u => u.pseudo?.toLowerCase() === pseudo.toLowerCase())) {
    showError('Ce pseudo est déjà utilisé par un autre membre.');
    document.getElementById('input-pseudo').focus();
    return;
  }

  // Création du compte
  const newUser = {
    email,
    password,
    pseudo,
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

  window.location.href = '../index.html';
}

function showError(html) {
  const el = document.getElementById('auth-error');
  el.innerHTML = html;
  el.classList.add('show');
}
