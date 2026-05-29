// =============================================
//  LIVESHOP — compte.js
// =============================================

const ORDERS_DEMO = [
  { ref: '#LS-00142', date: '14 mai 2026', total: '108 €', status: 'livré' },
  { ref: '#LS-00138', date: '2 mai 2026',  total: '79 €',  status: 'livré' },
  { ref: '#LS-00151', date: '19 mai 2026', total: '199 €', status: 'en-cours' },
];

document.addEventListener('DOMContentLoaded', () => {
  // Rediriger si non connecté
  if (!localStorage.getItem('ls_current_email')) {
    window.location.href = 'connexion.html';
    return;
  }
  applyLang();
  updateCartBadge();
  loadProfile();
});

// ── Helpers ──────────────────────────────────────────────────────────────

function getUser() {
  const email = localStorage.getItem('ls_current_email');
  if (!email) return null;
  const users = JSON.parse(localStorage.getItem('ls_users') || '[]');
  return users.find(u => u.email === email) || null;
}

function saveUser(updatedUser) {
  const users = JSON.parse(localStorage.getItem('ls_users') || '[]');
  const idx   = users.findIndex(u => u.email === updatedUser.email);
  if (idx >= 0) users[idx] = updatedUser;
  else users.push(updatedUser);
  localStorage.setItem('ls_users', JSON.stringify(users));
}

// ── Chargement du profil ──────────────────────────────────────────────────

const PROFILE_FIELDS = ['input-prenom', 'input-nom', 'input-tel', 'input-pseudo', 'input-adresse', 'input-codePostal', 'input-ville', 'input-pays'];

function loadProfile() {
  const email = localStorage.getItem('ls_current_email');
  if (!email) return;

  // Affichage immédiat depuis localStorage (évite l'écran blanc)
  displayProfile(getUser());

  // Puis charge depuis la BDD et met à jour
  apiGetUser(email).then(apiUser => {
    const user = {
      email:      apiUser.email,
      pseudo:     apiUser.pseudo      || '',
      prenom:     apiUser.prenom      || '',
      nom:        apiUser.nom         || '',
      tel:        apiUser.tel         || '',
      adresse:    apiUser.adresse     || '',
      codePostal: apiUser.code_postal || '',
      ville:      apiUser.ville       || '',
      pays:       apiUser.pays        || '',
    };
    // Synchronise localStorage avec les données BDD
    const users = JSON.parse(localStorage.getItem('ls_users') || '[]');
    const idx   = users.findIndex(u => u.email === email);
    if (idx !== -1) { users[idx] = { ...users[idx], ...user }; }
    else            { users.push({ ...user, password: '__api__' }); }
    localStorage.setItem('ls_users', JSON.stringify(users));
    displayProfile(user);
  }).catch(() => displayProfile(getUser()));
}

function displayProfile(user) {
  if (!user) return;

  document.getElementById('input-prenom').value     = user.prenom     || '';
  document.getElementById('input-nom').value        = user.nom        || '';
  document.getElementById('input-tel').value        = user.tel        || '';
  document.getElementById('input-pseudo').value     = user.pseudo     || '';
  document.getElementById('input-adresse').value    = user.adresse    || '';
  document.getElementById('input-codePostal').value = user.codePostal || '';
  document.getElementById('input-ville').value      = user.ville      || '';
  document.getElementById('input-pays').value       = user.pays       || '';

  // Email en lecture seule
  const emailEl = document.getElementById('input-email-display');
  if (emailEl) emailEl.textContent = user.email;

  // Header : pseudo en grand, nom complet en dessous
  document.getElementById('profil-nom').textContent = user.pseudo || '—';

  const fullName   = [user.prenom, user.nom].filter(Boolean).join(' ');
  const fullNameEl = document.getElementById('profil-fullname');
  if (fullNameEl) {
    fullNameEl.textContent   = fullName;
    fullNameEl.style.display = fullName ? '' : 'none';
  }

  document.getElementById('profil-email').textContent = user.email || t('acct.no_email');

  // Avatar : 2 premières lettres du pseudo, sinon initiales prénom+nom
  const initials = user.pseudo
    ? user.pseudo.slice(0, 2).toUpperCase()
    : ([user.prenom?.[0], user.nom?.[0]].filter(Boolean).join('').toUpperCase() || '?');
  document.getElementById('avatar-initials').textContent = initials;

  updateNavWelcome();
  lockFields();
}

// ── Mode lecture / édition ────────────────────────────────────────────────

function lockFields() {
  PROFILE_FIELDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('readonly', '');
  });
  document.getElementById('btn-edit-profile').style.display = '';
  document.getElementById('btn-save-profile').style.display = 'none';
}

function enableSecurity() {
  document.getElementById('security-default').style.display = 'none';
  document.getElementById('security-fields').style.display  = '';
  document.getElementById('input-new-password').focus();
}

function closeSecurity() {
  document.getElementById('security-default').style.display = '';
  document.getElementById('security-fields').style.display  = 'none';
  document.getElementById('input-new-password').value     = '';
  document.getElementById('input-confirm-password').value = '';
  const err = document.getElementById('password-error');
  if (err) err.style.display = 'none';
}

