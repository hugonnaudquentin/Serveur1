// ── Commandes ────────────────────────────────
const express = require('express');
const db      = require('../config/db');
const router  = express.Router();

// GET /api/orders?email=xxx — commandes d'un utilisateur
router.get('/', async (req, res) => {
  try {
    const { email } = req.query;
    let result;
    if (email) {
      result = await db.query(
        'SELECT * FROM orders WHERE user_email = $1 ORDER BY created_at DESC',
        [email]
      );
    } else {
      result = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
    }
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// POST /api/orders — créer une commande
router.post('/', async (req, res) => {
  const { ref, userEmail, userPseudo, product, lang, qty, unitPrice, total, liveId, date } = req.body;
  try {
    const result = await db.query(
      `INSERT INTO orders (ref, user_email, user_pseudo, product, lang, qty, unit_price, total, live_id, date, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'en-attente-paiement')
       RETURNING *`,
      [ref, userEmail, userPseudo, product, lang, qty || 1, unitPrice, total, liveId, date]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// PATCH /api/orders/:ref — mettre à jour le statut
router.patch('/:ref', async (req, res) => {
  const { status } = req.body;
  try {
    const result = await db.query(
      'UPDATE orders SET status = $1 WHERE ref = $2 RETURNING *',
      [status, req.params.ref]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Commande introuvable' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
