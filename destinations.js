const destinations = [
  {
    id: 1,
    name: "Starfall Promenade",
    district: "Aurora Reach",
    type: "Cultural",
    description: "Lantern-lit arcades where constellations are reimagined in murals and music drifts through glowing archways.",
    image_url: "https://images.pexels.com/photos/1796715/pexels-photo-1796715.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/1796715/pexels-photo-1796715.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1796724/pexels-photo-1796724.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    rating: 4.8,
    review_count: 327,
    distance_km: 2.3,
    coordinates: { lat: 40.7128, lng: -74.006 },
    nearby_services: {
      restaurants: [{ name: "Celestial Spoon", rating: 4.7, details: "Sky terrace dining" }],
      lodging: [{ name: "Luminous Inn", rating: 4.6, details: "Boutique suites and spa" }],
      hospitals: [{ name: "Aurora Reach Infirmary", details: "24/7 emergency care" }],
      police: [{ name: "Aurora Watch Post", details: "Tourist assistance desk" }],
      transport: [{ name: "North Spire Skytram", details: "Frequent transit every 10 mins" }],
      events: [{ name: "Lantern Constellation Parade", details: "Nightly performance at 8 PM" }]
    },
    seasonal: { months: "March-May", outfits: "Light jacket recommended for evening winds." },
    reviews: [{ user: "Lyra", rating: 5, text: "Amazing place to explore!" }, { user: "Corin", rating: 4.5, text: "Beautiful lights and atmosphere." }]
  },
  {
    id: 2,
    name: "Moonshard Ruins",
    district: "Moonfall Vale",
    type: "Historical",
    description: "Ancient ruins washed by moonlight with carved halls and stories of a forgotten court.",
    image_url: "https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3374210/pexels-photo-3374210.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    rating: 4.6,
    review_count: 214,
    distance_km: 8.5,
    coordinates: { lat: 40.722, lng: -74.025 },
    nearby_services: {
      restaurants: [{ name: "Valley Ember Table", rating: 4.4, details: "Rustic stews and baked breads" }],
      lodging: [{ name: "Moonwatch Lodge", rating: 4.7, details: "Guided night heritage tours" }],
      hospitals: [{ name: "Moonfall Medical Pavilion", details: "Urgent clinic" }],
      police: [{ name: "Vale Ranger Outpost", details: "Trail safety patrol" }],
      transport: [{ name: "Ruins Waypoint", details: "Shuttle and carriage stop" }],
      events: [{ name: "Silent Court Vigil", details: "Monthly historical reenactment" }]
    },
    seasonal: { months: "October-February", outfits: "Warm layers and sturdy footwear." },
    reviews: [{ user: "Seren", rating: 4.6, text: "Mysterious and deeply atmospheric." }]
  },
  {
    id: 3,
    name: "Everbloom Conservatory",
    district: "Everbloom Ward",
    type: "Natural",
    description: "A vast glasshouse where flowering pathways stay vibrant all year.",
    image_url: "https://images.pexels.com/photos/450516/pexels-photo-450516.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/450516/pexels-photo-450516.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/931162/pexels-photo-931162.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    rating: 4.9,
    review_count: 512,
    distance_km: 3.1,
    coordinates: { lat: 40.705, lng: -74.03 },
    nearby_services: {
      restaurants: [{ name: "Petal & Steam", rating: 4.8, details: "Tea lounge and garden plates" }],
      lodging: [{ name: "Glassleaf Retreat", rating: 4.8, details: "Wellness lodging near gardens" }],
      hospitals: [{ name: "Everbloom Wellness House", details: "General and preventive care" }],
      police: [{ name: "Garden Wardens Office", details: "Visitor support and guidance" }],
      transport: [{ name: "Greenline Tram Loop", details: "Direct line to old town" }],
      events: [{ name: "Dawn Petal Chorus", details: "Morning floral sound installation" }]
    },
    seasonal: { months: "All year, peak spring bloom", outfits: "Breathable layers and walking shoes." },
    reviews: [{ user: "Maris", rating: 5, text: "Best botanical destination in the region." }]
  },
  {
    id: 4,
    name: "Stormspire Lookout",
    district: "Stormspire Heights",
    type: "Natural",
    description: "Cliff-edge panoramic platform with cinematic cloudscapes.",
    image_url: "https://images.pexels.com/photos/206359/pexels-photo-206359.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/206359/pexels-photo-206359.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1054289/pexels-photo-1054289.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    rating: 4.7,
    review_count: 298,
    distance_km: 5.8,
    coordinates: { lat: 40.735, lng: -73.99 },
    nearby_services: {
      restaurants: [{ name: "Thunderhead Cantina", rating: 4.3, details: "Mountain comfort cuisine" }],
      lodging: [{ name: "Spirewind Refuge", rating: 4.5, details: "Cabins with valley view" }],
      hospitals: [{ name: "Heights Emergency Ward", details: "Emergency responders onsite weekends" }],
      police: [{ name: "Stormspire Guardpost", details: "Safety and weather advisories" }],
      transport: [{ name: "Cablecar Heights Line", details: "Runs every 15 mins" }],
      events: [{ name: "Stormwatch Gathering", details: "Guided weather photography session" }]
    },
    seasonal: { months: "June-September", outfits: "Windbreaker, non-slip shoes, light layers." },
    reviews: [{ user: "Garan", rating: 4.6, text: "The horizon views are unforgettable." }]
  },
  {
    id: 5,
    name: "Gilded Wharf Lights",
    district: "Gilded Wharf",
    type: "Cultural",
    description: "A harbor quarter of golden light, local markets, and waterfront music.",
    image_url: "https://images.pexels.com/photos/4254550/pexels-photo-4254550.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/4254550/pexels-photo-4254550.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    rating: 4.4,
    review_count: 190,
    distance_km: 1.9,
    coordinates: { lat: 40.702, lng: -74.012 },
    nearby_services: {
      restaurants: [{ name: "Harbor Ember Grill", rating: 4.5, details: "Seafood and grill plates" }],
      lodging: [{ name: "Dockside Lantern Inn", rating: 4.3, details: "Harbor rooms and sunrise decks" }],
      hospitals: [{ name: "Harbor Medical House", details: "Community clinic" }],
      police: [{ name: "Wharf Tidewatch", details: "Marine patrol and safety desk" }],
      transport: [{ name: "Outer Islets Ferry", details: "Hourly departures" }],
      events: [{ name: "Spice & Story Market", details: "Weekend cultural bazaar" }]
    },
    seasonal: { months: "April-November", outfits: "Light layers with an evening sweater." },
    reviews: [{ user: "Neris", rating: 4.4, text: "Water reflections at dusk are magical." }]
  },
  {
    id: 6,
    name: "Obsidian Gate Plaza",
    district: "Obsidian Quarter",
    type: "Historical",
    description: "A monumental blackstone gate and civic square steeped in dynastic history.",
    image_url: "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/262413/pexels-photo-262413.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    rating: 4.3,
    review_count: 143,
    distance_km: 4.2,
    coordinates: { lat: 40.71, lng: -73.99 },
    nearby_services: {
      restaurants: [{ name: "Rune Etch Bistro", rating: 4.2, details: "Stone oven breads and classics" }],
      lodging: [{ name: "Stone Archive Inn", rating: 4.4, details: "Historic suites and tours" }],
      hospitals: [{ name: "Quarter Medical Lodge", details: "General outpatient services" }],
      police: [{ name: "Heritage Guard Office", details: "Tourist route patrol" }],
      transport: [{ name: "Gate Station", details: "Transit and taxi hub" }],
      events: [{ name: "Dynasty Memorial", details: "Monthly historical procession" }]
    },
    seasonal: { months: "September-December", outfits: "Smart casual attire and comfortable shoes." },
    reviews: [{ user: "Archon", rating: 4.3, text: "A powerful place for history lovers." }]
  }
];

