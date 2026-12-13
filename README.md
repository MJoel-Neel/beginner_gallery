## `README.md`

```bash
# Galerie d'images

Galerie d'images responsive réalisée en **HTML, CSS et JavaScript vanilla**.
Le projet propose une recherche instantanée, un filtrage par catégorie,
une lightbox navigable au clavier et un mode sombre persistant.

![Aperçu du projet](https://picsum.photos/seed/gallery-og/1200/630)

---

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Aperçu rapide](#aperçu-rapide)
- [Installation](#installation)
- [Structure du projet](#structure-du-projet)
- [Personnalisation](#personnalisation)
- [Documentation](#documentation)
- [Compatibilité](#compatibilité)
- [Auteur](#auteur)
- [Licence](#licence)

---

## Fonctionnalités

- **Grille responsive** : adaptation automatique du nombre de colonnes selon la largeur de l'écran (mobile, tablette, desktop).
- **24 images d'exemple** réparties en 5 catégories (Nature, Urbain, Animal, Abstrait, Voyage).
- **Recherche instantanée** par titre ou par catégorie.
- **Filtres par catégorie** avec un seul filtre actif à la fois.
- **Lightbox** avec :
  - navigation précédent / suivant (boutons ‹ ›),
  - navigation clavier (`←`, `→`, `Échap`),
  - bouton de fermeture visible (✕),
  - bouton de téléchargement de l'image affichée.
- **Mode sombre** avec persistance via `localStorage` et détection de la préférence système.
- **Accessibilité** : attributs `alt` descriptifs, `aria-*`, focus visible, `prefers-reduced-motion`.
- **SEO** : titre descriptif, `meta description`, Open Graph, Twitter Card, favicon SVG.
- **Performance** : chargement différé (`loading="lazy"`), `decoding="async"`, dimensions explicites pour éviter les sauts de mise en page.

---

## Aperçu rapide

| Élément | Détail |
| :-- | :-- |
| Stack | HTML5, CSS3, JavaScript ES2020 (vanilla) |
| Dépendances | Aucune |
| Build | Aucun (100 % statique) |
| Poids | ~30 Ko (hors images distantes) |
| Navigateurs cibles | Chrome, Firefox, Edge, Safari (versions récentes) |

---

## Installation

Aucune dépendance, aucun build. Le projet est **100 % statique**.

### Option 1 — Ouvrir directement

Double-cliquez sur `index.html` dans votre explorateur de fichiers.

> ⚠️ Certains navigateurs bloquent `localStorage` ou les requêtes externes en mode `file://`.
> Dans ce cas, utilisez l'option 2.

### Option 2 — Petit serveur local (recommandé)

```bash
# Python 3
python -m http.server 8000

# ou Node.js (si installé)
npx serve .
```

Puis ouvrez http://localhost:8000

---

## Structure du projet

```
beginner_gallery/
├── index.html              # Page principale (structure sémantique)
├── css/
│   └── style.css           # Styles, thème, responsive
├── js/
│   └── script.js           # Données, rendu, lightbox, thème
├── assets/
│   └── favicon.svg         # Favicon vectorielle
├── docs/
│   ├── GUIDE_UTILISATION.md
│   ├── DESCRIPTION_PROJET.md
│   └── ARCHITECTURE.md
├── README.md               # Ce fichier
└── .gitignore
```

---

## Personnalisation

### Ajouter une image

Ouvrez `js/script.js` et ajoutez une entrée au tableau `IMAGES` :

```javascript
{ id: 25, title: "Mon image", category: "nature",
  src: "https://picsum.photos/seed/monimage/600/400",
  full: "https://picsum.photos/seed/monimage/1600/1067" }
```

La galerie et les filtres sont mis à jour automatiquement.

### Changer les couleurs

Ouvrez `css/style.css` et modifiez les variables dans `:root` (thème clair)
et `[data-theme="dark"]` (thème sombre).

### Remplacer la favicon

Remplacez simplement le fichier `assets/favicon.svg` par votre propre SVG,
ou pointez la balise `<link rel="icon">` dans `index.html` vers un autre fichier.

---

## Documentation

- [Guide d'utilisation](docs/GUIDE_UTILISATION.md) — installation, lancement, utilisation pas à pas.
- [Description du projet](docs/DESCRIPTION_PROJET.md) — objectifs, public visé, périmètre.
- [Architecture](docs/ARCHITECTURE.md) — organisation technique et choix de conception.

---

## Compatibilité

- Chrome 90+, Firefox 90+, Edge 90+, Safari 15+.
- JavaScript ES2020 (`Array.prototype.includes`, `String.prototype.replaceAll`, `matchMedia`, `localStorage`).
- CSS Grid, variables CSS, `aspect-ratio`, `backdrop-filter`, `prefers-reduced-motion`.

---

## Auteur

Projet initial : MJoel-Neel (https://github.com/MJoel-Neel).

---

## Licence

Projet pédagogique, libre d'utilisation et de modification.
```

---

## `docs/GUIDE_UTILISATION.md`

```bash
# Guide d'utilisation

Ce guide explique comment installer, lancer et utiliser la galerie d'images.

---

## 1. Prérequis

- Un navigateur moderne : Chrome, Firefox, Edge ou Safari (versions récentes).
- Facultatif : **Python 3** ou **Node.js** pour lancer un serveur local (recommandé).
- Aucune bibliothèque, aucun framework, aucun gestionnaire de paquets n'est requis.

---

## 2. Installation

### 2.1 Récupérer le projet

Décompressez l'archive `beginner_gallery_final.zip` dans un dossier de votre choix,
puis ouvrez un terminal dans ce dossier.

### 2.2 Vérifier l'arborescence

Votre dossier doit contenir :

```
index.html
css/style.css
js/script.js
assets/favicon.svg
docs/
README.md
.gitignore
```

---

## 3. Lancement

### Option A — Ouvrir directement dans le navigateur

1. Ouvrez l'explorateur de fichiers.
2. Double-cliquez sur `index.html`.

La galerie s'affiche. Certaines fonctionnalités (notamment la persistance du thème)
peuvent être limitées en mode `file://` selon le navigateur.

### Option B — Serveur local (recommandé)

#### Avec Python 3

```bash
python -m http.server 8000
```

#### Avec Node.js

```bash
npx serve .
```

Puis ouvrez l'adresse affichée dans le terminal, généralement
http://localhost:8000

---