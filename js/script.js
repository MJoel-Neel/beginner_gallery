"use strict";

/* ============================================================
   Données des images (24 images, 5 catégories)
   - src  : vignette (600x400)
   - full : version agrandie pour la lightbox et le téléchargement
   ============================================================ */
const IMAGES = [
    // --- Nature ---
    { id: 1,  title: "Forêt brumeuse",         category: "nature",   src: "https://picsum.photos/seed/forest/600/400",     full: "https://picsum.photos/seed/forest/1600/1067" },
    { id: 2,  title: "Montagne enneigée",      category: "nature",   src: "https://picsum.photos/seed/mountain/600/400",   full: "https://picsum.photos/seed/mountain/1600/1067" },
    { id: 3,  title: "Lac au lever du soleil", category: "nature",   src: "https://picsum.photos/seed/lake/600/400",       full: "https://picsum.photos/seed/lake/1600/1067" },
    { id: 4,  title: "Dunes du désert",        category: "nature",   src: "https://picsum.photos/seed/desert/600/400",     full: "https://picsum.photos/seed/desert/1600/1067" },
    { id: 5,  title: "Cascade sauvage",        category: "nature",   src: "https://picsum.photos/seed/waterfall/600/400",  full: "https://picsum.photos/seed/waterfall/1600/1067" },

    // --- Urbain ---
    { id: 6,  title: "Nuit en ville",          category: "urbain",   src: "https://picsum.photos/seed/citynight/600/400",  full: "https://picsum.photos/seed/citynight/1600/1067" },
    { id: 7,  title: "Art urbain",             category: "urbain",   src: "https://picsum.photos/seed/streetart/600/400",  full: "https://picsum.photos/seed/streetart/1600/1067" },
    { id: 8,  title: "Pont métallique",        category: "urbain",   src: "https://picsum.photos/seed/bridge/600/400",     full: "https://picsum.photos/seed/bridge/1600/1067" },
    { id: 9,  title: "Skyline moderne",        category: "urbain",   src: "https://picsum.photos/seed/skyline/600/400",    full: "https://picsum.photos/seed/skyline/1600/1067" },
    { id: 10, title: "Couloir de métro",       category: "urbain",   src: "https://picsum.photos/seed/subway/600/400",     full: "https://picsum.photos/seed/subway/1600/1067" },

    // --- Animal ---
    { id: 11, title: "Renard des bois",        category: "animal",   src: "https://picsum.photos/seed/fox/600/400",        full: "https://picsum.photos/seed/fox/1600/1067" },
    { id: 12, title: "Aigle royal",            category: "animal",   src: "https://picsum.photos/seed/eagle/600/400",      full: "https://picsum.photos/seed/eagle/1600/1067" },
    { id: 13, title: "Chat curieux",           category: "animal",   src: "https://picsum.photos/seed/cat/600/400",        full: "https://picsum.photos/seed/cat/1600/1067" },
    { id: 14, title: "Cerf majestueux",        category: "animal",   src: "https://picsum.photos/seed/deer/600/400",       full: "https://picsum.photos/seed/deer/1600/1067" },
    { id: 15, title: "Chouette observatrice",  category: "animal",   src: "https://picsum.photos/seed/owl/600/400",        full: "https://picsum.photos/seed/owl/1600/1067" },

    // --- Abstrait ---
    { id: 16, title: "Éclats de couleur",      category: "abstrait", src: "https://picsum.photos/seed/colors/600/400",     full: "https://picsum.photos/seed/colors/1600/1067" },
    { id: 17, title: "Géométrie moderne",      category: "abstrait", src: "https://picsum.photos/seed/geometric/600/400",  full: "https://picsum.photos/seed/geometric/1600/1067" },
    { id: 18, title: "Forme liquide",          category: "abstrait", src: "https://picsum.photos/seed/liquid/600/400",     full: "https://picsum.photos/seed/liquid/1600/1067" },
    { id: 19, title: "Néon abstrait",          category: "abstrait", src: "https://picsum.photos/seed/neon/600/400",       full: "https://picsum.photos/seed/neon/1600/1067" },
    { id: 20, title: "Texture organique",      category: "abstrait", src: "https://picsum.photos/seed/texture/600/400",    full: "https://picsum.photos/seed/texture/1600/1067" },

    // --- Voyage ---
    { id: 21, title: "Plage tropicale",        category: "voyage",   src: "https://picsum.photos/seed/beach/600/400",      full: "https://picsum.photos/seed/beach/1600/1067" },
    { id: 22, title: "Temple ancien",          category: "voyage",   src: "https://picsum.photos/seed/temple/600/400",     full: "https://picsum.photos/seed/temple/1600/1067" },
    { id: 23, title: "Sur la route",           category: "voyage",   src: "https://picsum.photos/seed/roadtrip/600/400",   full: "https://picsum.photos/seed/roadtrip/1600/1067" },
    { id: 24, title: "Montgolfière au lever",  category: "voyage",   src: "https://picsum.photos/seed/balloon/600/400",    full: "https://picsum.photos/seed/balloon/1600/1067" }
];