const state = {
  filters: { search: "", district: "all", type: "all", rating: 0, distance: "any", sort: "rating" },
  favorites: JSON.parse(localStorage.getItem("voyanta-favorites") || "[]"),
  favoritesOnly: false,
  currentModalId: null,
  carouselIndex: 0
};

const MOMENTS = {
  dawn: "The kingdom wears rose-gold—early light on every spire.",
  day: "Midday clarity: every path is visible, every color honest.",
  dusk: "Ember and violet gather—lanterns wake before the stars.",
  night: "Night pulls the constellations closer—step softly, dream boldly."
};

function allowsMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches === false;
}

function applyTimeOfDayTheme() {
  const h = new Date().getHours();
  let theme = "night";
  if (h >= 5 && h < 8) theme = "dawn";
  else if (h >= 8 && h < 17) theme = "day";
  else if (h >= 17 && h < 20) theme = "dusk";
  else theme = "night";
  document.documentElement.setAttribute("data-theme", theme);
  const label = document.getElementById("momentLabel");
  if (label) label.textContent = MOMENTS[theme];
}

function setMotionAttribute() {
  document.documentElement.setAttribute("data-motion", allowsMotion() ? "on" : "off");
}

const el = {
  cards: document.getElementById("cards"),
  map: document.getElementById("map"),
  mapRoutes: document.getElementById("mapRoutes"),
  searchInput: document.getElementById("searchInput"),
  suggestions: document.getElementById("suggestions"),
  districtFilter: document.getElementById("districtFilter"),
  typeFilter: document.getElementById("typeFilter"),
  ratingFilter: document.getElementById("ratingFilter"),
  distanceFilter: document.getElementById("distanceFilter"),
  sortSelect: document.getElementById("sortSelect"),
  activeChips: document.getElementById("activeChips"),
  resultsCount: document.getElementById("resultsCount"),
  showFavoritesBtn: document.getElementById("showFavoritesBtn"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  resetFiltersBtnTop: document.getElementById("resetFiltersBtnTop"),
  modal: document.getElementById("destinationModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalImage: document.getElementById("modalImage"),
  prevSlideBtn: document.getElementById("prevSlideBtn"),
  nextSlideBtn: document.getElementById("nextSlideBtn"),
  carouselDots: document.getElementById("carouselDots"),
  modalTitle: document.getElementById("modalTitle"),
  modalSubline: document.getElementById("modalSubline"),
  modalFavBtn: document.getElementById("modalFavBtn"),
  modalDescription: document.getElementById("modalDescription"),
  modalType: document.getElementById("modalType"),
  modalRating: document.getElementById("modalRating"),
  modalDistance: document.getElementById("modalDistance"),
  modalSeason: document.getElementById("modalSeason"),
  modalAdvice: document.getElementById("modalAdvice"),
  serviceSelect: document.getElementById("serviceSelect"),
  serviceList: document.getElementById("serviceList"),
  reviewList: document.getElementById("reviewList"),
  surpriseBtn: document.getElementById("surpriseBtn"),
  copyPlaceLinkBtn: document.getElementById("copyPlaceLinkBtn"),
  toast: document.getElementById("toast"),
  hero: document.getElementById("hero")
};

const DISTRICTS = ["all", ...new Set(destinations.map((d) => d.district))];
el.districtFilter.innerHTML = DISTRICTS.map((d) => `<option value="${d}">${d === "all" ? "All districts" : d}</option>`).join("");

function saveFavorites() {
  localStorage.setItem("voyanta-favorites", JSON.stringify(state.favorites));
}

function getStars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function normalize(text) {
  return text.toLowerCase().trim();
}

function getFilteredDestinations() {
  const q = normalize(state.filters.search);
  const minRating = Number(state.filters.rating || 0);
  let list = destinations.filter((d) => {
    const matchesSearch = !q || [d.name, d.district, d.type, d.description].some((v) => normalize(v).includes(q));
    const matchesDistrict = state.filters.district === "all" || d.district === state.filters.district;
    const matchesType = state.filters.type === "all" || d.type === state.filters.type;
    const matchesRating = d.rating >= minRating;
    const matchesDistance = state.filters.distance === "any" || d.distance_km <= Number(state.filters.distance);
    const matchesFavorites = !state.favoritesOnly || state.favorites.includes(d.id);
    return matchesSearch && matchesDistrict && matchesType && matchesRating && matchesDistance && matchesFavorites;
  });

  if (state.filters.sort === "rating") list.sort((a, b) => b.rating - a.rating);
  if (state.filters.sort === "reviews") list.sort((a, b) => b.review_count - a.review_count);
  if (state.filters.sort === "alpha") list.sort((a, b) => a.name.localeCompare(b.name));

  return list;
}

function renderChips() {
  const chips = [];
  if (state.filters.search) chips.push({ key: "search", label: `Search: ${state.filters.search}` });
  if (state.filters.district !== "all") chips.push({ key: "district", label: state.filters.district });
  if (state.filters.type !== "all") chips.push({ key: "type", label: state.filters.type });
  if (Number(state.filters.rating) > 0) chips.push({ key: "rating", label: `${state.filters.rating}+ stars` });
  if (state.filters.distance !== "any") chips.push({ key: "distance", label: `<= ${state.filters.distance} km` });
  if (state.favoritesOnly) chips.push({ key: "favorites", label: "Favorites only" });

  el.activeChips.innerHTML = chips.map((c) => `<span class="chip">${c.label}<button data-key="${c.key}">✕</button></span>`).join("");
  el.activeChips.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => removeChip(btn.dataset.key));
  });
}

