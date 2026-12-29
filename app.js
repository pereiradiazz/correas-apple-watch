const BANDS = [
  {
    id: "maledan-elastic",
    name: "Maledan Solo Loop Elástica",
    brand: "Maledan",
    type: "elastic",
    typeLabel: "Elástica Solo Loop",
    badge: "Top para Antebrazo",
    featured: true,
    priceUnit: 7.19,
    priceDisplay: "~7,19 €",
    priceNote: "7,99 € (10 % dto. al tramitar)",
    rating: 4.6,
    reviews: 1377,
    sizes: [38, 42],
    sizeText: "Compatible 38 mm y 42 mm (Series 1)",
    forearmScore: "Excelente (desliza al instante)",
    thickness: "Uniforme · pasador ultrafino",
    colorAccent: "#38bdf8",
    description:
      "La opción más redonda si quieres subir el reloj al antebrazo de un tirón. Nailon elástico muy suave, seca rápido tras sudar y tiene calificación Opción Amazon.",
    url: "https://www.amazon.es/dp/B0D7S2CC74"
  },
  {
    id: "gulemfy-velcro",
    name: "Gulemfy Sport Loop (Velcro)",
    brand: "Gulemfy",
    type: "velcro",
    typeLabel: "Velcro Sport Loop",
    badge: "Mejor precio 38/42 mm",
    featured: true,
    priceUnit: 5.40,
    priceDisplay: "5,40 €",
    priceNote: "En negro · otros colores 6,44–8,99 €",
    rating: 4.3,
    reviews: 178,
    sizes: [38, 42],
    sizeText: "Compatible 38 mm y 42 mm (Series 1)",
    forearmScore: "Muy buena (ajuste en 1 s)",
    thickness: "Plana · nailon doble capa",
    colorAccent: "#f59e0b",
    description:
      "Justo dentro de tu presupuesto de 5–6 €. Perfil completamente plano sin hebillas rígidas, transpirable y con velcro firme para aflojar y subirla entre series.",
    url: "https://www.amazon.es/dp/B0GSW28SZ9"
  },
  {
    id: "yoohoo-2pack",
    name: "Yoohoo Pack 2 uds. Sport Loop",
    brand: "Yoohoo",
    type: "velcro",
    typeLabel: "Velcro Sport Loop",
    badge: "Pack 2 · ~4,80 €/ud",
    isPack: true,
    featured: true,
    priceUnit: 4.80,
    priceDisplay: "~9,59 € (2 uds.)",
    priceNote: "~4,80 € por correa con 20 % dto.",
    rating: 4.5,
    reviews: 943,
    sizes: [38, 42],
    sizeText: "Compatible 38 mm y 42 mm (Series 1)",
    forearmScore: "Muy buena (ajuste milimétrico)",
    thickness: "Plana · súper ligera",
    colorAccent: "#ec4899",
    description:
      "Compra maestra para gimnasio: salen a menos de 5 € cada una y así siempre tienes una limpia mientras lavas la que ha absorbido sudor.",
    url: "https://www.amazon.es/dp/B0GPW27LDP"
  },
  {
    id: "sunbysun-elastic",
    name: "Sunbysun Elástica de Nailon",
    brand: "Sunbysun",
    type: "elastic",
    typeLabel: "Elástica Solo Loop",
    badge: "Solo 38 mm · < 5 €",
    featured: false,
    priceUnit: 4.99,
    priceDisplay: "4,99 €",
    priceNote: "Precio directo sin cupón",
    rating: 4.3,
    reviews: 141,
    sizes: [38],
    sizeText: "Solo caja pequeña 38 mm (NO vale para 42 mm S1)",
    limitedSize: true,
    forearmScore: "Excelente (100 % elástica)",
    thickness: "Uniforme · pasador plano",
    colorAccent: "#22c55e",
    description:
      "Si tu Series 1 es el de 38 mm, es la forma más barata de tener una correa elástica sin cierres gordos que se desliza hacia el antebrazo sin molestar.",
    url: "https://www.amazon.es/dp/B0F9WWW3HC"
  },
  {
    id: "yoohoo-single",
    name: "Yoohoo Sport Loop Individual",
    brand: "Yoohoo",
    type: "velcro",
    typeLabel: "Velcro Sport Loop",
    badge: "+4.600 reseñas",
    featured: false,
    priceUnit: 6.99,
    priceDisplay: "6,99 €",
    priceNote: "Desde 6,99 € (granate) según color",
    rating: 4.4,
    reviews: 4660,
    sizes: [38, 42],
    sizeText: "Compatible 38 mm y 42 mm (Series 1)",
    forearmScore: "Muy buena (ajuste con 1 mano)",
    thickness: "Plana · malla transpirable",
    colorAccent: "#ef4444",
    description:
      "Uno de los modelos más vendidos y contrastados de Amazon España. Malla de nailon suave que no irrita con el sudor y aguanta lavados frecuentes.",
    url: "https://www.amazon.es/dp/B0C4T8ZTHM"
  },
  {
    id: "amsky-elastic",
    name: "AMSKY Elástica de Nailon Lisa",
    brand: "AMSKY",
    type: "elastic",
    typeLabel: "Elástica Solo Loop",
    badge: "4,6 ★ · Ultrafina",
    featured: false,
    priceUnit: 7.99,
    priceDisplay: "7,99 €",
    priceNote: "Hasta 10 % dto. comprando varias",
    rating: 4.6,
    reviews: 1145,
    sizes: [38, 42],
    sizeText: "Compatible 38 mm y 42 mm (Series 1)",
    forearmScore: "Excelente (elástica continua)",
    thickness: "100 % plana · anilla fina",
    colorAccent: "#06b6d4",
    description:
      "Tejido liso muy fino que casi ni se nota en la muñeca. Si no te gusta el tacto trenzado y prefieres suavidad total al deslizarla por el brazo, es brutal.",
    url: "https://www.amazon.es/dp/B0D41B3GYX"
  },
  {
    id: "imivio-braided",
    name: "IMIVIO Solo Loop Trenzada",
    brand: "IMIVIO",
    type: "elastic",
    typeLabel: "Elástica Solo Loop",
    badge: "Acabado Trenzado",
    featured: false,
    priceUnit: 7.99,
    priceDisplay: "7,99 €",
    priceNote: "En negro · secado rápido",
    rating: 4.5,
    reviews: 448,
    sizes: [38, 42],
    sizeText: "Compatible 38 mm y 42 mm (Series 1)",
    forearmScore: "Excelente (elástica y flexible)",
    thickness: "Uniforme · deslizador plano",
    colorAccent: "#6366f1",
    description:
      "Estética trenzada muy chula también fuera del gimnasio. Resistente a manchas y agua, elástica para recolocarla rápido en cualquier ejercicio.",
    url: "https://www.amazon.es/dp/B0F1TD9CFB"
  },
  {
    id: "dmveimal-trail",
    name: "DMVEIMAL Trail Loop Nailon",
    brand: "DMVEIMAL",
    type: "trail",
    typeLabel: "Trail Loop",
    badge: "Estilo Ultra · 38/42 mm",
    featured: false,
    priceUnit: 10.69,
    priceDisplay: "10,69 €",
    priceNote: "Sube del presupuesto, estilo Ultra",
    rating: 4.4,
    reviews: 116,
    sizes: [38, 42],
    sizeText: "Compatible 38 mm y 42 mm (Series 1)",
    forearmScore: "Muy buena (lengüeta rápida)",
    thickness: "Ultrafina · tejido técnico",
    colorAccent: "#a78bfa",
    description:
      "Alternativa estilo Trail Loop oficial de Apple: aún más fina que la Sport Loop normal, ligeramente elástica y con tirador rápido para ajustar en marcha.",
    url: "https://www.amazon.es/dp/B0G246MWP8"
  },
  {
    id: "higgs-trail",
    name: "Higgs Trail Loop Nailon",
    brand: "Higgs",
    type: "trail",
    typeLabel: "Trail Loop",
    badge: "Solo 42 mm · Trail Top",
    featured: false,
    priceUnit: 10.39,
    priceDisplay: "~10,39 €",
    priceNote: "12,99 € (20 % dto. al tramitar)",
    rating: 4.4,
    reviews: 713,
    sizes: [42],
    sizeText: "Solo caja grande 42 mm (Series 1/2/3) / 44-49 mm",
    limitedSize: true,
    forearmScore: "Muy buena (lengüeta rápida)",
    thickness: "Ultrafina · sin hebillas",
    colorAccent: "#fb923c",
    description:
      "La Trail Loop con más reseñas si tu Series 1 es de 42 mm y te apetece darte un pequeño capricho de estética deportiva tipo Apple Watch Ultra.",
    url: "https://www.amazon.es/dp/B0F62QCNTG"
  }
];

