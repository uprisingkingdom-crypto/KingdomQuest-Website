/**
 * Lesotho Majestic Journey — AI Travel Dashboard
 * Wire GPT / Gemini / Claude API calls where marked TODO_API
 */
(function () {
  "use strict";

  const DISTRICT_CENTERS = {
    maseru: { lat: -29.3151, lng: 27.4869, zoom: 9 },
    leribe: { lat: -28.8848, lng: 28.0424, zoom: 9 },
    berea: { lat: -29.1787, lng: 27.7417, zoom: 9 },
    mafeteng: { lat: -29.8229, lng: 27.2384, zoom: 9 },
    mohaleshoek: { lat: -30.1514, lng: 27.4764, zoom: 9 },
    quthing: { lat: -30.4, lng: 28.0744, zoom: 9 },
    qachasnek: { lat: -29.8714, lng: 28.8894, zoom: 9 },
    mokhotlong: { lat: -29.2894, lng: 29.075, zoom: 9 },
    thabatseka: { lat: -29.5667, lng: 28.6167, zoom: 9 },
    buthabuthe: { lat: -28.8016, lng: 28.5519, zoom: 9 },
  };

  const MARKER_COLORS = {
    adventure: "#e85d4c",
    heritage: "#c9a227",
    nature: "#4ade80",
    culture: "#a78bfa",
    cuisine: "#f472b6",
  };

  const ACTIVITY_POOL = [
    {
      id: "maletsunyane",
      title: "Maletsunyane Falls Adventure",
      type: "adventure",
      lat: -29.8797,
      lng: 28.8864,
      location: "Semonkong, Maseru district",
      timing: "9:00 AM - 2:00 PM",
      weather: "Sunny, 22°C",
      image: "https://images.unsplash.com/photo-1433086966358-548059d931d8?w=900&q=80",
      imageAlt: "Majestic waterfall mist over basalt cliffs",
      description:
        "Where the cliffs embrace the sky and water whispers ancient secrets, your spirit will soar with the spray of Maletsunyane — one of Africa’s highest single-drop falls.",
    },
    {
      id: "thaba-bosiu",
      title: "Thaba Bosiu Historical Site",
      type: "heritage",
      lat: -29.3586,
      lng: 27.6422,
      location: "Near Maseru",
      timing: "8:00 AM - 12:00 PM",
      weather: "Mild, 20°C",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
      imageAlt: "Mountain plateau at golden hour",
      description:
        "The mountain stronghold of Moshoeshoe invites you to walk in the footsteps of kings — basalt memories carried on the wind over the kingdom in the sky.",
    },
    {
      id: "katse",
      title: "Katse Dam & Highlands",
      type: "nature",
      lat: -29.365,
      lng: 28.506,
      location: "Thaba-Tseka / Bokong area",
      timing: "10:00 AM - 4:00 PM",
      weather: "Breezy, 18°C",
      image: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=900&q=80",
      imageAlt: "Highland reservoir and mountains",
      description:
        "Turquoise waters hold the sky’s reflection; engineering and poetry meet where Lesotho gathers the clouds into a silver seam across the highlands.",
    },
    {
      id: "sehlabathebe",
      title: "Sehlabathebe National Park",
      type: "nature",
      lat: -29.8917,
      lng: 29.0783,
      location: "Qacha’s Nek",
      timing: "7:00 AM - 5:00 PM",
      weather: "Cool, 16°C",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80",
      imageAlt: "Wild alpine grassland and rock formations",
      description:
        "The roof of the wilderness: wild horses, wild thyme, and silence so deep you hear your own heart echo against the Drakensberg amphitheatre.",
    },
    {
      id: "morija",
      title: "Morija Museum & Arts",
      type: "culture",
      lat: -29.6264,
      lng: 27.5026,
      location: "Morija, Maseru district",
      timing: "10:00 AM - 3:00 PM",
      weather: "Fair, 21°C",
      image: "https://images.unsplash.com/photo-1513475382583-d06e58bcb0e0?w=900&q=80",
      imageAlt: "Books and heritage interior",
      description:
        "Pages and pottery tell of a nation’s first prints and songs — a gentle afternoon among stories that stitched the Basotho tapestry.",
    },
    {
      id: "afriski",
      title: "AfriSki Mountain Resort",
      type: "adventure",
      lat: -28.9975,
      lng: 28.8394,
      location: "Butha-Buthe",
      timing: "9:00 AM - 4:00 PM",
      weather: "Cold snap possible, 8°C",
      image: "https://images.unsplash.com/photo-1551524160-4a36e4d077ef?w=900&q=80",
      imageAlt: "Snowy slopes at high altitude",
      description:
        "Even in Africa, winter wears a crown of frost — carve laughter into the slope or sip cocoa as peaks blush at dusk.",
    },
    {
      id: "cuisine-maseru",
      title: "Sefapano — Market Flavours & Home Kitchens",
      type: "cuisine",
      lat: -29.299,
      lng: 27.486,
      location: "Maseru craft & food stalls",
      timing: "4:00 PM - 8:00 PM",
      weather: "Pleasant, 19°C",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=80",
      imageAlt: "Warm market food and ceramics",
      description:
        "Twilight hums with grills and laughter: sample hearty stews, flaky maize breads, and honey pearled with mountain thyme — a poem written in smoke and spice.",
    },
  ];

  const I18N = {
    en: {
      eyebrow: "Kingdom in the Sky",
      title: "KingdomQuest | Discover Lesotho",
      tagline: "Where clouds meet peaks, and every path tells a story.",
      langLabel: "Language",
      togglePanel: "Planner / map",
      aiAssist: "AI travel circle",
      aiHint: "GPT weaves the verse; Gemini paints the map; Claude guards your way.",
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
      generateBtn: "Generate poetic itinerary",
      askTitle: "Ask the caravanserai",
      askPlaceholder: "Transport, lodging, cuisine, events, culture, safety…",
      askBtn: "Ask",
      itineraryTitle: "Your days",
      addDay: "Add day",
      removeDay: "Remove day",
      reorderHint:
        "Reorder journey: move days earlier or later; filter to focus one sunrise at a time.",
      weatherLayer: "Weather overlay (Gemini)",
      routesLayer: "Show routes",
      downloadPdf: "Download PDF",
      downloadWord: "Download Word",
      downloadIcs: "Add to Calendar",
      shareTrip: "Share trip",
      importTrip: "Import",
      exportTrip: "Export",
      startDate: "Start date",
      travelers: "Travelers",
      budget: "Budget",
      budgetLow: "Budget",
      budgetMid: "Mid-range",
      budgetHigh: "Luxury",
      pace: "Pace",
      paceGentle: "Gentle",
      paceBalanced: "Balanced",
      pacePacked: "Packed",
      chatTitle: "Trip planner AI",
      chatPlaceholder: "Tell me your vibe, constraints, and must-sees…",
      send: "Send",
      voice: "Voice",
      resetChat: "Reset",
      chipPlan: "Plan my trip",
      chipOptimize: "Optimize itinerary",
      chipFood: "Cuisine picks",
      chipEvents: "Events",
      chipSafety: "Safety check",
      chipPacking: "Packing list",
      day: (n) => `Day ${n}`,
      allDays: "All days",
      moveUp: "Earlier",
      moveDown: "Later",
      removeActivity: "Remove",
      moveActUp: "Up",
      moveActDown: "Down",
      notesPh: "Add your notes here...",
      loading: "Creating your itinerary…",
    },
    st: {
      eyebrow: "Bosiu ba Lehodimo",
      title: "Lesotho — Leeto la Botlhoko",
      tagline: "Mokhubu o kopana le maralla, 'me tsela e 'ngoe le e 'ngoe e bolela pale.",
      langLabel: "Puo",
      togglePanel: "Leano / lebota",
      aiAssist: "Sehlopha sa AI",
      aiHint: "GPT o ngola maikutlo; Gemini o pentša lebota; Claude o sireletsa tsela.",
      districtLabel: "Distrika",
      daysLabel: "Likhetho",
      styleLabel: "Mokgwa wa ho tsamaya",
      styleSlow: "Butle le maikutlo",
      styleBalanced: "Mofiatsamisi ya tekano",
      styleBold: "Mohlanka ya sebete",
      interestsLegend: "Ntho tseo o di ratang",
      intHeritage: "Setso",
      intNature: "Natura",
      intAdventure: "Boqapi",
      intCuisine: "Dijo",
      generateBtn: "Hlahisa maano a leeto",
      askTitle: "Botsa",
      askPlaceholder: "Lipalangoang, bolulo, dijo, liketsahalo, setso, paballo…",
      askBtn: "Botsa",
      itineraryTitle: "Likhetho tsa hau",
      addDay: "Kenya letsatsi",
      removeDay: "Tlosa letsatsi",
      reorderHint: "Hlelela leeto; kgetha letsatsi ho bona ho nkuwa.",
      weatherLayer: "Boemo ba lehodimo (Gemini)",
      routesLayer: "Bontša ditsela",
      downloadPdf: "Jarolla PDF",
      downloadWord: "Jarolla Word",
      downloadIcs: "Kenya khalendareng",
      shareTrip: "Arolelana",
      importTrip: "Kenya",
      exportTrip: "Ntsha",
      startDate: "Letsatsi la qalo",
      travelers: "Baeti",
      budget: "Tekanyetso",
      budgetLow: "Tekanyetso",
      budgetMid: "Bohareng",
      budgetHigh: "Mabothobotho",
      pace: "Lebelo",
      paceGentle: "Bonolo",
      paceBalanced: "Tekano",
      pacePacked: "E tletse",
      chatTitle: "AI ya leeto",
      chatPlaceholder: "Bolella vibe, meedi, le tseo o lokelang ho di bona…",
      send: "Romela",
      voice: "Lentswe",
      resetChat: "Hlakola",
      chipPlan: "Rala leeto",
      chipOptimize: "Hlophisa",
      chipFood: "Dijo",
      chipEvents: "Liketsahalo",
      chipSafety: "Tshireletso",
      chipPacking: "Lintho tsa ho paka",
      day: (n) => `Letsatsi ${n}`,
      allDays: "Likhetho tsohle",
      moveUp: "E pele",
      moveDown: "E morao",
      removeActivity: "Tlosa",
      moveActUp: "Holimo",
      moveActDown: "Tlase",
      notesPh: "Kenya ditlaleho tsa hau mona...",
      loading: "Ho etsa maano a hau…",
    },
    af: {
      eyebrow: "Koninkryk in die lug",
      title: "Lesotho — Majestueuse Reis",
      tagline: "Waar wolke pieke raak, vertel elke pad 'n storie.",
      langLabel: "Taal",
      togglePanel: "Beplanner / kaart",
      aiAssist: "KI-reisspan",
      aiHint: "GPT weef die poësie; Gemini skilder die kaart; Claude beveilig die roete.",
      districtLabel: "Distrik",
      daysLabel: "Dae",
      styleLabel: "Reisstyl",
      styleSlow: "Stadig en bedagsaam",
      styleBalanced: "Gebalanseerde ontdekker",
      styleBold: "Bulleventurier",
      interestsLegend: "Belangstellings",
      intHeritage: "Erfenis",
      intNature: "Natuur",
      intAdventure: "Avontuur",
      intCuisine: "Kosyn",
      generateBtn: "Skep poëtiese reisplan",
      askTitle: "Vra die karavaan",
      askPlaceholder: "Vervoer, blyplek, kos, gebeure, kultuur, veiligheid…",
      askBtn: "Vra",
      itineraryTitle: "Jou dae",
      addDay: "Voeg dag by",
      removeDay: "Verwyder dag",
      reorderHint: "Herorder jou reis; filter dae om te fokus.",
      weatherLayer: "Weerlaag (Gemini)",
      routesLayer: "Wys roetes",
      downloadPdf: "Laai PDF af",
      downloadWord: "Laai Word af",
      downloadIcs: "Voeg by Kalender",
      shareTrip: "Deel reis",
      importTrip: "Voer in",
      exportTrip: "Voer uit",
      startDate: "Begindatum",
      travelers: "Reisigers",
      budget: "Begroting",
      budgetLow: "Begroting",
      budgetMid: "Middelklas",
      budgetHigh: "Luuks",
      pace: "Tempo",
      paceGentle: "Rustig",
      paceBalanced: "Gebalanseer",
      pacePacked: "Propvol",
      chatTitle: "Reisbeplanner KI",
      chatPlaceholder: "Vertel my jou vibe, beperkings en móét-sien…",
      send: "Stuur",
      voice: "Stem",
      resetChat: "Herstel",
      chipPlan: "Beplan my reis",
      chipOptimize: "Optimaliseer",
      chipFood: "Kos",
      chipEvents: "Gebeure",
      chipSafety: "Veiligheid",
      chipPacking: "Paklys",
      day: (n) => `Dag ${n}`,
      allDays: "Alle dae",
      moveUp: "Vroeër",
      moveDown: "Later",
      removeActivity: "Verwyder",
      moveActUp: "Op",
      moveActDown: "Af",
      notesPh: "Voeg jou notas hier by...",
      loading: "Jou reisplan word geskep…",
    },
  };

  let lang = "en";
  let map;
  let markersLayer;
  let routeLayer;
  let districtPinsLayer;
  let weatherLayerGroup;
  let weatherControlAdded = false;
  let highlightedId = null;
  let districtHighlightedKey = null;
  let districtPinsWeather = {};
  let envLayerGroups;
  let dossierState = {
    activeCategory: "destinations",
    testimonialIndex: 0,
    badges: new Set(),
    parallaxRaf: null,
  };
  let state = {
    days: [],
    filterDay: "all",
    district: "thabatseka",
  };

  function t(key) {
    const bundle = I18N[lang] || I18N.en;
    const v = bundle[key];
    if (typeof v === "function") return v;
    return v ?? I18N.en[key] ?? key;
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

  function cloneActivity(act) {
    return {
      ...act,
      uid: uid(),
      notes: "",
    };
  }

  function initialItinerary() {
    const picks = [
      ACTIVITY_POOL.find((a) => a.id === "maletsunyane"),
      ACTIVITY_POOL.find((a) => a.id === "thaba-bosiu"),
      ACTIVITY_POOL.find((a) => a.id === "katse"),
      ACTIVITY_POOL.find((a) => a.id === "sehlabathebe"),
    ].filter(Boolean);
    return picks.map((a, i) => ({
      dayIndex: i + 1,
      activities: [cloneActivity(a)],
    }));
  }

  /** --- Mock AI orchestration (replace with fetch() to your backends) --- */
  async function aiGPT_generateItinerary({ district, days, style, interests }) {
    await delay(650 + Math.random() * 400);
    let pool = ACTIVITY_POOL.filter((a) => {
      if (interests.length === 0) return true;
      return interests.includes(a.type);
    });
    if (pool.length === 0) pool = [...ACTIVITY_POOL];
    const shuffled = shuffle([...pool]);
    const resultDays = [];
    for (let d = 0; d < days; d++) {
      const base = shuffled[d % shuffled.length];
      const poetic = poeticize(base, style, district);
      resultDays.push({
        dayIndex: d + 1,
        activities: [cloneActivity(poetic)],
      });
    }
    return { role: "GPT", days: resultDays };
  }

  async function aiGemini_mapContext({ district, daysPayload }) {
    await delay(400);
    return {
      role: "Gemini",
      weatherSummary: `Composite overlay for ${district}: highland gusts possible pm; layer tuned for ${daysPayload.length} stops.`,
      routeHints: "Great circle polylines approximated for demo; use Mapbox Directions for driving ETAs.",
    };
  }

  async function aiClaude_review({ district, daysPayload }) {
    await delay(450);
    const tips = [];
    if (district === "thabatseka" || district === "mokhotlong") {
      tips.push({
        type: "safety",
        text: "Claude: Mountain passes may ice after rain — carry chains or postpone night crossings.",
      });
    }
    tips.push({
      type: "tip",
      text: "Claude: Stock water and layers; clinics cluster in Maseru — note nearest facility to each day.",
    });
    tips.push({
      type: "tip",
      text: "Claude: For town-to-town rides, aim to depart before 9:00 for the best seat selection and fewer delays.",
    });
    tips.push({
      type: "tip",
      text: "Claude: If you’re traveling during festival season, confirm opening windows with local hubs (Morija & craft markets are frequent anchors).",
    });
    tips.push({
      type: "weather",
      text: "Claude: Afternoon thunderstorms common in summer — plan indoor cultural stops after 2 PM when possible.",
    });
    return { role: "Claude", alerts: tips };
  }

  function poeticize(activity, style, district) {
    const soft =
      style === "slow"
        ? "Linger where shadows lengthen; let humility measure your pace."
        : style === "bold"
          ? "Chase horizons while the sun still dares — peaks reward the brave."
          : "Balance stone and sky — neither hurry nor hesitate in the highlands.";
    return {
      ...activity,
      description: `${activity.description} ${soft} (${prettyDistrict(district)})`,
    };
  }

  function prettyDistrict(key) {
    const el = document.querySelector(`#district-dropdown option[value="${key}"]`);
    return el ? el.textContent : key;
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  function pushSmartAlerts(items) {
    const host = document.getElementById("smart-alerts");
    host.innerHTML = "";
    items.forEach((item) => {
      const div = document.createElement("div");
      div.className = `alert-item ${item.type}`;
      div.textContent = item.text;
      host.appendChild(div);
    });
  }

  /** --- Map --- */
  function initMap() {
    const center = DISTRICT_CENTERS[state.district] || DISTRICT_CENTERS.maseru;
    if (map) {
      map.remove();
      map = null;
      weatherControlAdded = false;
      envLayerGroups = undefined;
      districtPinsLayer = undefined;
      districtPinsWeather = {};
    }
    map = L.map("map", { zoomControl: true }).setView([center.lat, center.lng], center.zoom);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 18,
    }).addTo(map);

    markersLayer = L.layerGroup().addTo(map);
    routeLayer = L.layerGroup().addTo(map);
    weatherLayerGroup = L.layerGroup().addTo(map);
    districtPinsLayer = L.layerGroup().addTo(map);
    if (!weatherControlAdded) {
      weatherControlAdded = true;
      const WeatherCtrl = L.Control.extend({
        onAdd: function () {
          const div = L.DomUtil.create("div", "weather-ctrl");
          div.innerHTML = "☁ Mock weather tint · Gemini layer";
          return div;
        },
      });
      map.addControl(new WeatherCtrl({ position: "topright" }));
    }
    buildLegend();
    initDistrictPins();
    refreshMap();
  }

  function buildLegend() {
    const leg = document.getElementById("map-legend");
    leg.innerHTML = "<strong>Markers</strong>";
    Object.keys(MARKER_COLORS).forEach((type) => {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML = `<span class="legend-dot" style="background:${MARKER_COLORS[type]}"></span> ${type}`;
      leg.appendChild(row);
    });
  }

  const DISTRICT_PIN_BASE = {
    radius: 7,
    color: "rgba(196,181,253,0.85)",
    weight: 2,
    fillColor: "rgba(232,121,249,0.22)",
    fillOpacity: 0.7,
  };
  const DISTRICT_PIN_HOVER = {
    radius: 11,
    color: "rgba(244,114,182,0.95)",
    weight: 3,
    fillColor: "rgba(232,121,249,0.42)",
    fillOpacity: 0.88,
  };

  function normalizeDistrictKeys(input) {
    if (Array.isArray(input)) return input.map((k) => String(k).trim()).filter(Boolean);
    return String(input || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  /**
   * Highlights dossier / explorer cards and district circle markers when hovering
   * the map or a card with matching data-district(s).
   */
  function highlightDistrictHover(districtKeys, on) {
    const keys = normalizeDistrictKeys(districtKeys);
    if (!keys.length) return;

    document.querySelectorAll(".district-related").forEach((el) => {
      const ds = (el.dataset.districts || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const match = keys.some((k) => ds.includes(k));
      el.classList.toggle("is-related", match && Boolean(on));
    });
    document.querySelectorAll(".district-thing").forEach((el) => {
      const d = el.dataset.district;
      el.classList.toggle("is-related", keys.includes(d) && Boolean(on));
    });

    if (!districtPinsLayer) return;
    districtPinsLayer.eachLayer((layer) => {
      const k = layer.districtKey;
      if (!k) return;
      const active = Boolean(on) && keys.includes(k);
      layer.setStyle(active ? DISTRICT_PIN_HOVER : DISTRICT_PIN_BASE);
    });
  }

  function focusMapOnDistricts(districtKeys) {
    if (!map) return;
    const keys = normalizeDistrictKeys(districtKeys);
    const pts = keys.map((k) => DISTRICT_CENTERS[k]).filter(Boolean);
    if (!pts.length) return;
    if (pts.length === 1) {
      const p = pts[0];
      map.setView([p.lat, p.lng], Math.max(p.zoom || 9, 9), { animate: true });
      return;
    }
    const bounds = L.latLngBounds(pts.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds.pad(0.15), { animate: true, maxZoom: 10 });
  }

  function initDistrictPins() {
    if (!map) return;
    if (districtPinsLayer) {
      // Avoid duplicates after re-init.
      districtPinsLayer.clearLayers();
    } else {
      districtPinsLayer = L.layerGroup().addTo(map);
    }

    Object.keys(DISTRICT_CENTERS).forEach((key) => {
      const c = DISTRICT_CENTERS[key];
      const marker = L.circleMarker([c.lat, c.lng], DISTRICT_PIN_BASE);
      marker.districtKey = key;
      marker.on("mouseover", () => {
        districtHighlightedKey = key;
        highlightDistrictHover([key], true);
        if (document.getElementById("toggle-weather")?.checked !== false) {
          const weather = getOrCreateDistrictWeather(key);
          marker.bindTooltip(`${escapeHtml(prettyDistrict(key))}<br>${escapeHtml(weather)}`, {
            direction: "top",
          }).openTooltip();
        }
      });
      marker.on("mouseout", () => {
        highlightDistrictHover([key], false);
      });
      marker.on("click", () => {
        state.district = key;
        const dd = document.getElementById("district-dropdown");
        if (dd) dd.value = key;
        refreshMap();
      });
      districtPinsLayer.addLayer(marker);
    });
  }

  function getOrCreateDistrictWeather(key) {
    if (districtPinsWeather[key]) return districtPinsWeather[key];
    const temps = [12, 14, 16, 18, 20, 22];
    const moods = ["clear skies", "high clouds", "light mist", "breezy afternoon", "cool winds", "soft drizzle"];
    const t = temps[Math.floor(Math.random() * temps.length)];
    const mood = moods[Math.floor(Math.random() * moods.length)];
    const out = `☁ ${mood} · ~${t}°C`;
    districtPinsWeather[key] = out;
    return out;
  }

  function clearMapLayers() {
    markersLayer.clearLayers();
    routeLayer.clearLayers();
    weatherLayerGroup.clearLayers();
    if (envLayerGroups) {
      envLayerGroups.trails?.clearLayers();
      envLayerGroups.rivers?.clearLayers();
      envLayerGroups.mountains?.clearLayers();
    }
  }

  function refreshMap() {
    if (!map) return;
    clearMapLayers();
    const showRoutes = document.getElementById("toggle-routes")?.checked !== false;
    const showWeather = document.getElementById("toggle-weather")?.checked !== false;
    const showTrails = document.getElementById("toggle-trails")?.checked !== false;
    const showRivers = document.getElementById("toggle-rivers")?.checked !== false;
    const showMountains = document.getElementById("toggle-mountains")?.checked !== false;

    const pts = [];
    const days = state.days;

    days.forEach((day) => {
      const take =
        state.filterDay === "all" ? day.activities : day.dayIndex === state.filterDay ? day.activities : [];
      take.forEach((act) => {
        const color = MARKER_COLORS[act.type] || "#fff";
        const icon = L.divIcon({
          className: "custom-marker",
          html: `<div style="width:14px;height:14px;border-radius:50%;background:${color};border:2px solid #0c1628;box-shadow:0 0 0 2px ${color}88"></div>`,
          iconSize: [14, 14],
          iconAnchor: [7, 7],
        });
        const m = L.marker([act.lat, act.lng], { icon })
          .bindPopup(`<strong>${act.title}</strong><br>${act.location}`)
          .on("mouseover", () => highlightCard(act.uid, true))
          .on("mouseout", () => highlightCard(act.uid, false));
        m.actUid = act.uid;
        markersLayer.addLayer(m);
        pts.push([act.lat, act.lng]);
      });
    });

    if (showRoutes && pts.length > 1) {
      L.polyline(pts, { color: "#c9a227", weight: 3, opacity: 0.85, dashArray: "6 8" }).addTo(
        routeLayer
      );
    }

    if (showWeather) drawWeatherOverlayTint();

    drawMockEnvironmentalLayers({ showTrails, showRivers, showMountains });

    const dc = DISTRICT_CENTERS[state.district];
    if (dc) map.setView([dc.lat, dc.lng], dc.zoom, { animate: true });

    fitBoundsIfNeeded(pts, dc);
  }

  function fitBoundsIfNeeded(pts, dc) {
    if (pts.length >= 2) {
      const b = L.latLngBounds(pts);
      map.fitBounds(b.pad(0.15), { animate: true, maxZoom: 11 });
    } else if (pts.length === 1) {
      map.setView(pts[0], Math.max(map.getZoom(), 10), { animate: true });
    } else if (dc) {
      map.setView([dc.lat, dc.lng], dc.zoom, { animate: true });
    }
  }

  /** Simple raster-style weather overlay (mock Gemini layer) */
  function drawWeatherOverlayTint() {
    const bounds = map.getBounds();
    const nw = bounds.getNorthWest();
    const se = bounds.getSouthEast();
    const canvas = L.canvas({ padding: 0.5 });
    const layer = L.rectangle(
      [
        [nw.lat, nw.lng],
        [se.lat, se.lng],
      ],
      {
        stroke: false,
        fillColor: "#38bdf8",
        fillOpacity: 0.06,
        interactive: false,
        renderer: canvas,
      }
    );
    weatherLayerGroup.addLayer(layer);
  }

  function drawMockEnvironmentalLayers({ showTrails, showRivers, showMountains }) {
    if (!envLayerGroups) {
      envLayerGroups = {
        trails: L.layerGroup().addTo(map),
        rivers: L.layerGroup().addTo(map),
        mountains: L.layerGroup().addTo(map),
      };
    }
    envLayerGroups.trails.clearLayers();
    envLayerGroups.rivers.clearLayers();
    envLayerGroups.mountains.clearLayers();

    if (showTrails) {
      // Demo trails (approximate).
      const trail = [
        [-29.60, 27.50],
        [-29.30, 27.80],
        [-29.10, 28.10],
        [-29.00, 28.50],
        [-29.20, 28.90],
      ];
      L.polyline(trail, { color: "#86efac", weight: 3, opacity: 0.6, dashArray: "4 7" }).addTo(envLayerGroups.trails);
    }
    if (showRivers) {
      const river = [
        [-29.70, 28.10],
        [-29.50, 27.90],
        [-29.40, 27.70],
        [-29.35, 27.55],
      ];
      L.polyline(river, { color: "#38bdf8", weight: 3, opacity: 0.35 }).addTo(envLayerGroups.rivers);
    }
    if (showMountains) {
      const ridge = [
        [-29.90, 29.10],
        [-29.75, 28.70],
        [-29.55, 28.35],
        [-29.35, 27.95],
      ];
      L.polyline(ridge, { color: "#fbbf24", weight: 2, opacity: 0.25, dashArray: "2 6" }).addTo(envLayerGroups.mountains);
    }
  }

  function highlightCard(uid, on) {
    document.querySelectorAll(".day-card").forEach((c) => {
      if (c.dataset.activityUid === uid) {
        c.classList.toggle("map-highlight", on);
      }
    });
  }

  /** --- Render itinerary --- */
  function renderDayFilters() {
    const host = document.getElementById("day-filters");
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
      wrap.className = "day-pill" + (state.filterDay === day.dayIndex ? " active" : "");

      const label = document.createElement("button");
      label.type = "button";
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
      up.textContent = "◀";
      up.addEventListener("click", (e) => {
        e.stopPropagation();
        if (idx === 0) return;
        swapDays(idx, idx - 1);
      });
      const down = document.createElement("button");
      down.type = "button";
      down.className = "micro";
      down.title = t("moveDown");
      down.textContent = "▶";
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
    const host = document.getElementById("itinerary-cards");
    host.innerHTML = "";
    try {
      window.__KQ_TRIP_DAYS = state.days;
    } catch {
      /* ignore */
    }
    state.days.forEach((day) => {
      if (state.filterDay !== "all" && state.filterDay !== day.dayIndex) return;
      day.activities.forEach((act, ai) => {
        host.appendChild(buildCard(day, act, ai));
      });
    });
  }

  function buildCard(day, act, actIndex) {
    const div = document.createElement("div");
    div.className = "day-card filtered-visible";
    div.dataset.day = String(day.dayIndex);
    div.dataset.activityUid = act.uid;

    div.innerHTML = `
      <div class="day-badge">${escapeHtml(t("day")(day.dayIndex))}</div>
      <span class="type-badge ${act.type}">${act.type}</span>
      <h3 class="activity-title">${escapeHtml(act.title)}</h3>
      <img src="${act.image}" alt="${escapeHtml(act.imageAlt)}" loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=80'">
      <p class="activity-description" contenteditable="true" spellcheck="true">${escapeHtml(act.description)}</p>
      <div class="activity-meta">
        <p class="activity-timing"><strong>Time</strong> · ${escapeHtml(act.timing)}</p>
        <p class="activity-location"><strong>Place</strong> · ${escapeHtml(act.location)}</p>
        <p class="activity-weather"><strong>Sky</strong> · ${escapeHtml(act.weather)}</p>
      </div>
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

    div.addEventListener("mouseenter", () => highlightMarker(act.uid, true));
    div.addEventListener("mouseleave", () => highlightMarker(act.uid, false));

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

  function highlightMarker(uid, on) {
    markersLayer.eachLayer((layer) => {
      if (layer.actUid === uid) {
        const el = layer.getElement();
        if (el) el.style.transform = on ? "scale(1.35)" : "scale(1)";
      }
    });
  }

  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function addDay() {
    const next = state.days.length + 1;
    const template = cloneActivity(ACTIVITY_POOL[next % ACTIVITY_POOL.length]);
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

  /** --- Export --- */
  async function downloadPdf() {
    const JsPDF = window.jspdf?.jsPDF;
    if (typeof JsPDF !== "function") {
      alert("PDF library not loaded.");
      return;
    }
    const doc = new JsPDF({ unit: "pt", format: "a4" });
    let y = 48;
    const line = 16;
    const margin = 48;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text(t("title"), margin, y);
    y += line * 2;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`District: ${prettyDistrict(state.district)}`, margin, y);
    y += line * 1.5;

    state.days.forEach((day) => {
      if (state.filterDay !== "all" && state.filterDay !== day.dayIndex) return;
      doc.setFont(undefined, "bold");
      doc.text(t("day")(day.dayIndex), margin, y);
      y += line;
      doc.setFont(undefined, "normal");
      day.activities.forEach((act) => {
        const block = [
          act.title,
          act.description.replace(/\s+/g, " "),
          `When: ${act.timing}`,
          `Where: ${act.location}`,
          `Sky: ${act.weather}`,
          act.notes ? `Notes: ${act.notes}` : "",
        ]
          .filter(Boolean)
          .join("\n");
        const lines = doc.splitTextToSize(block, 500);
        lines.forEach((ln) => {
          if (y > 760) {
            doc.addPage();
            y = 48;
          }
          doc.text(ln, margin, y);
          y += line;
        });
        y += line * 0.5;
      });
    });

    try {
      const mapEl = document.getElementById("map");
      const canvas = await html2canvas(mapEl, { useCORS: true, scale: 0.65 });
      const img = canvas.toDataURL("image/png");
      doc.addPage();
      doc.text("Map snapshot", margin, 48);
      doc.addImage(img, "PNG", margin, 64, 500, 280);
    } catch (e) {
      console.warn("Map snapshot skipped", e);
    }

    doc.save("lesotho-itinerary.pdf");
  }

  function downloadIcs() {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//KingdomQuest//Lesotho//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
    ];
    const start = document.getElementById("start-date")?.value;
    const base = start ? new Date(start + "T09:00:00") : new Date();
    let dayOffset = 0;
    state.days.forEach((day) => {
      if (state.filterDay !== "all" && state.filterDay !== day.dayIndex) return;
      const d = new Date(base);
      d.setDate(d.getDate() + dayOffset);
      const stamp = d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const titles = day.activities.map((a) => a.title).join("; ");
      const desc = day.activities.map((a) => a.description).join(" — ").replace(/\s+/g, " ").slice(0, 1800);
      const uid = `day-${day.dayIndex}-${dayOffset}@kingdomquest`;
      lines.push(
        "BEGIN:VEVENT",
        `UID:${uid}`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${stamp}`,
        `SUMMARY:${escapeIcsText(titles)}`,
        `DESCRIPTION:${escapeIcsText(desc)}`,
        "END:VEVENT"
      );
      dayOffset += 1;
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "lesotho-trip.ics";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function escapeIcsText(s) {
    return String(s || "")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\n/g, "\\n");
  }

  function downloadWord() {
    const rows = [];
    state.days.forEach((day) => {
      if (state.filterDay !== "all" && state.filterDay !== day.dayIndex) return;
      day.activities.forEach((act) => {
        rows.push(`
          <tr>
            <td>${escapeHtml(t("day")(day.dayIndex))}</td>
            <td>${escapeHtml(act.title)}</td>
            <td>${escapeHtml(act.description)}</td>
            <td>${escapeHtml(act.timing)}</td>
            <td>${escapeHtml(act.location)}</td>
            <td>${escapeHtml(act.weather)}</td>
            <td>${escapeHtml(act.notes || "")}</td>
          </tr>`);
      });
    });
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>
      <h1>${escapeHtml(t("title"))}</h1>
      <p>District: ${escapeHtml(prettyDistrict(state.district))}</p>
      <table border="1" cellpadding="6" cellspacing="0">
        <tr><th>Day</th><th>Activity</th><th>Description</th><th>Time</th><th>Place</th><th>Weather</th><th>Notes</th></tr>
        ${rows.join("")}
      </table>
    </body></html>`;
    const blob = new Blob(["\ufeff", html], { type: "application/msword" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "lesotho-itinerary.doc";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  /** --- Q&A mock (GPT + Claude blend) --- */
  function answerTravelQuestion(q) {
    const district = state.district;
    const low = q.toLowerCase();
    let text = "";
    let source = "GPT · Claude orchestration (demo)";
    if (/transport|taxi|car|bus/i.test(low)) {
      text =
        "Shared taxis connect major towns; 4x4 is wise for mountain districts. Negotiate day rates in Maseru for rural legs. Always confirm road status after storms — Gemini overlays help, but local advice is sovereign.";
    } else if (/lodg|hotel|stay|guest/i.test(low)) {
      text =
        "Semonkong Lodge anchors Maletsunyane treks; Maseru offers the widest range. Book highland huts early in festival season. Claude notes: verify backup power and water in remote stays.";
    } else if (/food|cuisine|eat|restaurant|pap/i.test(low)) {
      text =
        "Seek pap-ya maize with moroho greens; try roasted maize by the roadside. Motoho and lebese are comfort in the cold. GPT adds: ask for seasonal peach preserves in the highlands.";
    } else if (/event|festival|music/i.test(low)) {
      text =
        "Morija Arts & Cultural Festival is a luminous anchor; district harvest fairs bloom across late summer. Layer your itinerary with a spare weather day — Claude suggests buffers before long drives.";
    } else if (/culture|heritage|basotho/i.test(low)) {
      text =
        "Blankets speak in colour; greetings lean gentle. Thaba Bosiu and royal sites deserve unhurried hours. Carry small notes for guides — dignity in the exchange.";
    } else if (/safe|security|health|altitude/i.test(low)) {
      text =
        "Lesotho is comparatively safe; mind altitude fatigue and sundown on passes. Claude: keep SOS contacts, hydrate, and avoid isolated camps solo after dark.";
    } else {
      text =
        "The highlands reward flexible hearts. Pair one heritage morning with one nature afternoon, and let weather reshape you kindly — that is Basotho time.";
    }
    return { text, source };
  }

  /** --- Generate flow --- */
  async function runGeneration() {
    const district = document.getElementById("district-dropdown").value;
    const days = Math.min(14, Math.max(1, parseInt(document.getElementById("trip-days").value, 10) || 4));
    const style = document.getElementById("travel-style").value;
    const interests = [...document.querySelectorAll('input[name="interest"]:checked')].map((c) => c.value);

    state.district = district;
    document.getElementById("orchestrator-status")?.classList.add("busy");

    try {
      const [gpt, gem, claude] = await Promise.all([
        aiGPT_generateItinerary({ district, days, style, interests }),
        aiGemini_mapContext({ district, daysPayload: Array.from({ length: days }) }),
        aiClaude_review({ district, daysPayload: Array.from({ length: days }) }),
      ]);

      state.days = gpt.days;
      state.filterDay = "all";
      pushSmartAlerts([
        { type: "weather", text: `${gem.role}: ${gem.weatherSummary}` },
        ...claude.alerts,
      ]);

      applyI18n();
      renderDayFilters();
      renderCards();
      initMap();
    } finally {
      document.getElementById("orchestrator-status")?.classList.remove("busy");
    }
  }

  /** --- Wire UI --- */
  function bind() {
    document.getElementById("btn-generate").addEventListener("click", runGeneration);
    document.getElementById("district-dropdown").addEventListener("change", (e) => {
      state.district = e.target.value;
      refreshMap();
    });
    document.getElementById("btn-add-day").addEventListener("click", addDay);
    document.getElementById("btn-remove-day").addEventListener("click", removeDay);
    document.getElementById("toggle-routes").addEventListener("change", refreshMap);
    document.getElementById("toggle-weather").addEventListener("change", refreshMap);

    document.getElementById("btn-download-pdf").addEventListener("click", downloadPdf);
    document.getElementById("btn-download-word").addEventListener("click", downloadWord);
    const icsBtn = document.getElementById("btn-download-ics");
    if (icsBtn) {
      icsBtn.addEventListener("click", downloadIcs);
    }

    ["toggle-trails", "toggle-rivers", "toggle-mountains"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", refreshMap);
    });

    document.getElementById("lang-select").addEventListener("change", (e) => {
      lang = e.target.value;
      applyI18n();
      renderDayFilters();
      renderCards();
    });

    document.getElementById("btn-ask").addEventListener("click", () => {
      const q = document.getElementById("travel-question").value.trim();
      const box = document.getElementById("qa-answer");
      if (!q) {
        box.hidden = true;
        return;
      }
      const { text, source } = answerTravelQuestion(q);
      box.hidden = false;
      box.innerHTML = `<p>${escapeHtml(text)}</p><span class="source">${escapeHtml(source)}</span>`;
    });

    const left = document.getElementById("left-panel");
    const toggle = document.getElementById("toggle-left-panel");

    function applyMobileLayout() {
      const mq = window.matchMedia("(max-width: 960px)");
      if (mq.matches) {
        left.classList.add("planner-drawer");
        toggle.setAttribute("aria-expanded", String(left.classList.contains("is-open")));
      } else {
        left.classList.remove("planner-drawer", "is-open");
      }
      if (map) map.invalidateSize();
    }

    toggle.addEventListener("click", () => {
      if (!left.classList.contains("planner-drawer")) return;
      left.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(left.classList.contains("is-open")));
      requestAnimationFrame(() => {
        if (map) map.invalidateSize();
      });
    });

    window.matchMedia("(max-width: 960px)").addEventListener("change", applyMobileLayout);
    window.addEventListener("resize", () => {
      applyMobileLayout();
    });
    applyMobileLayout();
  }

  function boot() {
    lang = document.getElementById("lang-select").value || "en";
    state.district = document.getElementById("district-dropdown").value;
    state.days = initialItinerary();
    state.filterDay = "all";
    applyI18n();
    bind();
    renderDayFilters();
    renderCards();
    initMap();
    window.__KQ_MAP_BRIDGE = {
      highlightDistrictHover,
      focusMapOnDistricts,
    };
    pushSmartAlerts([
      {
        type: "tip",
        text: "Welcome — select your district, tune your days, then generate. APIs: replace mock functions in app.js with GPT, Gemini Maps, and Claude endpoints.",
      },
    ]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