function removeChip(key) {
  if (key === "search") {
    state.filters.search = "";
    el.searchInput.value = "";
  }
  if (key === "district") {
    state.filters.district = "all";
    el.districtFilter.value = "all";
  }
  if (key === "type") {
    state.filters.type = "all";
    el.typeFilter.value = "all";
  }
  if (key === "rating") {
    state.filters.rating = 0;
    el.ratingFilter.value = "0";
  }
  if (key === "distance") {
    state.filters.distance = "any";
    el.distanceFilter.value = "any";
  }
  if (key === "favorites") state.favoritesOnly = false;
  renderAll();
}

function toggleFavorite(id) {
  const idx = state.favorites.indexOf(id);
  if (idx >= 0) state.favorites.splice(idx, 1);
  else state.favorites.push(id);
  saveFavorites();
}

function renderCards(list) {
  const revealCls = allowsMotion() ? " reveal" : "";
  el.cards.innerHTML = list.map((d) => {
    const isFav = state.favorites.includes(d.id);
    return `
      <article class="card${revealCls}" data-id="${d.id}">
        <div class="card-img-wrap">
          <img src="${d.image_url}" alt="${d.name}" />
        </div>
        <div class="card-content">
          <div class="card-title-row">
            <div>
              <h3>${d.name}</h3>
              <p class="district">${d.district}</p>
            </div>
            <button class="fav-btn ${isFav ? "active" : ""}" data-fav="${d.id}" title="Favorite">${isFav ? "♥" : "♡"}</button>
          </div>
          <span class="type-badge">${d.type}</span>
          <div class="rating-row">
            <span class="stars">${getStars(d.rating)} ${d.rating.toFixed(1)}</span>
            <span>${d.review_count} reviews</span>
          </div>
          <div class="rating-row">
            <span class="distance">Distance: ${d.distance_km} km</span>
            <span class="card-cta">Open the story</span>
          </div>
        </div>
      </article>
    `;
  }).join("");

  el.cards.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-fav]")) return;
      const id = Number(card.dataset.id);
      openModal(id);
      highlightMapPin(id);
    });
  });

  el.cards.querySelectorAll("[data-fav]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = Number(btn.dataset.fav);
      toggleFavorite(id);
      renderAll();
      if (state.currentModalId === id) syncModalFavorite();
    });
  });

  setupCardReveal();
}

