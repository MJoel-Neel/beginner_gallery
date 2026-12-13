## `docs/ARCHITECTURE.md`

```bash
# Architecture

## Vue d'ensemble

Projet statique composé de trois fichiers principaux :

```
index.html     → structure sémantique
css/style.css  → présentation, thème et responsive
js/script.js   → données, logique et interaction
```

Aucun build, aucune dépendance. Le navigateur charge les trois fichiers directement.

---

## Rôle de chaque fichier

### `index.html`

Contient :

- Le `<head>` avec les métadonnées SEO, Open Graph, Twitter Card et la favicon.
- Le header avec le titre et le bouton de thème.
- La section de contrôles : recherche + filtres + compteur de résultats.
- La grille de la galerie (vide au chargement, remplie par le JS).
- La lightbox (cachée par défaut via l'attribut `hidden`).
- Le footer.
- Le chargement de `css/style.css` et `js/script.js` (`defer`).

Utilise des attributs ARIA pour l'accessibilité : `aria-label`, `aria-pressed`,
`aria-live`, `aria-modal`, `role="dialog"`.

### `css/style.css`

- **Variables CSS** dans `:root` (thème clair) et `[data-theme="dark"]` (thème sombre).
- **Grille responsive** via `grid-template-columns: repeat(auto-fill, minmax(...))`.
- **Media queries** pour affiner les très petits écrans (640 px et 380 px).
- **Animations** légères (fondu, translation) sur les vignettes et la lightbox.
- **Prise en charge** de `prefers-reduced-motion` pour désactiver les animations si l'utilisateur le demande.

### `js/script.js`

Structuré autour de :

1. **Tableau `IMAGES`** : source de vérité des données (id, title, category, src, full).
2. **Références DOM** : récupérées une seule fois au `DOMContentLoaded`.
3. **État local** : `currentCategory`, `currentSearch`, `visibleImages`, `currentIndex`.
4. **Fonction `renderGallery()`** : filtre `IMAGES` selon l'état, génère les boutons de la galerie, met à jour le compteur, gère l'état vide.
5. **Fonctions de lightbox** : `openLightbox`, `closeLightbox`, `updateLightbox`, `showNext`, `showPrev`.
6. **Gestion du thème** : `applyTheme`, persistance via `localStorage`.
7. **Écouteurs d'événements** : recherche (`input`), filtres (`click`), lightbox (clic + clavier).

---

## Flux de données

```
IMAGES (tableau)
    │
    ▼
renderGallery()
    │
    ├── filtre par currentCategory
    ├── filtre par currentSearch
    │
    ▼
visibleImages (tableau filtré)
    │
    ├── génère <button.gallery-item> avec <img>
    └── met à jour le compteur + l'état vide
    │
    ▼ (clic sur une vignette)
openLightbox(index)
    │
    ▼
currentIndex = index
    │
    ▼
updateLightbox()
    │
    ├── met à jour l'image
    ├── met à jour le titre
    └── met à jour le lien de téléchargement
```

---

## Choix techniques

### Vanilla JS plutôt qu'un framework

- Zéro dépendance, chargement instantané.
- Code lisible pour un débutant.
- Taille finale négligeable (~10 Ko de JS).

### Attribut `hidden` plutôt que `display: none` en JS

- Sémantique correcte pour les lecteurs d'écran (le contenu est réellement caché).
- Le CSS gère l'affichage (`[hidden] { display: none; }` par défaut côté navigateur).
- Permet des transitions si on le souhaite plus tard.

### `loading="lazy"` et `decoding="async"`

- `loading="lazy"` : les vignettes hors écran ne sont chargées qu'à l'approche du viewport.
- `decoding="async"` : le décodage de l'image ne bloque pas le thread principal.
- Combinés, ils améliorent sensiblement les performances perçues.

### `width` et `height` sur les `<img>`

- Évite le Cumulative Layout Shift (CLS) : le navigateur réserve l'espace avant que l'image ne soit chargée.

### Thème persisté via `localStorage`

- Détection initiale via `prefers-color-scheme` (respect du choix système).
- Mémorisation du choix manuel de l'utilisateur.
- Dégradation gracieuse : si `localStorage` est indisponible (mode privé strict), le thème fonctionne quand même pour la session en cours.

### Navigation clavier globale mais conditionnelle

- Les écouteurs `keydown` sont attachés à `document` une seule fois.
- Ils ne réagissent que si `lightbox.hidden === false`, donc pas d'interférence avec le reste de la page.

---

## Limites connues

- **Images distantes** : les visuels proviennent de `picsum.photos`. Une connexion Internet est nécessaire. En cas d'ajout d'images locales, remplacer les URL `src` et `full` par des chemins relatifs (ex. `assets/images/xxx.jpg`).
- **Bouton de téléchargement** : pour les images chargées depuis une origine différente, certains navigateurs ouvrent l'image dans un nouvel onglet au lieu de la télécharger (restriction CORS). Comportement normal, contournable par clic droit → « Enregistrer sous ».
- **Pas de gestion d'état URL** : les filtres et la recherche ne sont pas reflétés dans l'URL, donc non partageables ni conservés au rechargement.
- **Pas de pagination** : toutes les images filtrées sont rendues d'un coup. Avec un jeu de plusieurs centaines d'images, il faudrait envisager une pagination ou un chargement virtuel.
```