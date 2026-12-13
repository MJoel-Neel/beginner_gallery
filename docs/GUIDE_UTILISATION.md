
## 4. Utilisation

### 4.1 Rechercher une image

1. Cliquez sur le champ « Rechercher par titre ou catégorie… ».
2. Tapez par exemple : `renard`, `nature`, `voyage`.

Le filtrage est instantané à chaque frappe.
Le compteur sous les filtres indique le nombre d'images affichées.

### 4.2 Filtrer par catégorie

Cliquez sur l'un des boutons : **Toutes**, **Nature**, **Urbain**,
**Animal**, **Abstrait**, **Voyage**.

- Un seul filtre est actif à la fois.
- La recherche et le filtre se combinent : si vous cherchez « aigle » avec
  le filtre « Animal », vous obtenez uniquement les images d'animaux contenant « aigle ».

### 4.3 Ouvrir une image (lightbox)

Cliquez sur n'importe quelle vignette pour ouvrir l'image en grand.

La lightbox affiche :
- l'image agrandie au centre,
- son titre sous l'image,
- les boutons ‹ (précédent) et › (suivant),
- un bouton ✕ en haut à droite pour fermer,
- un bouton ⬇ en bas à droite pour télécharger l'image.

### 4.4 Naviguer dans la lightbox

| Action | Effet |
| :-- | :-- |
| Clic sur ‹ | Image précédente |
| Clic sur › | Image suivante |
| Touche ← | Image précédente |
| Touche → | Image suivante |
| Touche Échap | Fermer la lightbox |
| Clic sur le fond sombre | Fermer la lightbox |
| Clic sur ✕ | Fermer la lightbox |

> ℹ️ Cliquer **sur l'image elle-même** ne ferme pas la lightbox
> (pour éviter les fermetures accidentelles).

La navigation boucle : après la dernière image, on revient à la première.

### 4.5 Changer de thème

Cliquez sur l'icône en haut à droite :

- 🌙 en thème clair → bascule en thème sombre.
- ☀️ en thème sombre → bascule en thème clair.

Votre choix est mémorisé dans `localStorage` et réappliqué à la prochaine visite.
Par défaut, le thème suit la préférence de votre système
(`prefers-color-scheme`).

---

## 5. Personnalisation

### 5.1 Ajouter ou modifier des images

Ouvrez `js/script.js`. Au début du fichier, le tableau `IMAGES` contient la liste complète.

Pour ajouter une image :

```javascript
{ id: 25, title: "Mon image", category: "nature",
  src: "https://picsum.photos/seed/monimage/600/400",
  full: "https://picsum.photos/seed/monimage/1600/1067" }
```

Champs :

| Champ | Rôle |
| :-- | :-- |
| id | Identifiant unique (nombre) |
| title | Titre affiché et utilisé pour la recherche |
| category | Doit correspondre à une catégorie existante dans `index.html` |
| src | URL de la vignette (idéalement 600×400) |
| full | URL de la version agrandie (lightbox / téléchargement) |

### 5.2 Ajouter une catégorie

1. Dans `index.html`, ajoutez un bouton :

```html
<button type="button" class="filter-btn" data-category="portrait" aria-pressed="false">Portrait</button>
```

2. Dans `js/script.js`, utilisez `"portrait"` comme `category` sur les images concernées.

### 5.3 Modifier les couleurs

Dans `css/style.css`, modifiez les variables en haut du fichier :

```css
:root {
    --color-accent: #2563eb;
    /* ... */
}
[data-theme="dark"] {
    --color-accent: #60a5fa;
    /* ... */
}
```

Tous les éléments qui utilisent ces variables se mettent à jour automatiquement.

### 5.4 Remplacer la favicon

Remplacez le fichier `assets/favicon.svg` par votre propre SVG,
ou modifiez la ligne dans `index.html` :

```html
<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
```

---

## 6. Dépannage

| Problème | Cause probable | Solution |
| :-- | :-- | :-- |
| Les images ne s'affichent pas | Pas de connexion Internet | Les images viennent de picsum.photos ; une connexion est requise |
| Le thème n'est pas mémorisé | Mode file:// avec restrictions | Utilisez un serveur local (voir section 3) |
| Le bouton ⬇ ouvre l'image dans un onglet | Restriction du navigateur (CORS) | Comportement normal pour les images distantes ; clic droit > « Enregistrer sous » |
| La recherche ne trouve rien | Filtre de catégorie incompatible | Cliquez sur « Toutes » puis réessayez |
```

---

## `docs/DESCRIPTION_PROJET.md`

```bash
# Description du projet

## Objectif

Proposer une **galerie d'images responsive** en HTML/CSS/JS vanilla,
au design moderne, accessible et facilement personnalisable,
servant de base solide à un projet plus complet.

Le projet est né d'une galerie minimaliste (5 images, un seul fichier HTML)
et a été enrichi pour devenir une démonstration réaliste de ce qu'on peut faire
sans framework, sans build et sans dépendance.

---

## Public visé

- **Débutants** souhaitant un exemple concret et lisible d'interaction DOM en JavaScript.
- **Développeurs** cherchant une base légère, sans dépendance, pour une galerie.
- **Formateurs** voulant un support pédagogique illustrant le responsive,
  l'accessibilité et le SEO de base.

---

## Fonctionnalités

### Fonctionnalités principales

- Grille responsive automatique (`grid-template-columns: repeat(auto-fill, minmax(...))`).
- 24 images d'exemple réparties en 5 catégories.
- Recherche instantanée par titre ou catégorie.
- Filtres par catégorie.
- Lightbox avec navigation clavier et boutons.
- Bouton de téléchargement de l'image affichée.
- Mode sombre persistant.

### Fonctionnalités d'accessibilité

- Attributs `alt` descriptifs sur toutes les images.
- Attributs `aria-label`, `aria-pressed`, `aria-live`, `aria-modal`.
- Focus visible sur tous les éléments interactifs.
- Prise en charge de `prefers-reduced-motion`.

### Fonctionnalités SEO et intégration

- Balise `<title>` descriptive en français.
- `meta description` adaptée.
- Balises Open Graph et Twitter Card pour le partage.
- Favicon SVG facilement remplaçable.
- `lang="fr"` sur `<html>`.

---

## Contraintes techniques

- **Aucune dépendance externe** : pas de framework, pas de CDN, pas de bibliothèque.
- **Aucune étape de build** : le code est servi tel quel.
- **Compatible** avec les navigateurs modernes (ES2020+).
- **100 % statique** : peut être hébergé sur GitHub Pages, Netlify, Vercel, etc. sans configuration.

---

## Ce que le projet n'est pas

- Ce n'est **pas un CMS** ni une application de gestion d'images.
- Ce n'est **pas un projet back-end** : les images sont chargées depuis un service externe (`picsum.photos`) à des fins de démonstration.
- Ce n'est **pas une bibliothèque réutilisable** packagée (npm, module ES) : c'est un projet complet et autonome.

---

## Améliorations futures envisageables

Ces éléments ne font pas partie de la livraison actuelle mais pourraient être ajoutés :

- Système de favoris (localStorage).
- Tri (alphabétique, par catégorie).
- Chargement infini ou pagination.
- Upload local d'images (via File API).
- Filtre multi-catégories.
- Version PWA (manifest + service worker).

---

## Licence

Projet pédagogique, libre d'utilisation et de modification.
```

---