function setupCardReveal() {
  if (!allowsMotion()) return;
  const cards = el.cards.querySelectorAll(".card.reveal:not(.reveal-visible)");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("reveal-visible");
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
  );
  cards.forEach((c) => io.observe(c));
}

function handleCardTiltMove(e) {
  if (!allowsMotion()) return;
  const card = e.target.closest(".card");
  if (!card || !el.cards.contains(card)) return;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.setProperty("--tiltY", `${x * -10}deg`);
  card.style.setProperty("--tiltX", `${y * 8}deg`);
}

function handleCardTiltOut(e) {
  if (!allowsMotion()) return;
  const card = e.target.closest(".card");
  if (!card) return;
  const next = e.relatedTarget;
  if (!next || !card.contains(next)) {
    card.style.removeProperty("--tiltX");
    card.style.removeProperty("--tiltY");
  }
}

function handleHeroParallax(e) {
  if (!allowsMotion() || !el.hero) return;
  const r = el.hero.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.hero.style.setProperty("--parallaxX", `${x * 14}px`);
  el.hero.style.setProperty("--parallaxY", `${y * 10}px`);
}

function getShareableUrlForPlace(id) {
  try {
    const u = new URL(window.location.href);
    u.searchParams.set("place", String(id));
    return u.href;
  } catch {
    const base = `${window.location.pathname}${window.location.search}`;
    return `${base}${base.includes("#") ? "&" : "#"}place=${id}`;
  }
}

function syncPlaceInUrl(id) {
  if (typeof history === "undefined" || !history.replaceState) return;
  try {
    const u = new URL(window.location.href);
    u.searchParams.set("place", String(id));
    history.replaceState(null, "", u.href);
  } catch {
    try {
      history.replaceState(null, "", `#place=${id}`);
    } catch (_) {}
  }
}

