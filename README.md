# GestionFacile.fr — Site Next.js

Documents professionnels pour TPE, micro-entrepreneurs et artisans.
Propulsé par AC Services.

---

## 🚀 Déploiement en 4 étapes

### 1. Cloner et installer

```bash
git clone https://github.com/TON-USERNAME/gestionfacile.git
cd gestionfacile
npm install
```

### 2. Configurer les variables d'environnement

Copie le fichier `.env.local.example` en `.env.local` et remplis tes clés :

```bash
cp .env.local.example .env.local
```

Puis édite `.env.local` avec tes vraies clés Stripe et email.

### 3. Lancer en local

```bash
npm run dev
```

Le site sera disponible sur http://localhost:3000

### 4. Déployer sur Vercel

1. Push le code sur GitHub
2. Va sur vercel.com → New Project → importe ton repo GitHub
3. Dans Settings → Environment Variables, ajoute toutes les variables de `.env.local`
4. Clique "Deploy" → ton site est en ligne ! 🎉

---

## 📁 Structure du projet

```
gestionfacile/
├── pages/
│   ├── index.js          ← Accueil
│   ├── boutique.js       ← Catalogue des documents
│   ├── sci.js            ← Page création SCI
│   ├── blog/index.js     ← Blog SEO
│   ├── contact.js        ← Page contact
│   ├── success.js        ← Page après paiement
│   └── api/
│       ├── checkout.js   ← Création session Stripe
│       └── webhook.js    ← Livraison automatique des docs
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── ProductCard.js
│   └── CartDrawer.js
├── data/
│   └── products.js       ← Catalogue des produits
└── styles/
    └── globals.css
```

## 📦 Ajouter des documents à vendre

Dans `data/products.js`, ajoute simplement un produit :

```js
{ id: 'compta-05', cat: 'compta', name: 'Mon nouveau document', desc: 'Description...', price: 12, file: 'mon-document.pdf' },
```

Puis place le fichier PDF/Word dans `public/documents/`.

## 🔑 Variables d'environnement requises

| Variable | Description |
|---|---|
| NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY | Clé publique Stripe |
| STRIPE_SECRET_KEY | Clé secrète Stripe |
| STRIPE_WEBHOOK_SECRET | Secret webhook Stripe |
| EMAIL_HOST | Serveur SMTP (ex: smtp.gmail.com) |
| EMAIL_PORT | Port SMTP (ex: 587) |
| EMAIL_USER | Adresse email expéditeur |
| EMAIL_PASS | Mot de passe email |
| NEXT_PUBLIC_URL | URL du site (ex: https://gestionfacile.fr) |
