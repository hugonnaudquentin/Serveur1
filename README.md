# LiveShop — E-commerce avec flux vidéo en direct

## Structure du projet (racine = Serveur1/)

```
Serveur1/
├── index.html              ← Page d'accueil
├── css/
│   ├── reset.css           ← Reset CSS global
│   ├── style.css           ← Styles communs (navbar, hero, produits...)
│   ├── live.css            ← Styles page live (player, chat, achat)
│   ├── catalogue.css       ← Styles page catalogue
│   └── panier.css          ← Styles page panier
├── js/
│   ├── data.js             ← Données partagées (produits, lives, panier)
│   ├── main.js             ← JS page d'accueil
│   ├── live.js             ← JS page live (chat auto, player, vidéo)
│   ├── catalogue.js        ← JS catalogue + filtres
│   └── panier.js           ← JS panier + commande
├── pages/
│   ├── live.html           ← Page player live + chat + achat
│   ├── catalogue.html      ← Catalogue avec filtres
│   └── panier.html         ← Panier + récapitulatif
└── assets/
    └── img/                ← Répertoire pour vos images produits
```

## Lancer le projet

Ouvrir `index.html` dans un navigateur **ou** servir avec un serveur local :

```bash
# Node.js
npx serve .

# Python
python -m http.server 8080
```

## Pages disponibles

| Page | Fichier | Fonctionnalités |
|---|---|---|
| Accueil | `index.html` | Hero, lives en cours, produits tendance |
| Live | `pages/live.html` | Player vidéo, chat temps réel simulé, achat rapide |
| Catalogue | `pages/catalogue.html` | Filtres par catégorie, prix, promo |
| Panier | `pages/panier.html` | Gestion quantités, totaux, commande |

## Prochaines étapes (backend)

- **Vidéo live** : Intégrer Mux, Cloudflare Stream ou Agora
- **Chat temps réel** : WebSocket (Socket.io) ou Firebase Realtime DB  
- **Auth** : JWT ou OAuth (Google/Apple)
- **Paiement** : Stripe Checkout
- **Base de données** : PostgreSQL + Prisma
- **API REST** : Node.js/Express ou FastAPI (Python)

## Stack technique actuelle

- HTML5 / CSS3 / JavaScript vanilla (ES6+)
- Fonts : Syne (titres) + DM Sans (corps) via Google Fonts
- Persistance panier : localStorage