const STORAGE_FAVS = "aw_gym_bands_favs_v1";
const STORAGE_SIZE = "aw_gym_bands_size_v1";
const STORAGE_BANNER = "aw_gym_bands_banner_dismissed_v1";

const state = {
  size: localStorage.getItem(STORAGE_SIZE) || "all",
  filter: "all",
  sort: "recommended",
  favorites: new Set(JSON.parse(localStorage.getItem(STORAGE_FAVS) || "[]"))
};

// Elements
const bandsGrid = document.getElementById("bandsGrid");
const emptyState = document.getElementById("emptyState");
const resultsSummary = document.getElementById("resultsSummary");
const sizeAlert = document.getElementById("sizeAlert");
const countAll = document.getElementById("countAll");
const countFav = document.getElementById("countFav");
const sortSelect = document.getElementById("sortSelect");
const iosInstallBanner = document.getElementById("iosInstallBanner");
const installModal = document.getElementById("installModal");
const sizeModal = document.getElementById("sizeModal");

function renderBandSVG(band) {
  const accent = band.colorAccent;
  if (band.type === "elastic") {
    return `
      <svg viewBox="0 0 260 56" fill="none" aria-hidden="true">
        <rect x="8" y="18" width="244" height="20" rx="10" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="1.6"/>
        <path d="M22 22 L30 34 M34 22 L42 34 M46 22 L54 34 M58 22 L66 34 M70 22 L78 34 M82 22 L90 34 M170 22 L178 34 M182 22 L190 34 M194 22 L202 34 M206 22 L214 34 M218 22 L226 34 M230 22 L238 34" stroke="${accent}" stroke-opacity="0.6" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="196" y="15" width="7" height="26" rx="3" fill="#e2e8f0"/>
        <rect x="102" y="8" width="56" height="40" rx="12" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        <rect x="108" y="13" width="44" height="30" rx="8" fill="#020617"/>
        <circle cx="130" cy="28" r="9" stroke="${accent}" stroke-width="2.4" stroke-dasharray="40 16" stroke-linecap="round"/>
      </svg>
    `;
  }
  if (band.type === "trail") {
    return `
      <svg viewBox="0 0 260 56" fill="none" aria-hidden="true">
        <rect x="8" y="19" width="244" height="18" rx="9" fill="${accent}" fill-opacity="0.24" stroke="${accent}" stroke-width="1.6"/>
        <line x1="16" y1="28" x2="98" y2="28" stroke="${accent}" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="162" y1="28" x2="242" y2="28" stroke="${accent}" stroke-width="2" stroke-dasharray="4 4"/>
        <rect x="220" y="15" width="14" height="26" rx="4" fill="#fb923c"/>
        <rect x="102" y="8" width="56" height="40" rx="12" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        <rect x="108" y="13" width="44" height="30" rx="8" fill="#020617"/>
        <path d="M118 33 L125 22 L131 29 L136 24 L142 33" stroke="${accent}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }
  // velcro sport loop
  return `
    <svg viewBox="0 0 260 56" fill="none" aria-hidden="true">
      <rect x="8" y="17" width="244" height="22" rx="11" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="1.6"/>
      <rect x="184" y="20" width="44" height="16" rx="5" fill="${accent}" fill-opacity="0.45" stroke="${accent}" stroke-width="1.2"/>
      <circle cx="194" cy="28" r="1.5" fill="#fff"/>
      <circle cx="204" cy="28" r="1.5" fill="#fff"/>
      <circle cx="214" cy="28" r="1.5" fill="#fff"/>
      <rect x="102" y="8" width="56" height="40" rx="12" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
      <rect x="108" y="13" width="44" height="30" rx="8" fill="#020617"/>
      <rect x="118" y="23" width="24" height="10" rx="5" stroke="${accent}" stroke-width="2.2"/>
    </svg>
  `;
}

function updateSizeBanner() {
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.size === state.size);
  });

  sizeAlert.className = "size-alert";
  if (state.size === "38") {
    sizeAlert.classList.add("ok");
    sizeAlert.innerHTML =
      "<strong>Series 1 (38 mm):</strong> En Amazon selecciona siempre la opción <strong>38/40/41 mm</strong>.";
  } else if (state.size === "42") {
    sizeAlert.classList.add("warn");
    sizeAlert.innerHTML =
      "<strong>¡Ojo con 42 mm!</strong> Selecciona <strong>42 mm (Series 1/2/3) / 44/45/49 mm</strong>. NO elijas «42 mm (Series 10)».";
  } else {
    sizeAlert.innerHTML =
      "Mira la parte trasera del reloj: el Series 1 existe en <strong>38 mm</strong> o <strong>42 mm</strong>.";
  }
}

function getFilteredBands() {
  let list = BANDS.filter((band) => {
    if (state.size !== "all" && !band.sizes.includes(Number(state.size))) {
      return false;
    }
    if (state.filter === "budget" && band.priceUnit > 6.5) return false;
    if (state.filter === "elastic" && band.type !== "elastic") return false;
    if (state.filter === "velcro" && band.type !== "velcro") return false;
    if (state.filter === "trail" && band.type !== "trail") return false;
    if (state.filter === "favorites" && !state.favorites.has(band.id)) return false;
    return true;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.priceUnit - b.priceUnit);
  } else if (state.sort === "rating-desc") {
    list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  } else if (state.sort === "reviews-desc") {
    list = [...list].sort((a, b) => b.reviews - a.reviews);
  }

  return list;
}

function render() {
  updateSizeBanner();

  const sizeEligibleCount =
    state.size === "all"
      ? BANDS.length
      : BANDS.filter((b) => b.sizes.includes(Number(state.size))).length;
  countAll.textContent = sizeEligibleCount;
  countFav.textContent = state.favorites.size;

  document.querySelectorAll("#filterChips .chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filter === state.filter);
  });

  const filtered = getFilteredBands();
  resultsSummary.textContent =
    filtered.length === 1
      ? "Mostrando 1 correa"
      : `Mostrando ${filtered.length} correas`;

  if (filtered.length === 0) {
    bandsGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  bandsGrid.innerHTML = filtered
    .map((band) => {
      const isFav = state.favorites.has(band.id);
      const typeClass =
        band.type === "elastic"
          ? "badge-type-elastic"
          : band.type === "trail"
          ? "badge-type-trail"
          : "badge-type-velcro";

      return `
        <article class="band-card ${band.featured ? "featured" : ""}">
          <div class="card-top">
            <div class="badges-wrap">
              <span class="badge ${band.isPack ? "badge-pack" : "badge-top"}">${band.badge}</span>
              <span class="badge ${typeClass}">${band.typeLabel}</span>
            </div>
            <button
              class="fav-btn ${isFav ? "is-fav" : ""}"
              type="button"
              data-fav="${band.id}"
              aria-label="${isFav ? "Quitar de favoritas" : "Guardar en favoritas"}"
              title="${isFav ? "Quitar de favoritas" : "Guardar en favoritas"}"
            >
              ${isFav ? "★" : "☆"}
            </button>
          </div>

          <div class="band-visual">
            ${renderBandSVG(band)}
          </div>

          <div class="band-title-group">
            <h3>${band.name}</h3>
            <div class="band-brand">Marca: ${band.brand}</div>
          </div>

          <div class="price-rating-row">
            <div class="price-block">
              <span class="price-main">${band.priceDisplay}</span>
              <span class="price-note">${band.priceNote}</span>
            </div>
            <div class="rating-block">
              <span class="rating-stars">★ ${band.rating.toFixed(1).replace(".", ",")}</span>
              <span class="rating-count">${band.reviews.toLocaleString("es-ES")} reseñas</span>
            </div>
          </div>

          <p class="band-desc">${band.description}</p>

          <div class="metrics-list">
            <div class="metric-pill">
              <span>Subir al antebrazo</span>
              <strong>${band.forearmScore}</strong>
            </div>
            <div class="metric-pill">
              <span>Grosor / cierre</span>
              <strong>${band.thickness}</strong>
            </div>
          </div>

          <div class="size-compat ${band.limitedSize ? "limited" : ""}">
            <span>${band.limitedSize ? "⚠️" : "✓"}</span>
            <span>${band.sizeText}</span>
          </div>

          <div class="card-actions">
            <a class="btn-amazon" href="${band.url}" target="_blank" rel="noopener noreferrer">
              <span>Ver en Amazon España</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M7 17 17 7M9 7h8v8"/>
              </svg>
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

// Event Listeners
document.querySelectorAll(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.size = btn.dataset.size;
    localStorage.setItem(STORAGE_SIZE, state.size);
    render();
  });
});

