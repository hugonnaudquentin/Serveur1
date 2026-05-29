// =============================================
//  LIVESHOP — Backend (Node.js + Express)
// =============================================

require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const app  = express();
const PORT = process.env.PORT || 3000;

// Connexion PostgreSQL
require('./config/db');

// ── Middleware ────────────────────────────────
app.use(cors({ origin: '*' }));
app.use(express.json());

// ── Route de test ─────────────────────────────
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: '🚀 LiveShop API opérationnelle',
    version: '1.0.0'
  });
});

// ── Routes ────────────────────────────────────
app.use('/api/auth',    require('./routes/auth'));
app.use('/api/orders',  require('./routes/orders'));
app.use('/api/users',   require('./routes/users'));
app.use('/api/robot',   require('./routes/robot'));

// ── Démarrage ─────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
