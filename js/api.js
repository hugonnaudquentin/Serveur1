// =============================================
//  LIVESHOP — api.js  (appels vers le backend)
// =============================================

const API_URL = 'http://localhost:3000';

// ── Helpers ───────────────────────────────────

function getToken() {
  return localStorage.getItem('ls_token');
}

function saveSession(token, user) {
  localStorage.setItem('ls_token',         token);
  localStorage.setItem('ls_current_email', user.email);
  localStorage.setItem('ls_user',          JSON.stringify(user));

  // Synchronise avec ls_users pour compatibilité avec live.js / compte.js
  const users = JSON.parse(localStorage.getItem('ls_users') || '[]');
  const idx   = users.findIndex(u => u.email === user.email);
  const userData = {
    email:      user.email,
    pseudo:     user.pseudo     || '',
    prenom:     user.prenom     || '',
    nom:        user.nom        || '',
    tel:        user.tel        || '',
    adresse:    user.adresse    || '',
    codePostal: user.code_postal || '',
    ville:      user.ville      || '',
    pays:       user.pays       || '',
    password:   '__api__',
  };
  if (idx !== -1) {
    users[idx] = { ...users[idx], ...userData };
  } else {
    users.push(userData);
  }
  localStorage.setItem('ls_users', JSON.stringify(users));
}

function clearSession() {
  localStorage.removeItem('ls_token');
  localStorage.removeItem('ls_current_email');
  localStorage.removeItem('ls_user');
}

async function apiCall(method, path, body = null) {
  const options = {
    method,
    headers: {
      'Content-Type':  'application/json',
      'Authorization': 'Bearer ' + (getToken() || ''),
    },
  };
  if (body) options.body = JSON.stringify(body);

  const res  = await fetch(API_URL + path, options);
  const data = await res.json();

  if (!res.ok) throw new Error(data.error || 'Erreur serveur');
  return data;
}

// ── Auth ──────────────────────────────────────

async function apiRegister(email, password, pseudo) {
  const data = await apiCall('POST', '/api/auth/register', { email, password, pseudo });
  saveSession(data.token, data.user);
  return data;
}

async function apiLogin(email, password) {
  const data = await apiCall('POST', '/api/auth/login', { email, password });
  saveSession(data.token, data.user);
  return data;
}

// ── Utilisateurs ──────────────────────────────

async function apiGetUser(email) {
  return apiCall('GET', '/api/users/' + encodeURIComponent(email));
}

async function apiUpdateUser(email, data) {
  return apiCall('PATCH', '/api/users/' + encodeURIComponent(email), data);
}

async function apiCheckPseudo(pseudo) {
  return apiCall('GET', '/api/users/check-pseudo/' + encodeURIComponent(pseudo));
}

// ── Commandes ─────────────────────────────────

async function apiGetOrders(email) {
  return apiCall('GET', '/api/orders?email=' + encodeURIComponent(email));
}

async function apiCreateOrder(order) {
  return apiCall('POST', '/api/orders', order);
}

async function apiUpdateOrderStatus(ref, status) {
  return apiCall('PATCH', '/api/orders/' + encodeURIComponent(ref), { status });
}