document.getElementById("filterChips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  state.filter = chip.dataset.filter;
  render();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

bandsGrid.addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav]");
  if (!favBtn) return;
  const id = favBtn.dataset.fav;
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
  } else {
    state.favorites.add(id);
  }
  localStorage.setItem(STORAGE_FAVS, JSON.stringify([...state.favorites]));
  render();
});

document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  state.size = "all";
  state.filter = "all";
  state.sort = "recommended";
  sortSelect.value = "recommended";
  localStorage.setItem(STORAGE_SIZE, "all");
  render();
});

// Modals
function openModal(el) {
  el.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(el) {
  el.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("installHelpBtn").addEventListener("click", () => openModal(installModal));
document.getElementById("closeModalBtn").addEventListener("click", () => closeModal(installModal));
document.getElementById("modalOkBtn").addEventListener("click", () => closeModal(installModal));
installModal.addEventListener("click", (e) => {
  if (e.target === installModal) closeModal(installModal);
});

document.getElementById("sizeGuideToggle").addEventListener("click", () => openModal(sizeModal));
document.getElementById("closeSizeModalBtn").addEventListener("click", () => closeModal(sizeModal));
document.getElementById("sizeModalOkBtn").addEventListener("click", () => closeModal(sizeModal));
sizeModal.addEventListener("click", (e) => {
  if (e.target === sizeModal) closeModal(sizeModal);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal(installModal);
    closeModal(sizeModal);
  }
});

// Standalone PWA detection (hide install banner when launched as an iOS/iPadOS Home Screen app)
const isStandalone =
  window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;

if (!isStandalone && !localStorage.getItem(STORAGE_BANNER)) {
  iosInstallBanner.hidden = false;
}

if (isStandalone) {
  document.getElementById("installHelpBtn").style.display = "none";
}

document.getElementById("dismissBannerBtn").addEventListener("click", () => {
  iosInstallBanner.hidden = true;
  localStorage.setItem(STORAGE_BANNER, "1");
});

// Register Service Worker for offline PWA support
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

render();