function clearPlaceFromUrl() {
  if (typeof history === "undefined" || !history.replaceState) return;
  try {
    const u = new URL(window.location.href);
    u.searchParams.delete("place");
    if (u.hash && /place=\d+/.test(u.hash)) u.hash = "";
    history.replaceState(null, "", u.pathname + u.search + u.hash);
  } catch (_) {
    /* file:// or restricted contexts */
  }
}

function showToast(message, durationMs = 3200) {
  const t = el.toast;
  if (!t) return;
  t.textContent = message;
  t.classList.add("toast-visible");
  clearTimeout(t._hide);
  t._hide = setTimeout(() => t.classList.remove("toast-visible"), durationMs);
}

function surpriseWander() {
  const pool = getFilteredDestinations();
  const list = pool.length ? pool : destinations;
  const pick = list[Math.floor(Math.random() * list.length)];
  openModal(pick.id);
  highlightMapPin(pick.id);
  highlightCard(pick.id);
  showToast(`The fates chose “${pick.name}”.`);
}

function projectToMap(lat, lng) {
  const minLat = Math.min(...destinations.map((d) => d.coordinates.lat));
  const maxLat = Math.max(...destinations.map((d) => d.coordinates.lat));
  const minLng = Math.min(...destinations.map((d) => d.coordinates.lng));
  const maxLng = Math.max(...destinations.map((d) => d.coordinates.lng));
  const x = ((lng - minLng) / (maxLng - minLng || 1)) * 100;
  const y = 100 - ((lat - minLat) / (maxLat - minLat || 1)) * 100;
  return { x: Math.min(95, Math.max(5, x)), y: Math.min(95, Math.max(5, y)) };
}

function renderMap(list) {
  el.map.querySelectorAll(".map-pin, .pin-tip").forEach((n) => n.remove());
  const routePoints = [];
  list.forEach((d) => {
    const pos = projectToMap(d.coordinates.lat, d.coordinates.lng);
    routePoints.push(pos);
    const pin = document.createElement("button");
    pin.className = "map-pin";
    pin.style.left = `${pos.x}%`;
    pin.style.top = `${pos.y}%`;
    pin.dataset.id = String(d.id);
    pin.title = d.name;
    pin.addEventListener("mouseenter", () => showTooltip(pin, `${d.name} • ${d.rating.toFixed(1)}★`));
    pin.addEventListener("mouseleave", () => removeTooltip());
    pin.addEventListener("click", () => {
      openModal(d.id);
      highlightMapPin(d.id);
      highlightCard(d.id);
    });
    el.map.appendChild(pin);
  });
  renderRoutes(routePoints);
}

function renderRoutes(points) {
  if (points.length < 2) {
    el.mapRoutes.innerHTML = "";
    return;
  }
  const path = points.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ");
  el.mapRoutes.innerHTML = `<path d="${path}"></path>`;
}

function showTooltip(pin, text) {
  removeTooltip();
  const tip = document.createElement("div");
  tip.className = "pin-tip";
  tip.textContent = text;
  pin.appendChild(tip);
}

function removeTooltip() {
  el.map.querySelector(".pin-tip")?.remove();
}

function highlightMapPin(id) {
  el.map.querySelectorAll(".map-pin").forEach((p) => {
    p.classList.toggle("active", Number(p.dataset.id) === id);
  });
}

function highlightCard(id) {
  const card = el.cards.querySelector(`.card[data-id="${id}"]`);
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.style.outline = "2px solid rgba(107, 227, 255, 0.8)";
  setTimeout(() => {
    card.style.outline = "";
  }, 800);
}

function getDestinationById(id) {
  return destinations.find((d) => d.id === id);
}

function syncModalFavorite() {
  const isFav = state.favorites.includes(state.currentModalId);
  el.modalFavBtn.classList.toggle("active", isFav);
  el.modalFavBtn.textContent = isFav ? "♥" : "♡";
}

function renderCarousel(dest) {
  const gallery = dest.gallery?.length ? dest.gallery : [dest.image_url];
  if (state.carouselIndex >= gallery.length) state.carouselIndex = 0;
  el.modalImage.src = gallery[state.carouselIndex];
  el.carouselDots.innerHTML = gallery
    .map((_, i) => `<button class="carousel-dot ${i === state.carouselIndex ? "active" : ""}" data-index="${i}"></button>`)
    .join("");
  el.carouselDots.querySelectorAll(".carousel-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      state.carouselIndex = Number(dot.dataset.index);
      renderCarousel(dest);
    });
  });
}

