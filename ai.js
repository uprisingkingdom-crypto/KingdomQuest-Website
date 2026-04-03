/**
 * Lesotho Majestic Journey — AI Travel Dashboard v2.0 (PRODUCTION)
 * Functional Leaflet map + fully wired markers/cards + safe fallbacks.
 * Updated for horizontal layout with side-by-side form & map.
 *
 * Requirements:
 * - Include Leaflet CSS + JS in your HTML (window.L must exist)
 * - Include a <div id="map"></div> (this script will ensure a minimum height)
 * - Include html2pdf and html2canvas libraries for PDF/PNG downloads
 */
(function () {
  "use strict";

  // ==================== API CONFIGURATION ====================
  const API_CONFIG = {
    BASE_URL: "http://localhost/KingdomQuest-Website/backend/api",
    TIMEOUT: 30000,
    RETRY_COUNT: 3,
  };

  // ==================== REAL LESOTHO DATA ====================
  const LESOTHO_DATA = {
    districts: {
      maseru: { lat: -29.3151, lng: 27.4869, zoom: 9, name: "Maseru" },
      leribe: { lat: -28.8848, lng: 28.0424, zoom: 9, name: "Leribe" },
      berea: { lat: -29.1787, lng: 27.7417, zoom: 9, name: "Berea" },
      mafeteng: { lat: -29.8229, lng: 27.2384, zoom: 9, name: "Mafeteng" },
      mohaleshoek: { lat: -30.1514, lng: 27.4764, zoom: 9, name: "Mohale's Hoek" },
      quthing: { lat: -30.4, lng: 28.0744, zoom: 9, name: "Quthing" },
      qachasnek: { lat: -29.8714, lng: 28.8894, zoom: 9, name: "Qacha's Nek" },
      mokhotlong: { lat: -29.2894, lng: 29.075, zoom: 9, name: "Mokhotlong" },
      thabatseka: { lat: -29.5667, lng: 28.6167, zoom: 9, name: "Thaba-Tseka" },
      buthabuthe: { lat: -28.8016, lng: 28.5519, zoom: 9, name: "Butha-Buthe" },
    },

    landmarks: [
      {
        id: "maletsunyane",
        title: "Maletsunyane Falls Adventure",
        type: "adventure",
        lat: -29.8797,
        lng: 28.8864,
        district: "maseru",
        location: "Semonkong, Maseru district",
        timing: "9:00 AM - 2:00 PM",
        difficulty: "moderate",
        cost: "200-300 LSL",
        weather: "Sunny, 22°C",
        image: "https://images.unsplash.com/photo-1433086966358-548059d931d8?w=900&q=80",
        imageAlt: "Majestic waterfall mist over basalt cliffs",
        description:
          "Where the cliffs embrace the sky and water whispers ancient secrets, your spirit will soar with the spray of Maletsunyane — one of Africa's highest single-drop falls. A 2-3 hour descent rewards with pure alpine majesty.",
        highlights: ["Highest single waterfall in Africa", "Rope descent adventure", "Incredible photography"],
        guide: true,
        duration: "3-4 hours",
      },
      {
        id: "thaba-bosiu",
        title: "Thaba Bosiu Historical Site",
        type: "heritage",
        lat: -29.3586,
        lng: 27.6422,
        district: "maseru",
        location: "Near Maseru (35km)",
        timing: "8:00 AM - 12:00 PM",
        difficulty: "easy",
        cost: "150 LSL",
        weather: "Mild, 20°C",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
        imageAlt: "Mountain plateau at golden hour",
        description:
          "The mountain stronghold of King Moshoeshoe invites you to walk in the footsteps of kings — basalt memories carried on the wind over the kingdom in the sky. UNESCO World Heritage consideration.",
        highlights: ["King Moshoeshoe I's fortress", "Royal burial ground", "360° panoramic views"],
        guide: true,
        duration: "2-3 hours",
      },
      {
        id: "katse",
        title: "Katse Dam & Highlands",
        type: "nature",
        lat: -29.365,
        lng: 28.506,
        district: "thabatseka",
        location: "Thaba-Tseka / Bokong area",
        timing: "10:00 AM - 4:00 PM",
        difficulty: "moderate",
        cost: "180 LSL",
        weather: "Breezy, 18°C",
        image: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=900&q=80",
        imageAlt: "Highland reservoir and mountains",
        description:
          "Turquoise waters hold the sky's reflection; engineering and poetry meet where Lesotho gathers the clouds into a silver seam across the highlands. Second highest dam in Africa.",
        highlights: ["2nd highest dam in Africa", "Boat tours available", "Scenic hiking trails"],
        guide: false,
        duration: "4-6 hours",
      },
      {
        id: "sehlabathebe",
        title: "Sehlabathebe National Park",
        type: "nature",
        lat: -29.8917,
        lng: 29.0783,
        district: "qachasnek",
        location: "Qacha's Nek",
        timing: "7:00 AM - 5:00 PM",
        difficulty: "hard",
        cost: "250-400 LSL",
        weather: "Cool, 16°C",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80",
        imageAlt: "Wild alpine grassland and rock formations",
        description:
          "The roof of the wilderness: wild horses, wild thyme, and silence so deep you hear your own heart echo against the Drakensberg amphitheatre.",
        highlights: ["Wild horses roaming", "Alpine rare bird species", "Pristine ecosystem"],
        guide: true,
        duration: "Full day / 2 days",
      },
      {
        id: "morija",
        title: "Morija Museum & Arts",
        type: "culture",
        lat: -29.6264,
        lng: 27.5026,
        district: "maseru",
        location: "Morija, Maseru district",
        timing: "10:00 AM - 3:00 PM",
        difficulty: "easy",
        cost: "80 LSL",
        weather: "Fair, 21°C",
        image: "https://images.unsplash.com/photo-1513475382583-d06e58bcb0e0?w=900&q=80",
        imageAlt: "Books and heritage interior",
        description:
          "Pages and pottery tell of a nation's first prints and songs — a gentle afternoon among stories that stitched the Basotho tapestry. Home to annual Arts Festival.",
        highlights: ["First printing press of southern Africa", "Contemporary art gallery", "Sacred site"],
        guide: true,
        duration: "2-3 hours",
      },
      {
        id: "afriski",
        title: "AfriSki Mountain Resort",
        type: "adventure",
        lat: -28.9975,
        lng: 28.8394,
        district: "buthabuthe",
        location: "Butha-Buthe",
        timing: "9:00 AM - 4:00 PM",
        difficulty: "hard",
        cost: "450-600 LSL",
        weather: "Cold snap possible, 8°C",
        image: "https://images.unsplash.com/photo-1551524160-4a36e4d077ef?w=900&q=80",
        imageAlt: "Snowy slopes at high altitude",
        description:
          "Even in Africa, winter wears a crown of frost — carve laughter into the slope or sip cocoa as peaks blush at dusk. Africa's only ski resort (seasonal).",
        highlights: ["Only ski resort in Africa", "Mountain biking trails", "Year-round alpine views"],
        guide: false,
        duration: "Half-full day",
      },
      {
        id: "malealea",
        title: "Malealea Village Immersion",
        type: "adventure",
        lat: -29.85,
        lng: 27.65,
        district: "mafeteng",
        location: "Malealea, Mafeteng",
        timing: "8:00 AM - 5:00 PM",
        difficulty: "moderate",
        cost: "350-500 LSL",
        weather: "Variable, 19°C",
        image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=900&q=80",
        imageAlt: "Traditional village and mountain landscape",
        description:
          "Pony trekking through hidden villages, waterfall abseiling, and authentic Basotho hospitality. Live like a local in the real kingdom in the sky.",
        highlights: ["Pony trekking expeditions", "Waterfall abseiling", "Traditional homestays"],
        guide: true,
        duration: "Multi-day",
      },
      {
        id: "cuisine-maseru",
        title: "Sefapano — Market Flavours & Home Kitchens",
        type: "cuisine",
        lat: -29.299,
        lng: 27.486,
        district: "maseru",
        location: "Maseru craft & food stalls",
        timing: "4:00 PM - 8:00 PM",
        difficulty: "easy",
        cost: "50-120 LSL",
        weather: "Pleasant, 19°C",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
        imageAlt: "Warm market food and ceramics",
        description:
          "Twilight hums with grills and laughter: sample hearty stews, flaky maize breads, and honey pearled with mountain thyme — a poem written in smoke and spice.",
        highlights: ["Local market experience", "Home-cooked meals", "Cultural exchange"],
        guide: false,
        duration: "2-3 hours",
      },
      {
        id: "bokong",
        title: "Bokong Nature Reserve & Hermitage",
        type: "nature",
        lat: -29.42,
        lng: 28.52,
        district: "thabatseka",
        location: "Bokong, Thaba-Tseka",
        timing: "8:00 AM - 4:00 PM",
        difficulty: "moderate",
        cost: "120 LSL",
        weather: "Cool, 17°C",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
        imageAlt: "Alpine meadows and hermitage",
        description:
          "A spiritual sanctuary nestled in the highlands where San rock art tells 3000-year-old stories. Pristine alpine environment with endemic plant species.",
        highlights: ["Ancient San rock paintings", "Alpine flora", "Hermitage meditation site"],
        guide: true,
        duration: "3-4 hours",
      },
      {
        id: "moteng-pass",
        title: "Moteng Pass Drive & Scenic Route",
        type: "adventure",
        lat: -29.55,
        lng: 28.15,
        district: "thabatseka",
        location: "Moteng Pass",
        timing: "10:00 AM - 2:00 PM",
        difficulty: "moderate",
        cost: "150 LSL (guide)",
        weather: "Variable, 15°C",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
        imageAlt: "Mountain pass and winding road",
        description:
          "One of the world's highest mountain passes (2,899m). Hairpin turns, breathtaking vistas, and pure adrenaline rush through the roof of southern Africa.",
        highlights: ["Highest pass in southern Africa", "Hairpin turns", "Photography goldmine"],
        guide: false,
        duration: "2-3 hours",
      },
    ],

    cuisine: [
      { name: "Papa", description: "Cornmeal porridge, staple comfort food", vegan: true },
      { name: "Moroho", description: "Collard greens or wild spinach, nutritious side", vegan: true },
      { name: "Lese", description: "Traditional bread, soft and fluffy", vegan: true },
      { name: "Mogodu", description: "Tripe stew, hearty and flavorful", vegan: false },
      { name: "Motoho", description: "Fermented corn gruel, breakfast staple", vegan: true },
      { name: "Lebese", description: "Sorghum beer (traditional), cultural experience", vegan: true },
      { name: "Maize Cob", description: "Roasted corn by roadside, smoky flavor", vegan: true },
      { name: "Locally Caught Trout", description: "Fresh from mountain streams", vegan: false },
    ],

    safetyTips: [
      { category: "Altitude", tip: "Lesotho averages 1,800m elevation. Allow 2-3 days acclimatization. Hydrate constantly." },
      { category: "Weather", tip: "Afternoon thunderstorms are common (Nov-Mar). Plan indoor activities after 2 PM." },
      { category: "Roads", tip: "Mountain roads can ice after rain. Verify pass status with locals. Drive defensively." },
      { category: "Health", tip: "Clinic density is low in remote areas. Carry first aid kit. Nearest hospital: Maseru." },
      { category: "Wildlife", tip: "Rarely encounter large predators. Respect wild horses. Never approach alone." },
      { category: "Cultural", tip: "Greet respectfully. Ask before photographing people. Dress modestly in villages." },
      { category: "Security", tip: "Lesotho is generally safe. Avoid isolated areas after dark. Travel in groups when possible." },
    ],
  };

  // ==================== INTERNATIONALIZATION ====================
  const I18N = {
    en: {
      eyebrow: "Kingdom in the Sky",
      title: "Lesotho — Majestic Journey",
      tagline: "Where clouds meet peaks, and every path tells a story.",
      langLabel: "Language",
      districtLabel: "District",
      daysLabel: "Days",
      styleLabel: "Travel style",
      styleSlow: "Slow & contemplative",
      styleBalanced: "Balanced explorer",
      styleBold: "Bold adventurer",
      interestsLegend: "Interests",
      intHeritage: "Heritage",
      intNature: "Nature",
      intAdventure: "Adventure",
      intCuisine: "Cuisine",
      generateBtn: "Generate itinerary",
      askTitle: "Ask a question",
      askPlaceholder: "Transport, lodging, cuisine, events, culture, safety…",
      askBtn: "Ask",
      itineraryTitle: "Your days",
      addDay: "Add day",
      removeDay: "Remove day",
      reorderHint: "Reorder journey: move days earlier or later; filter to focus one sunrise at a time.",
      weatherLayer: "Weather overlay",
      routesLayer: "Show routes",
      exportTrip: "Export JSON",
      day: (n) => `Day ${n}`,
      allDays: "All days",
      moveUp: "Earlier",
      moveDown: "Later",
      removeActivity: "Remove",
      moveActUp: "Up",
      moveActDown: "Down",
      notesPh: "Add your notes here...",
      generating: "Generating with AI…",
      success: "Success!",
      error: "Oops! Something went wrong.",
      noResults: "No results found. Try adjusting your filters.",
      send: "Add",
    },
  };

  // ==================== STATE ====================
  let lang = "en";
  let map = null;
  let markersLayer = null;
  let routeLayer = null;
  let weatherLayerGroup = null;
  let currentUser = { id: null, token: null };

  const state = {
    days: [],
    filterDay: "all",
    district: "thabatseka",
    preferences: {},
  };

  // Marker lookups for functional hover/click wiring
  const markerByLandmarkId = new Map();

  // ==================== UTILITIES ====================
  const $ = (sel) => document.querySelector(sel);

  function t(key) {
    const bundle = I18N[lang] || I18N.en;
    const v = bundle[key];
    if (typeof v === "function") return v;
    return v ?? I18N.en[key] ?? key;
  }

  function ensureMapHasHeight() {
    const el = $("#map");
    if (!el) return;
    const cs = window.getComputedStyle(el);
    const h = parseFloat(cs.height || "0");
    if (!Number.isFinite(h) || h < 200) {
      el.style.minHeight = "600px";
      el.style.height = "600px";
      el.style.width = "100%";
    }
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      const val = t(k);
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      const val = t(k);
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });
    document.querySelectorAll("option[data-i18n-opt]").forEach((opt) => {
      const k = opt.getAttribute("data-i18n-opt");
      const val = t(k);
      if (typeof val === "string") opt.textContent = val;
    });
  }

  function uid() {
    return "a-" + Math.random().toString(36).slice(2, 11);
  }

  function cloneActivity(landmark) {
    return {
      ...landmark,
      uid: uid(),
      notes: "",
      landmarkId: landmark.id,
    };
  }

  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = String(s ?? "");
    return d.innerHTML;
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function pushSmartAlerts(items) {
    const host = $("#smart-alerts");
    if (!host) return;
    host.innerHTML = "";
    items.forEach((item) => {
      const div = document.createElement("div");
      div.className = `alert-item ${item.type || ""}`.trim();
      div.innerHTML = `<strong>${escapeHtml(item.title || "")}:</strong> ${escapeHtml(item.text || "")}`;
      host.appendChild(div);
    });
  }

  function showLoadingState() {
    pushSmartAlerts([{ type: "tip", title: "AI", text: t("generating") }]);
  }

  function showNotification(message) {
    const notification = $("#download-notification");
    const text = $("#notification-text");
    
    if (notification && text) {
      text.textContent = message;
      notification.removeAttribute("hidden");
      
      setTimeout(() => {
        notification.setAttribute("hidden", "");
      }, 4000);
    }
  }

  // ==================== API ====================
  async function apiCall(endpoint, method = "GET", data = null) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
    try {
      const options = {
        method,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          ...(currentUser.token && { Authorization: `Bearer ${currentUser.token}` }),
        },
      };
      if (data) options.body = JSON.stringify(data);
      const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, options);
      if (!response.ok) throw new Error(`API error: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("API call failed:", error);
      return { success: false, message: error?.message || "Request failed" };
    } finally {
      clearTimeout(timer);
    }
  }

  async function generateItineraryAI(preferences) {
    try {
      showLoadingState();
      const apiResult = await apiCall("/ai/itinerary.php", "POST", preferences);
      if (apiResult?.success && Array.isArray(apiResult.data)) return apiResult.data;
      return generateMockItinerary(preferences);
    } catch (error) {
      console.warn("API generation failed, using mock:", error);
      return generateMockItinerary(preferences);
    }
  }

  function generateMockItinerary(preferences) {
    const { days, interests } = preferences;
    let pool = LESOTHO_DATA.landmarks.filter((a) => {
      if (!interests || interests.length === 0) return true;
      return interests.includes(a.type);
    });
    if (pool.length === 0) pool = [...LESOTHO_DATA.landmarks];

    const shuffled = shuffle([...pool]);
    const resultDays = [];
    for (let d = 0; d < days; d++) {
      const base = shuffled[d % shuffled.length];
      resultDays.push({
        dayIndex: d + 1,
        activities: [cloneActivity(base)],
      });
    }
    return resultDays;
  }

  // ==================== MAP ====================
  function assertLeafletReady() {
    if (!window.L || typeof window.L.map !== "function") {
      pushSmartAlerts([
        {
          type: "error",
          title: "Map",
          text: "Leaflet is not loaded. Add Leaflet CSS + JS to your page, then reload.",
        },
      ]);
      return false;
    }
    return true;
  }

  function initMap() {
    const mapEl = $("#map");
    if (!mapEl) {
      pushSmartAlerts([{ type: "error", title: "Map", text: "Missing #map element in HTML." }]);
      return;
    }
    ensureMapHasHeight();
    if (!assertLeafletReady()) return;

    const center = LESOTHO_DATA.districts[state.district] || LESOTHO_DATA.districts.maseru;

    if (map) {
      map.remove();
      map = null;
    }

    map = window.L.map("map", { zoomControl: true }).setView([center.lat, center.lng], center.zoom);

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    markersLayer = window.L.layerGroup().addTo(map);
    routeLayer = window.L.layerGroup().addTo(map);
    weatherLayerGroup = window.L.layerGroup().addTo(map);

    buildLegend();
    refreshMap();

    setTimeout(() => {
      try {
        map.invalidateSize();
      } catch (_) {}
    }, 0);
  }

  function buildLegend() {
    const leg = $("#map-legend");
    if (!leg) return;
    leg.innerHTML = "<strong>Landmarks</strong>";

    const typeGroups = {};
    LESOTHO_DATA.landmarks.forEach((land) => {
      if (!typeGroups[land.type]) typeGroups[land.type] = [];
      typeGroups[land.type].push(land);
    });

    const colors = {
      adventure: "#e85d4c",
      heritage: "#c9a227",
      nature: "#4ade80",
      culture: "#a78bfa",
      cuisine: "#f472b6",
    };

    Object.keys(typeGroups).forEach((type) => {
      const row = document.createElement("div");
      row.className = "row";
      const color = colors[type] || "#999";
      row.innerHTML = `<span class="legend-dot" style="background:${color}"></span> ${escapeHtml(type.toUpperCase())}`;
      leg.appendChild(row);
    });
  }

  function clearMapLayers() {
    markerByLandmarkId.clear();
    if (markersLayer) markersLayer.clearLayers();
    if (routeLayer) routeLayer.clearLayers();
    if (weatherLayerGroup) weatherLayerGroup.clearLayers();
  }

  function refreshMap() {
    if (!map || !markersLayer) return;

    clearMapLayers();

    const showRoutes = $("#toggle-routes") ? $("#toggle-routes").checked !== false : true;
    const showWeather = $("#toggle-weather") ? $("#toggle-weather").checked !== false : true;

    const pts = [];
    const days = state.days;
    const typeColors = {
      adventure: "#e85d4c",
      heritage: "#c9a227",
      nature: "#4ade80",
      culture: "#a78bfa",
      cuisine: "#f472b6",
    };

    // Markers (all landmarks)
    LESOTHO_DATA.landmarks.forEach((landmark) => {
      const color = typeColors[landmark.type] || "#999";
      const icon = window.L.divIcon({
        className: "custom-marker",
        html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:3px solid #fff;box-shadow:0 0 0 2px ${color}66;cursor:pointer;"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });

      const marker = window.L.marker([landmark.lat, landmark.lng], { icon })
        .bindPopup(
          `<div style="min-width: 220px;">
            <h3 style="margin:0 0 8px;">${escapeHtml(landmark.title)}</h3>
            <p style="margin:0 0 6px;font-size:0.9rem;">${escapeHtml(landmark.location)}</p>
            <small>
              ${landmark.difficulty ? `Difficulty: ${escapeHtml(landmark.difficulty)}<br>` : ""}
              ${landmark.cost ? `Cost: ${escapeHtml(landmark.cost)}<br>` : ""}
              ${landmark.duration ? `Duration: ${escapeHtml(landmark.duration)}` : ""}
            </small>
          </div>`
        )
        .on("mouseover", () => highlightCardsForLandmark(landmark.id, true))
        .on("mouseout", () => highlightCardsForLandmark(landmark.id, false))
        .on("click", () => focusCardsForLandmark(landmark.id));

      marker.landmarkId = landmark.id;
      markersLayer.addLayer(marker);
      markerByLandmarkId.set(landmark.id, marker);
    });

    // Route points from visible itinerary activities
    days.forEach((day) => {
      const take =
        state.filterDay === "all" ? day.activities : day.dayIndex === state.filterDay ? day.activities : [];
      take.forEach((act) => pts.push([act.lat, act.lng]));
    });

    if (showRoutes && pts.length > 1 && routeLayer) {
      window.L.polyline(pts, {
        color: "#e879f9",
        weight: 3,
        opacity: 0.7,
        dashArray: "8 6",
      }).addTo(routeLayer);
    }

    if (showWeather) drawWeatherOverlay();

    const dc = LESOTHO_DATA.districts[state.district];
    if (dc) map.setView([dc.lat, dc.lng], dc.zoom, { animate: true });
    fitBoundsIfNeeded(pts, dc);
  }

  function fitBoundsIfNeeded(pts, dc) {
    if (!map) return;
    if (pts.length >= 2) {
      const b = window.L.latLngBounds(pts);
      map.fitBounds(b.pad(0.15), { animate: true, maxZoom: 11 });
    } else if (pts.length === 1) {
      map.setView(pts[0], Math.max(map.getZoom(), 10), { animate: true });
    } else if (dc) {
      map.setView([dc.lat, dc.lng], dc.zoom, { animate: true });
    }
  }

  function drawWeatherOverlay() {
    if (!map || !weatherLayerGroup) return;
    const bounds = map.getBounds();
    const nw = bounds.getNorthWest();
    const se = bounds.getSouthEast();
    const layer = window.L.rectangle(
      [
        [nw.lat, nw.lng],
        [se.lat, se.lng],
      ],
      {
        stroke: false,
        fillColor: "#38bdf8",
        fillOpacity: 0.08,
        interactive: false,
      }
    );
    weatherLayerGroup.addLayer(layer);
  }

  function highlightCardsForLandmark(landmarkId, on) {
    document.querySelectorAll(".day-card").forEach((c) => {
      if (c.dataset.landmarkId === landmarkId) c.classList.toggle("map-highlight", on);
    });
  }

  function focusCardsForLandmark(landmarkId) {
    const card = document.querySelector(`.day-card[data-landmark-id="${CSS.escape(landmarkId)}"]`);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("map-highlight");
    setTimeout(() => card.classList.remove("map-highlight"), 800);
  }

  function setMarkerEmphasis(landmarkId, on) {
    const m = markerByLandmarkId.get(landmarkId);
    if (!m) return;
    const el = m.getElement?.();
    if (!el) return;
    el.style.transform = on ? "scale(1.35)" : "scale(1)";
    el.style.transformOrigin = "center";
    if (on) m.openPopup?.();
  }

  // ==================== ITINERARY UI ====================
  function renderDayFilters() {
    const host = $("#day-filters");
    if (!host) return;
    host.innerHTML = "";

    const all = document.createElement("button");
    all.type = "button";
    all.className = "day-pill" + (state.filterDay === "all" ? " active" : "");
    all.textContent = t("allDays");
    all.addEventListener("click", () => {
      state.filterDay = "all";
      renderDayFilters();
      renderCards();
      refreshMap();
    });
    host.appendChild(all);

    state.days.forEach((day, idx) => {
      const wrap = document.createElement("span");
      wrap.className = "day-pill-container";

      const label = document.createElement("button");
      label.type = "button";
      label.className = "day-pill" + (state.filterDay === day.dayIndex ? " active" : "");
      label.textContent = t("day")(day.dayIndex);
      label.addEventListener("click", () => {
        state.filterDay = day.dayIndex;
        renderDayFilters();
        renderCards();
        refreshMap();
      });

      const reorder = document.createElement("span");
      reorder.className = "reorder";

      const up = document.createElement("button");
      up.type = "button";
      up.className = "micro";
      up.title = t("moveUp");
      up.textContent = "↑";
      up.addEventListener("click", (e) => {
        e.stopPropagation();
        if (idx === 0) return;
        swapDays(idx, idx - 1);
      });

      const down = document.createElement("button");
      down.type = "button";
      down.className = "micro";
      down.title = t("moveDown");
      down.textContent = "↓";
      down.addEventListener("click", (e) => {
        e.stopPropagation();
        if (idx === state.days.length - 1) return;
        swapDays(idx, idx + 1);
      });

      reorder.appendChild(up);
      reorder.appendChild(down);
      wrap.appendChild(label);
      wrap.appendChild(reorder);
      host.appendChild(wrap);
    });
  }

  function swapDays(i, j) {
    const arr = state.days;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    arr.forEach((d, k) => (d.dayIndex = k + 1));
    if (typeof state.filterDay === "number") {
      const fi = state.days.findIndex((d) => d.dayIndex === state.filterDay);
      state.filterDay = fi >= 0 ? state.days[fi].dayIndex : "all";
    }
    renderDayFilters();
    renderCards();
    refreshMap();
  }

  function renderCards() {
    const host = $("#itinerary-cards");
    if (!host) return;
    host.innerHTML = "";

    if (state.days.length === 0) {
      host.innerHTML = `<p style="color: var(--ink-secondary, #9aa); text-align: center; padding: 2rem;">${escapeHtml(
        t("noResults")
      )}</p>`;
      return;
    }

    state.days.forEach((day) => {
      if (state.filterDay !== "all" && state.filterDay !== day.dayIndex) return;
      day.activities.forEach((act, ai) => host.appendChild(buildCard(day, act, ai)));
    });
  }

  function buildCard(day, act, actIndex) {
    const div = document.createElement("div");
    div.className = "day-card filtered-visible";
    div.dataset.day = String(day.dayIndex);
    div.dataset.activityUid = act.uid;
    div.dataset.landmarkId = act.landmarkId || "";

    div.innerHTML = `
      <div class="card-header">
        <div class="day-badge">${escapeHtml(t("day")(day.dayIndex))}</div>
        <span class="type-badge ${escapeHtml(act.type)}">${escapeHtml(String(act.type || "").toUpperCase())}</span>
      </div>
      <h3 class="activity-title">${escapeHtml(act.title)}</h3>
      <img src="${escapeHtml(act.image)}" alt="${escapeHtml(act.imageAlt)}" loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=80'">
      <p class="activity-description" contenteditable="true" spellcheck="true">${escapeHtml(act.description)}</p>
      <div class="activity-meta">
        <div><strong>📍</strong> ${escapeHtml(act.location)}</div>
        <div><strong>⏱️</strong> ${escapeHtml(act.timing)}</div>
        <div><strong>⛰️</strong> ${escapeHtml(act.difficulty || "N/A")}</div>
        <div><strong>💰</strong> ${escapeHtml(act.cost || "Variable")}</div>
        <div><strong>⌛</strong> ${escapeHtml(act.duration || "2-3 hours")}</div>
      </div>
      ${
        act.highlights
          ? `<div class="highlights"><strong>Highlights:</strong> ${act.highlights.map(escapeHtml).join(" • ")}</div>`
          : ""
      }
      <div class="card-controls">
        <button type="button" class="btn btn-small" data-act="up">${escapeHtml(t("moveActUp"))}</button>
        <button type="button" class="btn btn-small" data-act="down">${escapeHtml(t("moveActDown"))}</button>
        <button type="button" class="btn btn-small btn-danger" data-act="rm">${escapeHtml(t("removeActivity"))}</button>
      </div>
      <textarea class="user-notes" placeholder="${escapeHtml(t("notesPh"))}">${escapeHtml(act.notes || "")}</textarea>
    `;

    const desc = div.querySelector(".activity-description");
    desc.addEventListener("blur", () => {
      act.description = desc.textContent.trim();
    });

    const notes = div.querySelector(".user-notes");
    notes.addEventListener("input", () => {
      act.notes = notes.value;
    });

    div.querySelectorAll(".card-controls button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.getAttribute("data-act");
        if (kind === "up") moveActivity(day, actIndex, -1);
        if (kind === "down") moveActivity(day, actIndex, 1);
        if (kind === "rm") removeActivity(day, actIndex);
      });
    });

    div.addEventListener("mouseenter", () => setMarkerEmphasis(act.landmarkId, true));
    div.addEventListener("mouseleave", () => setMarkerEmphasis(act.landmarkId, false));
    div.addEventListener("click", () => {
      const m = markerByLandmarkId.get(act.landmarkId);
      if (m && map) {
        map.setView(m.getLatLng(), Math.max(map.getZoom(), 10), { animate: true });
        m.openPopup?.();
      }
    });

    return div;
  }

  function moveActivity(day, index, delta) {
    const arr = day.activities;
    const j = index + delta;
    if (j < 0 || j >= arr.length) return;
    [arr[index], arr[j]] = [arr[j], arr[index]];
    renderCards();
    refreshMap();
  }

  function removeActivity(day, index) {
    day.activities.splice(index, 1);
    if (day.activities.length === 0) {
      state.days = state.days.filter((d) => d !== day);
      state.days.forEach((d, k) => (d.dayIndex = k + 1));
      state.filterDay = "all";
    }
    renderDayFilters();
    renderCards();
    refreshMap();
  }

  function addDay() {
    const next = state.days.length + 1;
    const template = cloneActivity(LESOTHO_DATA.landmarks[next % LESOTHO_DATA.landmarks.length]);
    state.days.push({ dayIndex: next, activities: [template] });
    state.days.forEach((d, k) => (d.dayIndex = k + 1));
    state.filterDay = next;
    renderDayFilters();
    renderCards();
    refreshMap();
  }

  function removeDay() {
    if (state.days.length <= 1) return;
    let idx = state.days.length - 1;
    if (typeof state.filterDay === "number") {
      const i = state.days.findIndex((d) => d.dayIndex === state.filterDay);
      if (i >= 0) idx = i;
    }
    state.days.splice(idx, 1);
    state.days.forEach((d, k) => (d.dayIndex = k + 1));
    state.filterDay = "all";
    renderDayFilters();
    renderCards();
    refreshMap();
  }

  // ==================== Q&A ====================
  function answerTravelQuestion(q) {
    const low = String(q || "").toLowerCase();
    const responses = {
      transport:
        "Shared taxis (minibuses) connect major towns daily. For mountain areas, hire a 4x4 with driver (500-800 LSL/day). Book directly with lodges. Road conditions: excellent on main routes, rough on highland passes.",
      lodging:
        "Maseru has hotels (500-1500 LSL). Mountain lodges (400-800 LSL): Semonkong Lodge, Malealea Lodge. Budget guesthouses (150-300 LSL). Book ahead in peak season (Oct-Nov, Dec-Jan).",
      cuisine:
        "Try: Papa (cornmeal staple), Moroho (leafy greens), Motoho (fermented porridge), Lese (bread), Mogodu (tripe). Cost: 30-80 LSL per meal. Local markets have fresh produce.",
      events:
        "Morija Arts & Culture Festival (May-June). Bushman's Nek Festival. Local harvest celebrations vary. Check with tourism office for current dates.",
      culture:
        'Greeting: "Lumela" (Sesotho). Ask before photos. Dress modestly in villages. Basotho blankets are cultural pride. Thaba Bosiu holds spiritual significance.',
      safety:
        "Lesotho is safe for tourists. Avoid walking alone after dark in cities. Mountain passes can ice after rain. Keep emergency contacts. Altitude: 1,800-3,482m—acclimatize 2-3 days.",
      weather:
        "Summer (Nov-Mar): 15-25°C, thunderstorms afternoon. Winter (Jun-Aug): 0-10°C, snow on peaks. Best months: Sep-Oct, Apr-May. Pack layers always.",
      default:
        "Lesotho rewards curiosity. Start in Maseru, spend 3-4 days in highlands, experience pony trekking in Malealea. Let weather and local wisdom guide you.",
    };

    let category = "default";
    Object.keys(responses).forEach((key) => {
      if (new RegExp(key, "i").test(low)) category = key;
    });

    return { text: responses[category], source: "KingdomQuest Local Knowledge Base", category };
  }

  // ==================== GENERATION FLOW ====================
  function readInterestsFromUI() {
    const picked = [];
    document.querySelectorAll('input[name="interest"]:checked').forEach((x) => picked.push(x.value));
    if (picked.length) return picked;

    const ids = [
      { id: "interest-heritage", val: "heritage" },
      { id: "interest-nature", val: "nature" },
      { id: "interest-adventure", val: "adventure" },
      { id: "interest-cuisine", val: "cuisine" },
    ];
    ids.forEach((x) => {
      const el = $("#" + x.id);
      if (el && el.checked) picked.push(x.val);
    });
    return picked;
  }

  async function runGeneration() {
    const districtEl = $("#district-dropdown");
    const daysEl = $("#trip-days");
    const styleEl = $("#travel-style");

    const district = districtEl ? districtEl.value : state.district;
    const days = Math.min(14, Math.max(1, parseInt(daysEl ? daysEl.value : "4", 10) || 4));
    const style = styleEl ? styleEl.value : "balanced";
    const interests = readInterestsFromUI();

    state.district = district || state.district;
    state.preferences = { district: state.district, days, style, interests };

    try {
      const resultDays = await generateItineraryAI(state.preferences);
      if (!Array.isArray(resultDays)) throw new Error("Invalid itinerary result");
      state.days = resultDays.map((d, idx) => ({
        dayIndex: idx + 1,
        activities: Array.isArray(d.activities)
          ? d.activities.map((a) => ({
              ...a,
              uid: a.uid || uid(),
              notes: a.notes || "",
              landmarkId: a.landmarkId || a.id || "",
            }))
          : [],
      }));

      const byId = new Map(LESOTHO_DATA.landmarks.map((l) => [l.id, l]));
      state.days.forEach((day) => {
        day.activities = day.activities
          .map((a) => {
            if (!a.landmarkId) {
              const maybe = byId.get(a.id);
              if (maybe) return { ...cloneActivity(maybe), notes: a.notes || "" };
            }
            return a;
          })
          .filter((a) => a && a.lat != null && a.lng != null);
      });

      state.filterDay = "all";
      pushSmartAlerts([{ type: "success", title: "Itinerary", text: "Generated and mapped successfully." }]);
    } catch (e) {
      console.error(e);
      pushSmartAlerts([{ type: "error", title: "Itinerary", text: t("error") }]);
    }

    renderDayFilters();
    renderCards();
    refreshMap();
  }

  // ==================== DOWNLOAD / EXPORT ====================
  function downloadJSON() {
    try {
      if (state.days.length === 0) {
        showNotification("No itinerary to download");
        return;
      }

      const data = {
        metadata: {
          title: t("title"),
          district: LESOTHO_DATA.districts[state.district]?.name || state.district,
          createdAt: new Date().toISOString(),
          language: lang,
        },
        days: state.days,
        preferences: state.preferences,
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `lesotho-itinerary-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      showNotification("✓ JSON downloaded successfully!");
    } catch (error) {
      console.error("JSON download error:", error);
      showNotification("Error generating JSON");
    }
  }

  async function downloadAsPDF() {
    showNotification("Preparing PDF...");
    
    try {
      if (state.days.length === 0) {
        showNotification("No itinerary to download");
        return;
      }

      if (!window.html2pdf) {
        showNotification("PDF library not loaded");
        return;
      }

      const opt = {
        margin: 10,
        filename: `Lesotho-Journey-Itinerary-${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
      };

      const pdfContent = createPrintableContent();
      await window.html2pdf().set(opt).from(pdfContent).save();
      
      showNotification("✓ PDF downloaded successfully!");
    } catch (error) {
      console.error("PDF download error:", error);
      showNotification("Error generating PDF");
    }
  }

  async function downloadAsPNG() {
    showNotification("Preparing PNG...");
    
    try {
      if (state.days.length === 0) {
        showNotification("No itinerary to download");
        return;
      }

      if (!window.html2canvas) {
        showNotification("Canvas library not loaded");
        return;
      }

      const container = document.createElement("div");
      container.style.position = "fixed";
      container.style.top = "-9999px";
      container.style.left = "-9999px";
      container.style.width = "1200px";
      container.style.backgroundColor = "#0f1419";
      container.style.padding = "40px";
      container.innerHTML = createPrintableContent();
      document.body.appendChild(container);

      const canvas = await window.html2canvas(container, {
        backgroundColor: "#0f1419",
        scale: 2,
        useCORS: true,
        logging: false
      });

      document.body.removeChild(container);

      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `Lesotho-Journey-Itinerary-${new Date().toISOString().split('T')[0]}.png`;
      link.click();

      showNotification("✓ PNG downloaded successfully!");
    } catch (error) {
      console.error("PNG download error:", error);
      showNotification("Error generating PNG");
    }
  }

  function createPrintableContent() {
    const header = `
      <div style="text-align: center; margin-bottom: 30px; color: #fff;">
        <h1 style="margin: 0; font-size: 32px; color: #ffd700;">Lesotho — Majestic Journey</h1>
        <p style="margin: 10px 0 0 0; color: #b0b8c1; font-size: 14px;">Your Personal Travel Itinerary</p>
        <p style="margin: 5px 0 0 0; color: #7a8292; font-size: 12px;">Generated: ${new Date().toLocaleDateString()}</p>
      </div>
    `;

    const summary = `
      <div style="margin-bottom: 20px; padding: 15px; background: rgba(255, 215, 0, 0.1); border-radius: 8px; color: #b0b8c1;">
        <p><strong>District:</strong> ${escapeHtml(LESOTHO_DATA.districts[state.district]?.name || state.district)}</p>
        <p><strong>Duration:</strong> ${state.preferences.days} days</p>
        <p><strong>Travel Style:</strong> ${escapeHtml(state.preferences.style || "balanced")}</p>
        <p><strong>Interests:</strong> ${escapeHtml((state.preferences.interests || []).join(", "))}</p>
      </div>
    `;

    const activities = state.days.map(day => 
      day.activities.map(item => `
        <div style="margin-bottom: 20px; padding: 15px; background: rgba(255, 255, 255, 0.08); border-left: 3px solid #ffd700; border-radius: 4px; color: #fff;">
          <h3 style="margin: 0 0 10px 0; color: #ffd700;">Day ${day.dayIndex}: ${escapeHtml(item.title)}</h3>
          <p style="margin: 0 0 8px 0; color: #b0b8c1; font-size: 13px;"><strong>Type:</strong> ${escapeHtml(item.type)}</p>
          <p style="margin: 0 0 8px 0; color: #b0b8c1; font-size: 13px;"><strong>Time:</strong> ${escapeHtml(item.timing)}</p>
          <p style="margin: 0 0 8px 0; color: #b0b8c1; font-size: 13px;"><strong>Location:</strong> ${escapeHtml(item.location)}</p>
          <p style="margin: 0 0 8px 0; color: #b0b8c1; font-size: 13px;">${escapeHtml(item.description)}</p>
          <p style="margin: 0; color: #7a8292; font-size: 12px;"><strong>Highlights:</strong> ${item.highlights ? item.highlights.map(escapeHtml).join(" • ") : "N/A"}</p>
        </div>
      `).join("")
    ).join("");

    return header + summary + activities;
  }

  // ==================== WIRING / INIT ====================
  function wireControls() {
    if (state.days.length === 0) {
      state.days = [
        { dayIndex: 1, activities: [cloneActivity(LESOTHO_DATA.landmarks[0])] },
        { dayIndex: 2, activities: [cloneActivity(LESOTHO_DATA.landmarks[1])] },
      ];
    }

    const langSel = $("#lang-select");
    if (langSel) {
      langSel.value = lang;
      langSel.addEventListener("change", () => {
        lang = langSel.value || "en";
        applyI18n();
        renderDayFilters();
        renderCards();
      });
    }

    const districtDrop = $("#district-dropdown");
    if (districtDrop && !districtDrop.dataset._kqBound) {
      districtDrop.dataset._kqBound = "1";
      districtDrop.addEventListener("change", () => {
        state.district = districtDrop.value;
        refreshMap();
      });
    }

    const genBtn = $("#generate-itinerary");
    if (genBtn) genBtn.addEventListener("click", runGeneration);

    const addDayBtn = $("#add-day");
    if (addDayBtn) addDayBtn.addEventListener("click", addDay);

    const removeDayBtn = $("#remove-day");
    if (removeDayBtn) removeDayBtn.addEventListener("click", removeDay);

    const toggleRoutes = $("#toggle-routes");
    if (toggleRoutes) toggleRoutes.addEventListener("change", refreshMap);

    const toggleWeather = $("#toggle-weather");
    if (toggleWeather) toggleWeather.addEventListener("change", refreshMap);

    // Download buttons
    const downloadPdfBtn = $("#download-pdf");
    if (downloadPdfBtn) downloadPdfBtn.addEventListener("click", downloadAsPDF);

    const downloadPngBtn = $("#download-png");
    if (downloadPngBtn) downloadPngBtn.addEventListener("click", downloadAsPNG);

    const downloadJsonBtn = $("#download-json");
    if (downloadJsonBtn) downloadJsonBtn.addEventListener("click", downloadJSON);

    const askForm = $("#ask-form");
    if (askForm) {
      askForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = $("#travel-question");
        const out = $("#ask-output");
        const q = input ? input.value : "";
        const ans = answerTravelQuestion(q);
        if (out) {
          out.textContent = ans.text;
          out.removeAttribute("hidden");
        }
      });
    }

    applyI18n();
    renderDayFilters();
    renderCards();
  }

  function boot() {
    wireControls();
    initMap();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();