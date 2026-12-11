# Arenita Stars : boutique et gestion commerciale

Deux pages statiques (aucun serveur à gérer) :

| Fichier | Rôle |
|---|---|
| `boutique.html` | Vitrine clients : catalogue, promos, panier, commande par WhatsApp |
| `index.html` | Application de gestion (PWA) : stock, ventes, crédits, clients |
| `config.js` | Adresse de ta base Firebase (à remplir une seule fois) |
| `firestore.rules` | Règles de sécurité de la base (à coller dans Firebase) |
| `sw.js`, `manifest.webmanifest`, icônes, logos | Installation et hors ligne |

## Ce qui est public et ce qui ne l'est pas

- **Public** : seuls les produits que tu choisis d'afficher (nom, prix, promo, stock, photo) sont publiés dans la base `publicProducts`. C'est nécessaire pour que la boutique les affiche.
- **Privé** : les clients, les crédits, les ventes et les paiements restent **uniquement sur ton appareil** (base locale du navigateur). Ils ne sont jamais envoyés à GitHub ni à Firebase.
- **Ce dépôt GitHub ne contient aucune donnée produit** : le catalogue vient de Firebase, pas des fichiers.

## Mise en place (une seule fois, environ 15 minutes)

1. **Créer le projet Firebase** : console.firebase.google.com > *Ajouter un projet*. Désactive Google Analytics si on te le propose.
2. **Base de données** : menu *Build > Firestore Database* > *Créer une base de données* > mode **production** > choisis une région proche (ex. `northamerica-northeast1`).
3. **Règles** : onglet *Règles* de Firestore, efface tout, colle le contenu de `firestore.rules` en remplaçant `TON_COURRIEL@exemple.com` par ton courriel, puis *Publier*.
4. **Connexion** : menu *Build > Authentication* > *Commencer* > fournisseur **Courriel/mot de passe** > activer. Onglet *Utilisateurs* > *Ajouter* : crée ton compte avec le même courriel que dans les règles.
5. **Domaine autorisé** : Authentication > *Settings* > *Authorized domains* > *Ajouter le domaine* > `TON-PSEUDO.github.io`.
6. **Configuration** : *Paramètres du projet* (roue) > *Vos applications* > icône `</>` (Web) > enregistrer l'app > copie les valeurs `firebaseConfig`. Remplace les `REMPLACER` dans `config.js`.
7. **GitHub Pages** : *Settings > Pages* > *Deploy from a branch* > `main` > `/ (root)`.

## Utilisation au quotidien

- **Ouvrir `index.html`** (ou l'app installée), puis menu *Plus > Boutique en ligne* et connecte-toi une fois.
- **Vendre** : la vente réduit le stock, et la boutique se met à jour automatiquement.
- **Promo** : dans la fiche d'un produit, renseigne *Prix promo*. Le prix normal apparaît barré dans la boutique.
- **Mettre en avant** : coche *Mettre en avant (spécial)* : le produit passe en tête de la boutique avec une étoile.
- **Retirer un produit de la boutique** : décoche *Afficher sur la boutique* (le produit reste dans ton stock).
- **Publier maintenant** : bouton de la feuille *Boutique en ligne*, utile après une modification hors ligne.
- **Hors ligne** : la vente est enregistrée sur l'appareil et envoyée dès que la connexion revient.

## Corriger une vente ou un paiement

Dans *Crédits*, ouvre la fiche d'un client, puis touche un achat (✎) :
- **Quantité** et **prix unitaire** de l'article : le total, le stock, les coûts et les commissions se recalculent.
- **Montant de chaque paiement** : corrige un montant, ou retire un paiement avec le bouton ✕ (il reste dans l'historique comme annulé).
- Le total des paiements ne peut pas dépasser le nouveau total : l'app te l'indique avant d'enregistrer.

## Mettre à jour le site depuis le téléphone

Dans l'app GitHub ou sur github.com (mode bureau) : *Add file > Upload files*, glisse les fichiers modifiés, puis *Commit*. Après une mise à jour du code, augmente la valeur `CACHE` dans `sw.js` (ex. `gc-v16`).