function enableEdit() {
  // Sauvegarde des valeurs initiales pour détecter les changements
  const originals = {};
  PROFILE_FIELDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.removeAttribute('readonly');
      originals[id] = el.value;
    }
  });

  document.getElementById('btn-edit-profile').style.display = 'none';
  document.getElementById('btn-save-profile').style.display = '';

  // Mettre à jour "Enregistrer" selon les modifications
  PROFILE_FIELDS.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', function onChange() {
      const changed = PROFILE_FIELDS.some(fid => {
        const f = document.getElementById(fid);
        return f && f.value !== originals[fid];
      });
      document.getElementById('btn-save-profile').style.display = changed ? '' : 'none';
    }, { passive: true });
  });

  // Focus sur le premier champ
  document.getElementById(PROFILE_FIELDS[0])?.focus();
}

// ── Sauvegarde du profil ──────────────────────────────────────────────────

function saveProfile() {
  const user = getUser();
  if (!user) return;

  const newPseudo = document.getElementById('input-pseudo').value.trim();

  // Vérification unicité du pseudo si modifié
  if (newPseudo && newPseudo !== user.pseudo) {
    const allUsers = JSON.parse(localStorage.getItem('ls_users') || '[]');
    const taken = allUsers.some(u => u.email !== user.email && u.pseudo?.toLowerCase() === newPseudo.toLowerCase());
    if (taken) {
      const pwdErr = document.getElementById('password-error');
      pwdErr.textContent   = 'Ce pseudo est déjà utilisé par un autre membre.';
      pwdErr.style.display = '';
      document.getElementById('input-pseudo').focus();
      return;
    }
  }

  user.prenom     = document.getElementById('input-prenom').value.trim();
  user.nom        = document.getElementById('input-nom').value.trim();
  user.tel        = document.getElementById('input-tel').value.trim();
  user.pseudo     = newPseudo;
  user.adresse    = document.getElementById('input-adresse').value.trim();
  user.codePostal = document.getElementById('input-codePostal').value.trim();
  user.ville      = document.getElementById('input-ville').value.trim();
  user.pays       = document.getElementById('input-pays').value.trim();

  // Changement de mot de passe (optionnel)
  const newPwd  = document.getElementById('input-new-password').value;
  const confPwd = document.getElementById('input-confirm-password').value;
  const pwdErr  = document.getElementById('password-error');

  if (newPwd || confPwd) {
    if (newPwd !== confPwd) {
      pwdErr.textContent  = 'Les mots de passe ne correspondent pas.';
      pwdErr.style.display = '';
      return;
    }
    if (newPwd.length < 6) {
      pwdErr.textContent  = 'Mot de passe trop court (6 caractères minimum).';
      pwdErr.style.display = '';
      return;
    }
    user.password = newPwd;
    document.getElementById('input-new-password').value    = '';
    document.getElementById('input-confirm-password').value = '';
  }
  if (pwdErr) pwdErr.style.display = 'none';

  saveUser(user);

  // Sauvegarde en BDD via API
  apiUpdateUser(user.email, {
    pseudo:     user.pseudo,
    prenom:     user.prenom,
    nom:        user.nom,
    tel:        user.tel,
    adresse:    user.adresse,
    codePostal: user.codePostal,
    ville:      user.ville,
    pays:       user.pays,
  }).then(updatedUser => {
    // Resynchronise localStorage avec les données BDD
    saveSession(localStorage.getItem('ls_token'), updatedUser);
  }).catch(err => console.warn('Profil API:', err));

  loadProfile();
  updateNavAuth();

  const msg = document.getElementById('save-msg');
  msg.classList.add('show');
  setTimeout(() => msg.classList.remove('show'), 3000);
}

// ── Déconnexion ───────────────────────────────────────────────────────────

function resetAccount() {
  if (confirm(t('acct.confirm_logout'))) {
    localStorage.removeItem('ls_current_email');
    updateNavAuth();
    window.location.href = 'connexion.html';
  }
}

// ── Commandes ─────────────────────────────────────────────────────────────

function renderOrders() {
  const container = document.getElementById('orders-container');
  const orders    = JSON.parse(localStorage.getItem('ls_orders') || 'null') || ORDERS_DEMO;

  if (!orders.length) {
    container.innerHTML = `
      <div class="orders-empty">
        <div class="empty-icon">📭</div>
        <p>${t('acct.no_orders')}</p>
        <a href="catalogue.html" class="link-more" style="margin-top:10px;display:inline-block">
          ${t('acct.discover')}
        </a>
      </div>`;
    return;
  }

  container.innerHTML = orders.map(o => `
    <div class="order-item">
      <div class="order-meta">
        <span class="order-ref">${o.ref}</span>
        ${o.product ? `<span class="order-product">${o.product}${o.qty > 1 ? ' × ' + o.qty : ''}</span>` : ''}
        <span class="order-date">${o.date}</span>
      </div>
      <span class="order-status status-${o.status}">
        ${ o.status === 'en-attente-paiement'       ? t('status.waiting_payment')
         : o.status === 'file-d-attente'            ? t('status.queue')
         : o.status === 'en-cours'                  ? t('status.in_progress')
         : o.status === 'ouvert'                    ? t('status.open')
         : o.status === 'ouvert-sans-livraison'     ? t('status.open_no_ship')
         : o.status === 'ouvert-livraison-en-cours' ? t('status.open_shipping')
         : t('status.delivered') }
      </span>
      <span class="order-total">${o.total}</span>
    </div>
  `).join('');
}