function renderServiceOptions(dest) {
  const keys = Object.keys(dest.nearby_services);
  el.serviceSelect.innerHTML = keys.map((k) => `<option value="${k}">${k[0].toUpperCase() + k.slice(1)}</option>`).join("");
  renderServiceList(dest, keys[0]);
}

function renderServiceList(dest, key) {
  const list = dest.nearby_services[key] || [];
  el.serviceList.innerHTML = list
    .map((item) => {
      const rating = item.rating ? ` • Rating ${item.rating}` : "";
      return `<div class="service-item"><h5>${item.name}</h5><p>${item.details || ""}${rating}</p></div>`;
    })
    .join("");
}

function renderReviews(dest) {
  el.reviewList.innerHTML = dest.reviews
    .map((r) => `<div class="review-item"><h5>${r.user} • ${r.rating}★</h5><p>${r.text}</p></div>`)
    .join("");
}

function openModal(id) {
  const dest = getDestinationById(id);
  if (!dest) return;
  state.currentModalId = id;
  state.carouselIndex = 0;
  el.modalTitle.textContent = dest.name;
  el.modalSubline.textContent = `${dest.district} • ${dest.review_count} reviews`;
  el.modalDescription.textContent = dest.description;
  el.modalType.textContent = dest.type;
  el.modalRating.textContent = `${dest.rating.toFixed(1)} ★`;
  el.modalDistance.textContent = `${dest.distance_km} km away`;
  el.modalSeason.textContent = `Best season: ${dest.seasonal.months}`;
  el.modalAdvice.textContent = `Travel advice: ${dest.seasonal.outfits}`;
  renderCarousel(dest);
  renderServiceOptions(dest);
  renderReviews(dest);
  syncModalFavorite();
  el.modal.classList.add("open");
  el.modal.setAttribute("aria-hidden", "false");
  syncPlaceInUrl(id);
}

function closeModal() {
  el.modal.classList.remove("open");
  el.modal.setAttribute("aria-hidden", "true");
  state.currentModalId = null;
  clearPlaceFromUrl();
}

async function copyPlaceLink() {
  const id = state.currentModalId;
  if (!id) return;
  const url = getShareableUrlForPlace(id);
  try {
    await navigator.clipboard.writeText(url);
    showToast("Link copied—share the wonder.");
  } catch {
    showToast(url, 7000);
  }
}

function tryOpenFromUrl() {
  let id = null;
  try {
    id = new URL(window.location.href).searchParams.get("place");
  } catch (_) {}
  if (!id && window.location.hash) {
    const m = window.location.hash.match(/place=(\d+)/);
    if (m) id = m[1];
  }
  if (!id) return;
  const n = Number(id);
  if (!getDestinationById(n)) return;
  window.requestAnimationFrame(() => {
    openModal(n);
    highlightMapPin(n);
  });
}

function renderSuggestions() {
  const q = normalize(state.filters.search);
  if (!q) {
    el.suggestions.style.display = "none";
    el.suggestions.innerHTML = "";
    return;
  }
  const candidates = destinations
    .filter((d) => [d.name, d.district, d.type].some((f) => normalize(f).includes(q)))
    .slice(0, 6);
  if (!candidates.length) {
    el.suggestions.style.display = "none";
    el.suggestions.innerHTML = "";
    return;
  }
  el.suggestions.innerHTML = candidates
    .map((d) => `<div class="suggestion-item" data-id="${d.id}"><strong>${d.name}</strong><br><small>${d.district} • ${d.type}</small></div>`)
    .join("");
  el.suggestions.style.display = "block";
  el.suggestions.querySelectorAll(".suggestion-item").forEach((item) => {
    item.addEventListener("click", () => {
      const id = Number(item.dataset.id);
      const d = getDestinationById(id);
      if (!d) return;
      state.filters.search = d.name;
      el.searchInput.value = d.name;
      el.suggestions.style.display = "none";
      renderAll();
      openModal(id);
      highlightMapPin(id);
    });
  });
}

