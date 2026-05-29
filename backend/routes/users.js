// ── Utilisateurs ─────────────────────────────
const express = require('express');
const db      = require('../config/db');
const router  = express.Router();

// GET /api/users/check-pseudo/:pseudo
router.get('/check-pseudo/:pseudo', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT id FROM users WHERE LOWER(pseudo) = LOWER($1)',
      [req.params.pseudo]
    );
    res.json({ available: result.rows.length === 0 });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// GET /api/users/:email
router.get('/:email', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT id, email, pseudo, prenom, nom, tel, adresse, code_postal, ville, pays, created_at FROM users WHERE email = $1',
      [req.params.email]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Utilisateur introuvable' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// PATCH /api/users/:email — mettre à jour le profil
router.patch('/:email', async (req, res) => {
  const { pseudo, prenom, nom, tel, adresse, codePostal, ville, pays } = req.body;
  try {
    const result = await db.query(
      `UPDATE users SET
        pseudo = COALESCE($1, pseudo),
        prenom = COALESCE($2, prenom),
        nom    = COALESCE($3, nom),
        tel    = COALESCE($4, tel),
        adresse     = COALESCE($5, adresse),
        code_postal = COALESCE($6, code_postal),
        ville  = COALESCE($7, ville),
        pays   = COALESCE($8, pays)
       WHERE email = $9
       RETURNING id, email, pseudo, prenom, nom, tel, adresse, code_postal, ville, pays`,
      [pseudo, prenom, nom, tel, adresse, codePostal, ville, pays, req.params.email]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Utilisateur introuvable' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;
