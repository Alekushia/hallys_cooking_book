# 🐧 Hally's Cooking Book

Une appli de cuisine douce et complète pour débuter en cuisine : plein de recettes
du monde entier (française, chinoise, japonaise, coréenne, asie du sud-est,
américaine, africaine...), avec des difficultés variées, des favoris, et un
**garde-manger** qui te propose des recettes selon ce que tu as déjà chez toi.

Pas de framework, pas d'installation : juste du HTML / CSS / JS. Tout fonctionne
directement dans le navigateur (Chrome, Safari...), sur ordinateur comme sur
téléphone.

## 🚀 Lancer l'app en local (sur ton PC)

Il faut un petit serveur local (les navigateurs bloquent certaines choses en
ouvrant juste le fichier `index.html` directement). Le plus simple avec Python
(déjà installé sur Mac) :

```bash
cd "hallys_cooking_book"
python3 -m http.server 8080
```

Puis ouvre `http://localhost:8080` dans Chrome ou Safari.

## 📱 Utiliser l'app sur ton téléphone

### Option 1 — en local, sur ton réseau Wi-Fi (le plus rapide pour tester)

1. Lance le serveur comme ci-dessus sur ton PC.
2. Trouve l'adresse IP locale de ton PC (sur Mac : réglages Wi-Fi, ou
   `ipconfig getifaddr en0` dans le terminal).
3. Sur ton téléphone, connecté au **même Wi-Fi**, ouvre
   `http://<adresse-ip-de-ton-pc>:8080` dans Safari ou Chrome.
4. Tu peux ensuite appuyer sur "Partager" → "Sur l'écran d'accueil" pour avoir
   une icône comme une vraie appli.

### Option 2 — en ligne via GitHub Pages (accessible de partout, et partageable)

1. Crée un dépôt GitHub (public ou privé) et pousse ce projet dessus.
2. Dans les réglages du dépôt sur GitHub → **Pages** → choisis la branche
   `main` et le dossier `/ (root)`.
3. GitHub te donne une adresse du type
   `https://ton-pseudo.github.io/hallys_cooking_book/`.
4. Ouvre cette adresse sur ton téléphone (ou envoie-la à tes ami·es), et ajoute
   l'app à l'écran d'accueil pour un rendu "application".

## 🗂️ Structure du projet

```
index.html          → la page de l'app
css/style.css        → tous les styles (thème pastel rose/jaune)
js/data.js            → la base des recettes + les listes de filtres
js/app.js             → toute la logique (filtres, favoris, garde-manger...)
assets/               → la mascotte Tiplouf le pingouin (illustrations maison)
manifest.json          → pour l'installation sur écran d'accueil (PWA légère)
```

## ✨ Fonctionnalités de cette v1

- Plein de recettes (40+) réparties en 8 cuisines, 3 niveaux de difficulté.
- Recherche par nom ou ingrédient.
- Filtres par cuisine et par difficulté.
- Garde-manger : coche les ingrédients que tu as déjà, l'app calcule un score
  de compatibilité (%) pour chaque recette et peut filtrer/trier pour ne
  montrer que celles réalisables avec ce que tu as.
- Favoris, enregistrés sur ton appareil (localStorage).
- Interface mobile-first, pensée pour être utilisée au téléphone en priorité.

### Limites connues (à améliorer dans une v2)

- Les favoris et le garde-manger sont stockés **localement dans le
  navigateur** : si tu changes d'appareil ou de navigateur, ils ne se
  synchronisent pas (pas de compte / backend pour cette v1).
- Pas encore de photos de recettes (juste des emojis, pour rester léger et
  rapide à charger).

Dis-moi tout ce que tu veux changer, ajouter ou ajuster pour la suite ! 🐧