document.addEventListener("DOMContentLoaded", () => {
    /* ----------------------------------------------------------
       Références DOM
       ---------------------------------------------------------- */
    const galleryEl       = document.getElementById("gallery");
    const searchInput     = document.getElementById("search-input");
    const filterBtns      = document.querySelectorAll(".filter-btn");
    const resultCountEl   = document.getElementById("result-count");
    const emptyStateEl    = document.getElementById("empty-state");
    const themeToggle     = document.getElementById("theme-toggle");

    const lightbox        = document.getElementById("lightbox");
    const lightboxImg     = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose   = document.getElementById("lightbox-close");
    const lightboxPrev    = document.getElementById("lightbox-prev");
    const lightboxNext    = document.getElementById("lightbox-next");
    const lightboxDownload= document.getElementById("lightbox-download");

    /* ----------------------------------------------------------
       État
       ---------------------------------------------------------- */
    let currentCategory = "all";
    let currentSearch   = "";
    let visibleImages   = [];
    let currentIndex    = -1;

    /* ----------------------------------------------------------
       Thème (clair / sombre) avec persistance
       ---------------------------------------------------------- */
    const STORAGE_KEY = "gallery-theme";

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        const isDark = theme === "dark";
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀️" : "🌙";
    }

    const savedTheme = (() => {
        try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
    })();
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

    themeToggle.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try { localStorage.setItem(STORAGE_KEY, next); } catch { /* stockage indisponible */ }
    });

    /* ----------------------------------------------------------
       Rendu de la galerie
       ---------------------------------------------------------- */
    function renderGallery() {
        const q = currentSearch.trim().toLowerCase();

        visibleImages = IMAGES.filter((img) => {
            const matchesCategory = currentCategory === "all" || img.category === currentCategory;
            const matchesSearch   = !q
                || img.title.toLowerCase().includes(q)
                || img.category.toLowerCase().includes(q);
            return matchesCategory && matchesSearch;
        });

        galleryEl.innerHTML = "";

        if (visibleImages.length === 0) {
            emptyStateEl.hidden = false;
            resultCountEl.textContent = "";
            return;
        }

        emptyStateEl.hidden = true;

        const fragment = document.createDocumentFragment();
        visibleImages.forEach((img, index) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "gallery-item";
            btn.setAttribute("aria-label", `Ouvrir l'image : ${img.title}`);
            btn.innerHTML = `
                <img src="${img.src}" alt="${img.title}"
                     width="600" height="400" loading="lazy" decoding="async">
                <span class="overlay" aria-hidden="true">${img.title}</span>
            `;
            btn.addEventListener("click", () => openLightbox(index));
            fragment.appendChild(btn);
        });
        galleryEl.appendChild(fragment);

        const n = visibleImages.length;
        resultCountEl.textContent = `${n} image${n > 1 ? "s" : ""} affichée${n > 1 ? "s" : ""}`;
    }

    /* ----------------------------------------------------------
       Recherche & filtres
       ---------------------------------------------------------- */
    searchInput.addEventListener("input", (e) => {
        currentSearch = e.target.value;
        renderGallery();
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => {
                b.classList.remove("is-active");
                b.setAttribute("aria-pressed", "false");
            });
            btn.classList.add("is-active");
            btn.setAttribute("aria-pressed", "true");
            currentCategory = btn.dataset.category;
            renderGallery();
        });
    });

    /* ----------------------------------------------------------
       Lightbox
       ---------------------------------------------------------- */
    function updateLightbox() {
        const img = visibleImages[currentIndex];
        if (!img) return;
        lightboxImg.src     = img.full;
        lightboxImg.alt     = img.title;
        lightboxCaption.textContent = img.title;
        lightboxDownload.href = img.full;
        lightboxDownload.setAttribute(
            "download",
            `${img.title.replace(/\s+/g, "-").toLowerCase()}.jpg`
        );
    }

    function openLightbox(index) {
        if (index < 0 || index >= visibleImages.length) return;
        currentIndex = index;
        updateLightbox();
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
        lightboxClose.focus();
    }

    function closeLightbox() {
        lightbox.hidden = true;
        lightboxImg.src = "";
        document.body.style.overflow = "";
    }

    function showNext() {
        if (visibleImages.length === 0) return;
        currentIndex = (currentIndex + 1) % visibleImages.length;
        updateLightbox();
    }

    function showPrev() {
        if (visibleImages.length === 0) return;
        currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
        updateLightbox();
    }

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click",  (e) => { e.stopPropagation(); showPrev(); });
    lightboxNext.addEventListener("click",  (e) => { e.stopPropagation(); showNext(); });

    // Clic sur le fond (hors image) = fermer
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Navigation clavier
    document.addEventListener("keydown", (e) => {
        if (lightbox.hidden) return;
        if (e.key === "Escape")     closeLightbox();
        if (e.key === "ArrowRight") showNext();
        if (e.key === "ArrowLeft")  showPrev();
    });

    /* ----------------------------------------------------------
       Premier rendu
       ---------------------------------------------------------- */
    renderGallery();
});