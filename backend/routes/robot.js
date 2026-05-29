// ── Robot Auto ───────────────────────────────
const express = require('express');
const router  = express.Router();

let orders = []; // partagé avec orders.js en BDD plus tard

// Middleware — vérification du token robot
function robotAuth(req, res, next) {
  const token = req.headers['authorization'];
  if (token !== 'Bearer ' + process.env.ROBOT_TOKEN) {
    return res.status(401).json({ error: 'Non autorisé' });
  }
  next();
}

// GET /api/robot/todo — commandes à traiter par le robot
router.get('/todo', robotAuth, (req, res) => {
  const todo = orders.filter(o => o.status === 'ouvert');
  res.json(todo);
});

// POST /api/robot/done — robot envoie le résultat
router.post('/done', robotAuth, (req, res) => {
  const { ref, statut } = req.body;
  const idx = orders.findIndex(o => o.ref === ref);

  if (idx === -1) return res.status(404).json({ error: 'Commande introuvable' });

  if (statut === 'OK') {
    orders[idx].status = 'ouvert-livraison-en-cours';
  } else {
    orders[idx].status = 'ouvert-sans-livraison';
  }

  res.json({ success: true, order: orders[idx] });
});

module.exports = router;
