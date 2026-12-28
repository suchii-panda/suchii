# SUSHI PANDA — site vitrine & commandes WhatsApp

Site statique en HTML / CSS / JavaScript, sans framework et sans installation.

## Lancer le site

1. Décompresser le dossier `sushi-panda-store`.
2. Ouvrir `index.html` dans Chrome, Edge ou Firefox.
3. Pour publier le site, envoyer **tout le contenu du dossier** sur un hébergement statique (par exemple GitHub Pages). Ne pas envoyer uniquement `index.html` : le dossier `assets` contient les visuels nécessaires.

## Fonctionnalités incluses

- Design responsive mobile / tablette / ordinateur.
- Mascotte Panda dessinée en SVG avec animations CSS (flottement, clignement, mouvement des bras).
- Menu complet avec catégories, recherche et cartes produits illustrées par les photos du dossier fourni.
- Panier avec quantités, suppression et sauvegarde locale dans le navigateur.
- Formulaire de commande : nom, téléphone, adresse et note.
- Envoi du récapitulatif sur WhatsApp. Aucun paiement en ligne ni stockage serveur des commandes.
- Horaires, Instagram et contacts visibles dans le pied de page.

## Modifier les informations

- **Produits et prix :** `app.js`, tableau `PRODUCTS` en haut du fichier.
- **Numéro WhatsApp :** `app.js`, constante `WHATSAPP_NUMBER` (format international sans `+`).
- **Instagram, téléphone et horaires affichés :** `index.html`, section `#contact`.
- **Couleurs et animations :** `styles.css`, variables en haut du fichier.

## Points à confirmer avant publication

Les images fournies contiennent deux jeux de coordonnées différents :

- Capture du profil Instagram : `0698 05 63 66` et `0549 64 82 61`.
- Affiches de menu : `0550 12 34 56` et `0661 23 45 67`.

Le site utilise le premier jeu, provenant de la capture du profil, comme contact affiché et numéro WhatsApp principal. À confirmer avec le commerce.

La Box Crispy Panda affiche exactement `310,000 DA` sur son visuel. Le prix est conservé tel quel dans le site et marqué **à confirmer** car il est très différent du niveau de prix des autres boxes. Vérifier cette ligne avant de prendre des commandes.

Les horaires affichés sont ceux visibles sur la capture Instagram fournie : samedi–jeudi 11h–02h, vendredi 16h–23h.