function resetFilters() {
  state.filters = { search: "", district: "all", type: "all", rating: 0, distance: "any", sort: "rating" };
  state.favoritesOnly = false;
  el.searchInput.value = "";
  el.districtFilter.value = "all";
  el.typeFilter.value = "all";
  el.ratingFilter.value = "0";
  el.distanceFilter.value = "any";
  el.sortSelect.value = "rating";
  renderAll();
}

function renderAll() {
  const list = getFilteredDestinations();
  renderCards(list);
  renderMap(list);
  renderChips();
  el.resultsCount.textContent = `${list.length} place${list.length === 1 ? "" : "s"} in your wander`;
  el.showFavoritesBtn.textContent = state.favoritesOnly ? "Showing saved moments" : "Saved moments";
}

function bindEvents() {
  el.searchInput.addEventListener("input", () => {
    state.filters.search = el.searchInput.value;
    renderSuggestions();
    renderAll();
  });
  el.districtFilter.addEventListener("change", () => {
    state.filters.district = el.districtFilter.value;
    renderAll();
  });
  el.typeFilter.addEventListener("change", () => {
    state.filters.type = el.typeFilter.value;
    renderAll();
  });
  el.ratingFilter.addEventListener("change", () => {
    state.filters.rating = Number(el.ratingFilter.value);
    renderAll();
  });
  el.distanceFilter.addEventListener("change", () => {
    state.filters.distance = el.distanceFilter.value;
    renderAll();
  });
  el.sortSelect.addEventListener("change", () => {
    state.filters.sort = el.sortSelect.value;
    renderAll();
  });

  el.showFavoritesBtn.addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    renderAll();
  });

  el.resetFiltersBtn.addEventListener("click", resetFilters);
  el.resetFiltersBtnTop.addEventListener("click", resetFilters);

  el.closeModalBtn.addEventListener("click", closeModal);
  el.modal.addEventListener("click", (e) => {
    if (e.target === el.modal) closeModal();
  });

  el.prevSlideBtn.addEventListener("click", () => {
    const d = getDestinationById(state.currentModalId);
    if (!d) return;
    const gallery = d.gallery?.length ? d.gallery : [d.image_url];
    state.carouselIndex = (state.carouselIndex - 1 + gallery.length) % gallery.length;
    renderCarousel(d);
  });

  el.nextSlideBtn.addEventListener("click", () => {
    const d = getDestinationById(state.currentModalId);
    if (!d) return;
    const gallery = d.gallery?.length ? d.gallery : [d.image_url];
    state.carouselIndex = (state.carouselIndex + 1) % gallery.length;
    renderCarousel(d);
  });

  el.modalFavBtn.addEventListener("click", () => {
    if (!state.currentModalId) return;
    toggleFavorite(state.currentModalId);
    syncModalFavorite();
    renderAll();
  });

  el.serviceSelect.addEventListener("change", () => {
    const d = getDestinationById(state.currentModalId);
    if (!d) return;
    renderServiceList(d, el.serviceSelect.value);
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) {
      el.suggestions.style.display = "none";
    }
  });

  if (el.surpriseBtn) el.surpriseBtn.addEventListener("click", surpriseWander);
  if (el.copyPlaceLinkBtn) el.copyPlaceLinkBtn.addEventListener("click", () => copyPlaceLink());

  if (el.hero && allowsMotion()) {
    el.hero.addEventListener("mousemove", handleHeroParallax, { passive: true });
    el.hero.addEventListener("mouseleave", () => {
      el.hero.style.removeProperty("--parallaxX");
      el.hero.style.removeProperty("--parallaxY");
    });
  }

  el.cards.addEventListener("mousemove", handleCardTiltMove, { passive: true });
  el.cards.addEventListener("mouseout", handleCardTiltOut, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (!el.modal.classList.contains("open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      el.prevSlideBtn.click();
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      el.nextSlideBtn.click();
    }
  });

  window.addEventListener("popstate", () => {
    let hasPlace = false;
    try {
      hasPlace = new URL(window.location.href).searchParams.has("place");
    } catch (_) {}
    if (!hasPlace && window.location.hash.includes("place=")) hasPlace = true;
    if (!hasPlace && el.modal.classList.contains("open")) {
      el.modal.classList.remove("open");
      el.modal.setAttribute("aria-hidden", "true");
      state.currentModalId = null;
    }
  });

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", () => {
    setMotionAttribute();
    renderAll();
  });
}

applyTimeOfDayTheme();
setMotionAttribute();
bindEvents();
renderAll();
tryOpenFromUrl();
