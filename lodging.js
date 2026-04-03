/**
 * KingdomQuest Lodging — interactive map, filters, cinematic lodge detail,
 * smart booking estimate, ambient audio stub, AI-style companion, i18n, deep links.
 * Sample data: 3 lodges × 10 Lesotho districts = 30 properties.
 */

(function () {
  "use strict";

  /************ Constants & storage keys ************/
  const LS = {
    sessionKey: "kq_lodge_session_v2",
    usersKey: "kq_lodge_users_v2",
    memoryKey: "kq_lodge_memory_v2",
    themeKey: "kq_lodge_theme_v2",
    personaKey: "kq_lodge_persona_v2",
  };

  const CURRENCY = "LSL";

  /** All 10 districts — order matches UX copy + map listing */
  const DISTRICTS = [
    "Maseru",
    "Leribe",
    "Berea",
    "Mafeteng",
    "Mohale's Hoek",
    "Quthing",
    "Qacha's Nek",
    "Thaba-Tseka",
    "Mokhotlong",
    "Butha-Buthe",
  ];

  const AMENITIES = [
    "WiFi",
    "Breakfast",
    "Parking",
    "Pool",
    "Spa",
    "Mountain View",
    "Restaurant",
    "Airport Shuttle",
  ];

  /** Canonical room types for filters + booking */
  const ROOM_TYPES = ["single", "double", "suite"];

  const ROOM_LABEL = { single: "Single", double: "Double", suite: "Suite" };

  /** Grid placeholder images — section slug + index */
  const GRID_PATH = (section, n) => `images/grids/${section}-${n}.jpg`;
// Add this at the very top of the file
const API_BASE = 'http://localhost/KingdomQuest-Website/backend/api';
  /************ i18n (multilingual sample) ************/
  const I18N = {
    en: {
      hero_line: "Wake where the mountains breathe, your adventure begins here…",
      companion_title: "Travel Companion",
      label_language: "Language",
      label_tone: "Tone",
      tone_poetic: "Poetic",
      tone_casual: "Casual",
      tone_formal: "Formal",
      label_mood: "Mood today",
      label_budget_night: "Budget per night (LSL)",
      btn_get_suggestions: "Get suggestions",
      companion_hint: "Tell me your mood and budget — I will whisper three ridges worth visiting.",
      companion_memory: "Recently viewed lodges appear here.",
      brand_sub: "Lodging Across Lesotho",
      signed_in_as: "Signed in as",
      sign_out: "Sign out",
      sign_in: "Sign in",
      hero_kicker: "Arrival",
      hero_lede: "Choose a stay personality, follow the map’s thread to Maseru, and book a lodge that fits your rhythm.",
      persona_peace: "🧘 Peace & Mountains",
      persona_luxury: "🔥 Luxury & Views",
      persona_budget: "🎒 Budget Adventure",
      persona_village: "🏡 Local Village Vibes",
      cta_explore: "Explore Stays",
      ambient_label: "Ambient: wind · birds · hearth",
      map_title: "Kingdom Map — Districts & Routes",
      map_sub: "All ten districts of Lesotho are woven below. Tap a district; follow glowing routes toward Maseru; open any lodge.",
      district_lodges_title: "Lodges in selected district",
      pick_district: "Select a district on the map.",
      grids_title: "Curated lodge stories",
      grids_sub: "Glass cards, parallax depth, and instant detail views.",
      grids_tab_hint: "One curated list at a time — switch tabs to explore each ranking.",
      overview_photo_note: "Photos unfold in the cinematic scroll above — no duplicate gallery here.",
      grid_top_dest: "Top Destinations",
      grid_most_reviewed: "Most Reviewed Hotels",
      grid_top_picks: "Top Picks Hotels in Lesotho",
      grid_most_booked: "Most Booked Hotels Last Month",
      filters_title: "Refine your kingdom",
      filters_sub: "Districts, price, guests, room types, amenities — sorting mirrors how travelers actually decide.",
      surprise_me: "Surprise me ✦",
      share_link: "Copy stay link",
      label_search: "Search",
      label_district: "District",
      label_price: "Price per night (LSL)",
      label_guests: "Guests",
      label_room_type: "Room type",
      label_sort: "Sort",
      sort_top_rated: "Top Rated",
      sort_most_reviewed: "Most Reviewed",
      sort_most_booked: "Most Booked",
      sort_price_low: "Price: low to high",
      label_amenities: "Amenities",
      clear_filters: "Clear filters",
      jump_results: "Jump to results",
      results_hint: "Every card opens the full lodge journey.",
      trending: "Trending",
      footer_note:
        "KingdomQuest sample experience — authentication, bookings, and routes are simulated for immersive testing.",
      egg_hint: "Easter egg: triple-click the logo, or press Shift+K Q.",
      scene_arrival: "Arrival — exterior",
      scene_interior: "Interior warmth",
      scene_rooms: "Rooms & light",
      scene_sunset: "Sunset ridge",
      scene_night: "Night cinema",
      overview_title: "Overview & gallery",
      amenities_title: "Amenities",
      activities_title: "Nearby activities",
      culture_title: "Local culture",
      reviews_title: "Reviews",
      pack_title: "Pack for your stay",
      build_stay_title: "Build your stay",
      build_stay_sub:
        "Packages, transparent breakdown, live estimate — link refreshes as you customize.",
      check_in: "Check-in",
      check_out: "Check-out",
      room_bed_type: "Room / bed type",
      guests: "Guests",
      addons_title: "Add-ons",
      pkg_meals: "Half-board meals",
      pkg_activities: "Guided ridge walk",
      pkg_transport: "Shuttle from Maseru",
      check_availability: "Check availability & price",
      cost_title: "Transparent estimate",
      total: "Total",
      live_avail: "Live availability pulse updates as dates shift.",
      booking_access: "Booking access",
      continue_booking: "Continue to booking",
      booking_form_title: "Booking form",
      name: "Name",
      email: "Email",
      phone: "Phone",
      addons_locked: "Add-ons (from planner)",
      special_requests: "Special requests",
      confirm_booking: "Confirm booking",
      edit_availability: "Edit availability",
      auth_title: "Sign in to continue",
      auth_subtitle: "Your mountains are patient; your seat is saved.",
      tab_login: "Login",
      tab_signup: "Sign up",
      auth_name: "Name (signup)",
      auth_password: "Password",
      demo_fill: "Autofill demo account",
      stay_browsing: "Stay browsing",
      secret_title: "Secret ridge unlocked",
      secret_body:
        "Travelers who listen twice to the wind hear a hidden lodge — The Obsidian Choir — only bookable to the patient.",
      visit_secret_lodge: "Visit hidden lodge",
    },
    st: {
      hero_line: "Tsoha moo lithaba mentshoang, liketsahalo tsa hau li qala mona…",
      companion_title: "Moeteledi wa leeto",
      hero_lede: "Kgetha boitemoho, latela tlatsetse ya 'Mapu ho Maseru, u buke bolulo bo lulang pelo.",
      brand_sub: "Bolulo ho Lets'o le Lethaka",
      signed_in_as: "O kene 'e le",
      cta_explore: "Hlahloba bolulo",
      map_title: "'Mapu oa Motlotlo — Libakala le Litsela",
      grids_title: "Lipale tsa bolulo",
      filters_title: "Hlahloba 'muso oa hau",
      results_hint: "Lehae le le leng le bula leeto le felletseng.",
      footer_note: "Mohlala — libuka ke lik'hemikhale.",
      companion_hint: "Bolella maikutlo le chelete — ke t'o u bolella lithaba tse tharo.",
      companion_memory: "Mabokeng a sa tloaheng mona.",
      auth_title: "Kena ho tsoela pele",
      tab_login: "Kena",
      tab_signup: "Ngolisa",
    },
    zu: {
      hero_line: "Vuka lapho izintaba zikhuluma khona, uhambo lwakho luqala lapha…",
      companion_title: "Umngane wohambo",
      hero_lede: "Khetha isimilo sakho, landela imigqa ye'mephu ye-Maseru, bese ubhukha.",
      brand_sub: "Ukubhukha kulo lonke i-Lesotho",
      cta_explore: "Hlola izindawo zokuhlala",
      map_title: "Imephu yesizwe — izifunda nezindlela",
      grids_title: "Izindaba zezindlu",
      filters_title: "Lungisa umbuso wakho",
      companion_hint: "Tshela imizwa nebhajethi — ngizokukhumbuza izintaba ezintathu.",
      auth_title: "Ngena ukuze uqhubeke",
      tab_login: "Ngena",
      tab_signup: "Bhalisa",
    },
  };

  /************ Utilities ************/
  function slugify(name) {
    return String(name)
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function dateToYMD(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function parseYMD(s) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d, 0, 0, 0, 0);
  }

  function nightsBetween(a, b) {
    return Math.round((parseYMD(b) - parseYMD(a)) / 86400000);
  }

  function hashStr(s) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function uniq(a) {
    return Array.from(new Set(a));
  }

  function escapeHTML(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function formatPrice(n) {
    return `${Math.round(n).toLocaleString()} ${CURRENCY}`;
  }

  function starSVG(filled) {
    const f = filled ? "rgba(255,204,77,.95)" : "rgba(255,255,255,.18)";
    return `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6.6 7.1.6-5.3 4.6 1.6 7-6.3-3.7-6.3 3.7 1.6-7L2 9.8l7.1-.6L12 2.6z" fill="${f}" stroke="rgba(255,255,255,.15)" stroke-width="1"/></svg>`;
  }

  function starsHTML(r) {
    const x = clamp(Math.round(r), 1, 5);
    let o = "";
    for (let i = 1; i <= 5; i++) o += `<span>${starSVG(i <= x)}</span>`;
    return o;
  }

  function lockScroll(on) {
    document.body.style.overflow = on ? "hidden" : "";
  }

  /************ Sample lodge factory (3 per district) ************/
  const LODGE_BLUEPRINTS = [
    // Maseru
    ["Aurora Atlas Lodge", 4.7, 482, 4200, ["WiFi", "Breakfast", "Parking", "Pool", "Mountain View", "Spa"]],
    ["Riverstone Courtyard Hotel", 4.35, 391, 3200, ["WiFi", "Breakfast", "Parking", "Mountain View", "Restaurant"]],
    ["Cathedral View Inn", 4.1, 256, 2750, ["WiFi", "Breakfast", "Parking", "Airport Shuttle"]],
    // Leribe
    ["Cloudharbor Mountain Retreat", 4.82, 612, 5100, ["WiFi", "Breakfast", "Parking", "Spa", "Mountain View", "Pool"]],
    ["Heritage Inn of Leribe", 4.05, 298, 2800, ["WiFi", "Breakfast", "Parking", "Mountain View"]],
    ["Hlotse Ridge House", 4.22, 355, 3100, ["WiFi", "Breakfast", "Restaurant", "Mountain View"]],
    // Berea
    ["Emberpine Clay Suites", 4.58, 404, 3900, ["WiFi", "Breakfast", "Pool", "Spa", "Restaurant"]],
    ["Hillwaltz Guesthouse", 3.92, 214, 2200, ["WiFi", "Breakfast", "Parking", "Mountain View"]],
    ["Teyateyaneng Sky Lodge", 4.25, 330, 3400, ["WiFi", "Breakfast", "Mountain View", "Pool"]],
    // Mafeteng
    ["Mountain Mosaic Hotel", 4.48, 375, 4100, ["WiFi", "Breakfast", "Spa", "Mountain View"]],
    ["Rosevalley Lodge", 4.01, 289, 2600, ["WiFi", "Breakfast", "Pool", "Parking"]],
    ["Gates of Ganisan Inn", 4.15, 305, 2950, ["WiFi", "Breakfast", "Mountain View", "Restaurant"]],
    // Mohale's Hoek
    ["Windweave Horizon Resort", 4.72, 447, 4800, ["WiFi", "Breakfast", "Spa", "Mountain View", "Pool"]],
    ["Senqunyane River Lodge", 4.3, 332, 3500, ["WiFi", "Breakfast", "Parking", "Mountain View"]],
    ["Southern Sky Camp Hotel", 4.08, 276, 3000, ["WiFi", "Breakfast", "Restaurant", "Parking"]],
    // Quthing
    ["Ambertrail Quthing Hotel", 4.05, 268, 2400, ["WiFi", "Breakfast", "Mountain View", "Parking"]],
    ["Maletsunyane Guest Lodge", 4.28, 318, 3050, ["WiFi", "Breakfast", "Mountain View", "Pool"]],
    ["Southern Drift Inn", 3.95, 198, 2150, ["WiFi", "Breakfast", "Parking"]],
    // Qacha's Nek
    ["Nectarpeak Qacha Lodge", 4.6, 421, 4600, ["WiFi", "Breakfast", "Pool", "Spa", "Mountain View"]],
    ["Sani Dust Inn", 4.12, 277, 3150, ["WiFi", "Breakfast", "Mountain View", "Parking"]],
    ["Passwind Ridge Retreat", 4.4, 360, 3850, ["WiFi", "Breakfast", "Spa", "Mountain View"]],
    // Thaba-Tseka
    ["CalmKnot Thaba-Tseka Retreat", 4.12, 264, 2700, ["WiFi", "Breakfast", "Mountain View", "Parking"]],
    ["Katse Breeze Lodge", 4.33, 301, 3250, ["WiFi", "Breakfast", "Mountain View", "Restaurant"]],
    ["Highland Thread Inn", 4.05, 241, 2550, ["WiFi", "Breakfast", "Parking"]],
    // Mokhotlong
    ["Skyfort Mokhotlong Haven", 4.18, 312, 3000, ["WiFi", "Breakfast", "Pool", "Mountain View"]],
    ["AfriSki Ridge Lodge", 4.45, 389, 3950, ["WiFi", "Breakfast", "Spa", "Mountain View", "Pool"]],
    ["Mountain Courier Inn", 3.98, 223, 2350, ["WiFi", "Breakfast", "Parking"]],
    // Butha-Buthe
    ["Sunlit Hollow Boutique Hotel", 4.42, 398, 3600, ["WiFi", "Breakfast", "Pool", "Mountain View"]],
    ["Stonebraid Inn", 3.85, 205, 1900, ["WiFi", "Breakfast", "Mountain View", "Parking"]],
    ["Brandberg Cabin Hotel", 4.08, 268, 2650, ["WiFi", "Breakfast", "Restaurant", "Mountain View"]],
  ];

  function buildLodges() {
    if (LODGE_BLUEPRINTS.length !== DISTRICTS.length * 3) {
      console.warn("Lodges count mismatch");
    }
    const list = [];
    let i = 0;
    for (const district of DISTRICTS) {
      for (let k = 0; k < 3; k++) {
        const b = LODGE_BLUEPRINTS[i++];
        const [name, rating, reviewCount, basePrice, amenities] = b;
        const slug = slugify(name);
        const id = `kq-${slug}`;
        const seed = hashStr(id + district);

        const persona =
          basePrice < 2600 ? "budget" : rating >= 4.6 ? "luxury" : seed % 3 === 0 ? "peace" : "village";

        const bookingsLastMonth = 30 + (seed % 120);
        const tagline =
          seed % 2 === 0
            ? "Where sunrise sketches the escarpment in gold."
            : "Quiet halls, brave peaks, warm bread at dawn.";

        const description = `${name} welcomes travelers in ${district} with panoramic horizons, heartfelt hosts, and rooms tuned to mountain light. Sample itinerary nights include strolls through villages, ridgetop sunsets, and fireside stories beneath the southern sky.`;

        const rooms = [
          {
            type: "single",
            label: ROOM_LABEL.single,
            price: basePrice * 0.78,
            guests: 1,
            beds: "1 queen",
          },
          {
            type: "double",
            label: ROOM_LABEL.double,
            price: basePrice,
            guests: 2,
            beds: "1 king / 2 twin",
          },
          {
            type: "suite",
            label: ROOM_LABEL.suite,
            price: basePrice * 1.42,
            guests: 4,
            beds: "King + murphy",
          },
        ];

        /** Deterministic “calendar”: some dates blocked for demo */
        const blocked = new Set();
        let h = seed;
        for (let d = 0; d < 42; d++) {
          h = (h * 1664525 + 1013904223) >>> 0;
          if ((h % 11) < 2) blocked.add(d); // sparse blocked offsets from today
        }

        const activities = uniq([
          "Village coffee with herdsmen",
          "Basotho hat co-op visit",
          "Pony trekking ridge loop",
          "Highland botanical walk",
          "Drakensberg viewpoint picnic",
          district === "Mokhotlong" ? "Snow-season stargaze deck" : "Golden hour photo ridge",
        ]);

        const culture = `In ${district}, greeting is poetry: strangers become cousins over shared blankets. Expect song at supper, handspun ceramics, and guides who translate wind into trail wisdom.`;

        const packList = [
          "Layered fleece + windshell",
          "Reusable water bottle",
          "Sun cream + lip balm",
          "Soft shoes for village lanes",
          "Small flashlight for night walks",
        ];

        const reviews = [
          { author: "Naledi K.", text: "Elevators of cloud at dawn — staff knew every trail.", stars: 5 },
          { author: "Thomas R.", text: "Booking flow crystal clear; rooms smelled like cedar.", stars: 5 },
          { author: "Lineo M.", text: "Wish airport shuttle ran hourly — still magical.", stars: 4 },
        ];

        const images = [1, 2, 3].map((n) => ({
          src: `images/lodges/${slug}-${n}.jpg`,
          caption: `${name} — view ${n} (${district})`,
        }));

        list.push({
          id,
          slug,
          name,
          district,
          rating,
          reviewCount,
          price: basePrice,
          amenities: uniq(amenities),
          description,
          tagline,
          persona,
          bookingsLastMonth,
          images,
          rooms,
          activities,
          culture,
          packList,
          reviews,
          calendar: { blockedPattern: seed, blocked },
          interiorCopy: `Interiors blend Basotho motifs with solar-warmed wood — wool runners, rain-song lamps, and windows that frame ${district} like living canvases.`,
          sunsetCopy: `Sunset bleeds violet over the Maloti; guides light braziers while bread rises in outdoor ovens.`,
          nightCopy: `Night turns the ridge into a quiet observatory — lanterns along stone paths, cocoa service, and thin-air stars wheeling slow.`,
        });
      }
    }
    return list;
  }

  const HOTELS = buildLodges();

  /** Secret lodge (easter egg) */
  const SECRET_LODGE = {
    id: "kq-secret-obsidian-choir",
    slug: "obsidian-choir-monastery",
    name: "Obsidian Choir Monastery Lodge",
    district: "Thaba-Tseka",
    rating: 5.0,
    reviewCount: 96,
    price: 5200,
    amenities: uniq(["WiFi", "Breakfast", "Mountain View", "Spa"]),
    description: "Whisper-only halls, choir practice at dawn, and a single shared table for travelers who arrive without noise.",
    tagline: "Silence stamped in obsidian stone — invitation-only, wind-gated.",
    persona: "peace",
    bookingsLastMonth: 42,
    images: [1, 2, 3].map((n) => ({
      src: `images/lodges/obsidian-choir-monastery-${n}.jpg`,
      caption: `Obsidian Choir — veil ${n}`,
    })),
    rooms: [
      { type: "single", label: "Single", price: 4200, guests: 1, beds: "Monk cell" },
      { type: "double", label: "Double", price: 5200, guests: 2, beds: "Loft" },
      { type: "suite", label: "Suite", price: 6800, guests: 4, beds: "Choir mezzanine" },
    ],
    activities: ["Silent ridge walk", "Chant workshop", "Star monastery"],
    culture: "Only travelers who listen to the wind twice may see the reservation desk appear.",
    packList: ["Soft shoes", "Journal", "Warm shawl"],
    reviews: [{ author: "Anonymous", text: "I heard the mountains answer.", stars: 5 }],
    calendar: { blockedPattern: 777, blocked: new Set() },
    interiorCopy: "Candle fractals on basalt walls; corridors tuned so every footstep becomes hum.",
    sunsetCopy: "Sun slices through stained vents — dust motes become constellations.",
    nightCopy: "Absolute hush except for distant choir warming vowels underground.",
  };

  /** Approximate map pin positions (%) for SVG overlay */
  const DISTRICT_GEO = {
    Maseru: { x: 22, y: 68 },
    Leribe: { x: 38, y: 32 },
    Berea: { x: 32, y: 58 },
    Mafeteng: { x: 28, y: 82 },
    "Mohale's Hoek": { x: 40, y: 78 },
    Quthing: { x: 58, y: 86 },
    "Qacha's Nek": { x: 82, y: 70 },
    "Thaba-Tseka": { x: 62, y: 48 },
    Mokhotlong: { x: 72, y: 28 },
    "Butha-Buthe": { x: 48, y: 18 },
  };

  /************ DOM refs ************/
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  /************ State ************/
  let currentHotel = null;
  let selectedDistrict = null;
  let lang = "en";
  let tone = "poetic";
  const state = {
    availabilityChecked: false,
    availability: null,
    bookingDone: false,
    packages: { meals: false, activities: false, transport: false },
  };

  let audioCtx = null;
  let audioNodes = [];
  let logoClickCount = 0;
  let logoClickTimer = null;

  /************ Ambient audio (Web Audio — synthetic wind/birds/crackle) ************/
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    return audioCtx;
  }

  function stopAmbient() {
    for (const n of audioNodes) {
      try {
        n.stop?.();
        n.disconnect?.();
      } catch (_) {}
    }
    audioNodes = [];
  }

  function playAmbient() {
    const ctx = ensureAudio();
    if (!ctx) return;
    stopAmbient();

    /** Wind-ish: filtered noise */
    const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    noise.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 600;
    const gainWind = ctx.createGain();
    gainWind.gain.value = 0.04;
    noise.connect(bp).connect(gainWind).connect(ctx.destination);
    noise.start();
    audioNodes.push(noise, bp, gainWind);

    /** Crackle: tiny random pops */
    const crackGain = ctx.createGain();
    crackGain.gain.value = 0.02;
    crackGain.connect(ctx.destination);
    const pop = () => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "square";
      o.frequency.value = 70 + Math.random() * 40;
      g.gain.value = 0.0001;
      o.connect(g).connect(crackGain);
      o.start();
      o.stop(ctx.currentTime + 0.04);
      audioNodes.push(o, g);
    };
    const crackTimer = setInterval(pop, 900);
    audioNodes.push({ stop: () => clearInterval(crackTimer) });

    /** Birds: high glitter tones */
    const chirp = () => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(2400 + Math.random() * 800, ctx.currentTime);
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.15);
      audioNodes.push(o, g);
    };
    const birdTimer = setInterval(chirp, 2600 + Math.random() * 1800);
    audioNodes.push({ stop: () => clearInterval(birdTimer) });
  }

  /************ i18n apply ************/
  function applyI18n() {
    const pack = I18N[lang] || I18N.en;
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const txt = pack[key] || I18N.en[key];
      if (txt) el.textContent = txt;
    });
    const headline = $("#heroHeadline");
    if (headline && pack.hero_line) headline.textContent = pack.hero_line;
  }

  /************ Memory: recently viewed ************/
  function loadMemory() {
    try {
      return JSON.parse(localStorage.getItem(LS.memoryKey) || "[]");
    } catch {
      return [];
    }
  }
  function saveMemory(slugs) {
    localStorage.setItem(LS.memoryKey, JSON.stringify(slugs.slice(0, 8)));
  }
  function rememberLodge(slug) {
    const m = loadMemory().filter((x) => x !== slug);
    m.unshift(slug);
    saveMemory(m);
    renderMemory();
  }
  function renderMemory() {
    const ul = $("#memoryList");
    if (!ul) return;
    ul.innerHTML = "";
    const slugs = loadMemory();
    if (!slugs.length) {
      const li = document.createElement("li");
      li.className = "muted";
      li.textContent = "—";
      ul.appendChild(li);
      return;
    }
    for (const slug of slugs) {
      const h = HOTELS.find((x) => x.slug === slug) || (slug === SECRET_LODGE.slug ? SECRET_LODGE : null);
      if (!h) continue;
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = h.name;
      btn.addEventListener("click", () => openLodge(h));
      li.appendChild(btn);
      ul.appendChild(li);
    }
  }

  /************ Map: pins + animated routes to Maseru ************/
  function buildMapRoutes() {
    const svg = $("#mapRoutes");
    if (!svg) return;
    const hub = DISTRICT_GEO.Maseru;
    const grad = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    const lg = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
    lg.setAttribute("id", "routeGrad");
    lg.setAttribute("x1", "0%");
    lg.setAttribute("y1", "0%");
    lg.setAttribute("x2", "100%");
    lg.setAttribute("y2", "0%");
    const s1 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
    s1.setAttribute("offset", "0%");
    s1.setAttribute("stop-color", "#ffcc4d");
    const s2 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
    s2.setAttribute("offset", "100%");
    s2.setAttribute("stop-color", "#7c5cff");
    lg.appendChild(s1);
    lg.appendChild(s2);
    grad.appendChild(lg);
    svg.appendChild(grad);

    for (const d of DISTRICTS) {
      if (d === "Maseru") continue;
      const p = DISTRICT_GEO[d];
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      const mx = (hub.x + p.x) / 2 + 6;
      const my = (hub.y + p.y) / 2 - 4;
      const dAttr = `M ${p.x} ${p.y} Q ${mx} ${my} ${hub.x} ${hub.y}`;
      path.setAttribute("d", dAttr);
      path.setAttribute("class", "route-line");
      svg.appendChild(path);
    }
  }

  function renderMapPins() {
    const wrap = $("#mapPins");
    if (!wrap) return;
    wrap.innerHTML = "";
    for (const d of DISTRICTS) {
      const p = DISTRICT_GEO[d];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "map-pin" + (selectedDistrict === d ? " is-selected" : "");
      btn.style.left = `${p.x}%`;
      btn.style.top = `${p.y}%`;
      btn.title = d;
      btn.setAttribute("aria-label", `District ${d}`);
      btn.addEventListener("click", () => selectDistrict(d));
      wrap.appendChild(btn);
    }
  }

  function selectDistrict(d) {
    selectedDistrict = d;
    renderMapPins();
    const label = $("#districtPickLabel");
    const ul = $("#districtLodgeList");
    if (label) label.textContent = `Lodges in ${d}`;
    if (!ul) return;
    ul.innerHTML = "";
    const lodges = HOTELS.filter((h) => h.district === d);
    for (const h of lodges) {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = `<strong>${escapeHTML(h.name)}</strong><br><span class="muted">${starsHTML(
        h.rating
      )} · ${formatPrice(h.price)}</span>`;
      b.addEventListener("click", () => openLodge(h));
      li.appendChild(b);
      ul.appendChild(li);
    }
  }

  /************ Story grids ************/
  function pickTopDest() {
    return HOTELS.slice().sort((a, b) => b.rating * Math.log1p(b.reviewCount) - a.rating * Math.log1p(a.reviewCount)).slice(0, 4);
  }
  function pickMostReviewed() {
    return HOTELS.slice().sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 4);
  }
  function pickTopPicks() {
    return HOTELS.slice().sort((a, b) => b.rating - a.rating || b.price - a.price).slice(0, 4);
  }
  function pickMostBooked() {
    return HOTELS.slice().sort((a, b) => b.bookingsLastMonth - a.bookingsLastMonth).slice(0, 4);
  }

  function renderStoryCard(h, section, idx) {
    const img = GRID_PATH(section, idx + 1);
    return `
      <article class="story-card glass" data-slug="${escapeHTML(h.slug)}" tabindex="0" role="button" aria-label="${escapeHTML(
        h.name
      )}">
        <div class="thumb parallax-thumb" data-depth="0.08">
          <img src="${img}" alt="" loading="lazy" onerror="this.style.opacity=0.45"/>
        </div>
        <div class="body">
          <h4>${escapeHTML(h.name)}</h4>
          <div class="stars">${starsHTML(h.rating)}</div>
          <p class="tagline">${escapeHTML(h.tagline)}</p>
          <div class="mini-pill">${escapeHTML(formatPrice(h.price))} / night</div>
        </div>
      </article>
    `;
  }

  function wireStoryGrid(el, hotels, section) {
    if (!el) return;
    el.innerHTML = hotels.map((h, i) => renderStoryCard(h, section, i)).join("");
    el.querySelectorAll(".story-card").forEach((card) => {
      const go = () => {
        const slug = card.getAttribute("data-slug");
        const h = HOTELS.find((x) => x.slug === slug);
        if (h) openLodge(h);
      };
      card.addEventListener("click", go);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
    });
  }

  /** Single curated grid with tabs — avoids four repetitive stacked sections */
  const CURATED_SECTION = {
    topDest: { pick: pickTopDest, slug: "top-destinations" },
    mostReviewed: { pick: pickMostReviewed, slug: "most-reviewed" },
    topPicks: { pick: pickTopPicks, slug: "top-picks" },
    mostBooked: { pick: pickMostBooked, slug: "most-booked" },
  };
  let curatedTabKey = "topDest";

  function renderCuratedGrid() {
    const cfg = CURATED_SECTION[curatedTabKey];
    if (!cfg) return;
    wireStoryGrid($("#storyGridCurated"), cfg.pick(), cfg.slug);
  }

  function initCuratedTabs() {
    $$(".curated-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        curatedTabKey = btn.dataset.curated;
        $$(".curated-tab").forEach((b) => {
          const on = b.dataset.curated === curatedTabKey;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        renderCuratedGrid();
      });
    });
    renderCuratedGrid();
  }

  /************ Filters + hotel grid ************/
  function initFilterControls() {
    const df = $("#districtFilter");
    df.innerHTML = `<option value="all">All districts</option>` + DISTRICTS.map((d) => `<option>${d}</option>`).join("");

    const gf = $("#guestsFilter");
    gf.innerHTML = [1, 2, 3, 4, 5, 6].map((g) => `<option value="${g}">${g}+ guests</option>`).join("");
    gf.value = "1";

    const rf = $("#roomTypeFilter");
    rf.innerHTML =
      `<option value="all">All room types</option>` +
      ROOM_TYPES.map((t) => `<option value="${t}">${ROOM_LABEL[t]}</option>`).join("");

    const af = $("#amenitiesFilter");
    af.innerHTML = "";
    for (const a of AMENITIES) {
      const id = `amen_${slugify(a)}`;
      const lab = document.createElement("label");
      lab.className = "chip";
      lab.setAttribute("for", id);
      lab.innerHTML = `<input id="${id}" type="checkbox" name="amenities" value="${escapeHTML(a)}"/> ${escapeHTML(a)}`;
      af.appendChild(lab);
    }

    const art = $("#availRoomType");
    const brt = $("#bookRoomType");
    const opts = ROOM_TYPES.map((t) => `<option value="${t}">${ROOM_LABEL[t]}</option>`).join("");
    art.innerHTML = opts;
    /** populated on sync */

    const ag = $("#availGuests");
    const bg = $("#bookGuests");
    ag.innerHTML = "";
    for (let g = 1; g <= 8; g++) ag.innerHTML += `<option value="${g}">${g} guest${g > 1 ? "s" : ""}</option>`;
  }

  function readFilters() {
    const district = $("#districtFilter").value;
    const minP = Number($("#minPrice").value);
    const maxP = Number($("#maxPrice").value);
    const guests = Number($("#guestsFilter").value);
    const roomType = $("#roomTypeFilter").value;
    const sort = $("#sortFilter").value;
    const q = $("#searchInput").value.trim().toLowerCase();
    const amen = $$('input[name="amenities"]:checked').map((x) => x.value);
    return {
      district,
      minP,
      maxP,
      guests,
      roomType,
      sort,
      q,
      amen,
    };
  }

  function hotelMatches(h, f) {
    if (f.district !== "all" && h.district !== f.district) return false;
    const lo = Math.min(f.minP, f.maxP);
    const hi = Math.max(f.minP, f.maxP);
    if (h.price < lo || h.price > hi) return false;

    const maxCap = Math.max(...h.rooms.map((r) => r.guests));
    if (maxCap < f.guests) return false;

    if (f.roomType !== "all") {
      const has = h.rooms.some((r) => r.type === f.roomType);
      if (!has) return false;
    }

    for (const a of f.amen) {
      if (!h.amenities.includes(a)) return false;
    }

    if (f.q) {
      const hay = [h.name, h.district, h.description, h.tagline, h.amenities.join(" "), h.persona]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(f.q)) return false;
    }
    return true;
  }

  function sortHotels(arr, sort) {
    const c = arr.slice();
    if (sort === "topRated") c.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    else if (sort === "mostReviewed") c.sort((a, b) => b.reviewCount - a.reviewCount || b.rating - a.rating);
    else if (sort === "mostBooked") c.sort((a, b) => b.bookingsLastMonth - a.bookingsLastMonth);
    else if (sort === "priceAsc") c.sort((a, b) => a.price - b.price);
    return c;
  }

  function renderHotelGrid() {
    const f = readFilters();
    const match = HOTELS.filter((h) => hotelMatches(h, f));
    const sorted = sortHotels(match, f.sort);

    $("#filtersSummary").textContent = `Showing ${sorted.length} lodge(s) — district ${f.district}, guests ≥ ${f.guests}, room ${
      f.roomType
    }.`;
    $("#resultsCountLabel").textContent = `Found ${sorted.length} kingdom stay(s).`;

    const anim = $("#hotelGridAnim");
    const grid = $("#hotelGrid");
    anim.classList.remove("grid-anim--ready");
    setTimeout(() => {
      grid.innerHTML = sorted
        .map((h) => {
          const img = h.images[0]?.src;
          return `
            <article class="card" data-slug="${escapeHTML(h.slug)}" tabindex="0" role="button">
              <div class="thumb">
                <img src="${img}" alt="" loading="lazy" onerror="this.style.opacity=0.5"/>
                <div class="badge">${escapeHTML(h.district)}</div>
              </div>
              <div class="card-body">
                <div class="card-title">
                  <div><h3>${escapeHTML(h.name)}</h3><div class="district">${escapeHTML(h.district)}</div></div>
                  <div class="stars">${starsHTML(h.rating)}</div>
                </div>
                <div class="price"><div><div class="muted">From</div><div class="v">${escapeHTML(
                  formatPrice(h.price)
                )}</div></div><div class="muted">/ night</div></div>
                <div class="amenity-line">${h.amenities
                  .slice(0, 4)
                  .map((a) => `<span class="mini-pill">${escapeHTML(a)}</span>`)
                  .join("")}</div>
                <p class="poem">${escapeHTML(h.tagline)}</p>
              </div>
              <div class="card-footer">
                <button class="link-btn" type="button">Open lodge journey</button>
              </div>
            </article>`;
        })
        .join("");

      grid.querySelectorAll(".card").forEach((card) => {
        const open = () => {
          const slug = card.getAttribute("data-slug");
          const h = HOTELS.find((x) => x.slug === slug);
          if (h) openLodge(h);
        };
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });
      requestAnimationFrame(() => anim.classList.add("grid-anim--ready"));
    }, 140);
  }

  /************ Lodge detail open / fill ************/
  function setSceneImage(el, url, nightUrl, opts = {}) {
    if (!el) return;
    const theme = document.body.getAttribute("data-theme");
    const u = theme === "night" && nightUrl ? nightUrl : url;
    el.style.backgroundImage = u ? `url('${u}')` : "none";
    el.style.backgroundSize = opts.size || "cover";
    el.style.backgroundPosition = opts.position || "center center";
  }

  function openLodge(hotel) {
    currentHotel = hotel;
    rememberLodge(hotel.slug);
    pushDeepLink(hotel.slug);

    state.availabilityChecked = false;
    state.availability = null;
    state.bookingDone = false;
    state.packages = { meals: false, activities: false, transport: false };
    $("#bookingGate").classList.add("hidden");
    $("#bookingFormWrap").classList.add("hidden");
    $("#costBreakdown").classList.add("hidden");
    $("#availabilityMsg").className = "msg";
    $("#availabilityMsg").textContent = "";
    $("#bookingMsg").className = "msg";
    $("#bookingMsg").textContent = "";

    /** Cinematic scenes — same image paths; night mode could swap with CSS filter */
    const nightAlt = (u) => u; /* placeholder: real build could use -night.jpg */

    /** Distinct crops + CSS scene filters (see styles) — no back-to-back duplicate of the same full-bleed shot */
    setSceneImage($("#sceneExteriorImg"), hotel.images[0]?.src, nightAlt(hotel.images[0]?.src), { position: "50% 40%" });
    setSceneImage($("#sceneInteriorImg"), hotel.images[1]?.src, nightAlt(hotel.images[1]?.src), { position: "center center" });
    setSceneImage($("#sceneRoomsImg"), hotel.images[2]?.src, nightAlt(hotel.images[2]?.src), { position: "50% 35%" });
    setSceneImage($("#sceneSunsetImg"), hotel.images[1]?.src, nightAlt(hotel.images[1]?.src), { position: "50% 22%" });
    setSceneImage($("#sceneNightImg"), hotel.images[0]?.src, nightAlt(hotel.images[0]?.src), { position: "50% 78%" });

    $("#lodgeDetailTitle").textContent = hotel.name;
    $("#lodgeDetailTagline").textContent = hotel.tagline;

    const hm = $("#lodgeHeroMeta");
    if (hm) {
      hm.innerHTML = `
        <span class="lodge-chip lodge-chip--district">${escapeHTML(hotel.district)}</span>
        <span class="lodge-chip" aria-label="Rating ${hotel.rating} of 5">${starsHTML(hotel.rating)}</span>
        <span class="lodge-chip lodge-chip--price">${escapeHTML(formatPrice(hotel.price))} <span style="font-weight:600;opacity:.85">/ night</span></span>
        <span class="lodge-chip">${hotel.reviewCount.toLocaleString()} reviews</span>
      `;
    }
    $("#lodgeInteriorCopy").textContent = hotel.interiorCopy;
    $("#lodgeRoomsSummary").innerHTML = hotel.rooms
      .map(
        (r) =>
          `<div class="mini-pill">${escapeHTML(r.label)} — ${escapeHTML(
            formatPrice(r.price)
          )} · sleeps ${r.guests}</div>`
      )
      .join(" ");
    $("#lodgeSunsetCopy").textContent = hotel.sunsetCopy;
    $("#lodgeNightCopy").textContent = hotel.nightCopy;

    $("#lodgeOverview").textContent = hotel.description;

    $("#lodgeAmenities").innerHTML = hotel.amenities
      .map((a) => `<span class="mini-pill">${escapeHTML(a)}</span>`)
      .join("");
    $("#lodgeActivities").innerHTML = hotel.activities.map((a) => `<li>${escapeHTML(a)}</li>`).join("");
    $("#lodgeCulture").textContent = hotel.culture;
    $("#lodgeReviews").innerHTML = hotel.reviews
      .map(
        (r) =>
          `<div class="lodge-review-card"><strong>${escapeHTML(r.author)}</strong><div class="stars">${starsHTML(
            r.stars
          )}</div><div class="muted">${escapeHTML(r.text)}</div></div>`
      )
      .join("");
    $("#lodgePackList").innerHTML = hotel.packList.map((p) => `<li>${escapeHTML(p)}</li>`).join("");

    /** Default dates */
    const today = new Date();
    const min = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2);
    const inD = new Date(min);
    inD.setDate(inD.getDate() + 2);
    const outD = new Date(inD);
    outD.setDate(outD.getDate() + 3);
    $("#availCheckIn").min = dateToYMD(min);
    $("#availCheckOut").min = dateToYMD(min);
    $("#availCheckIn").value = dateToYMD(inD);
    $("#availCheckOut").value = dateToYMD(outD);
    $("#availGuests").value = "2";
    $("#availRoomType").value = "double";

    const detailEl = $("#lodgeDetail");
    if (detailEl) {
      detailEl.scrollTop = 0;
      detailEl.classList.add("open");
    }
    lockScroll(true);
  }

  function closeLodge() {
    $("#lodgeDetail").classList.remove("open");
    lockScroll(false);
    currentHotel = null;
    clearQueryParam("lodge");
  }

  /************ Availability + pricing ************/
  function roomPriceForType(hotel, type) {
    const r = hotel.rooms.find((x) => x.type === type);
    return r ? r.price : hotel.price;
  }

  function isNightBlocked(hotel, ymd) {
    /** Demo: hash-based + sparse pattern */
    const off = Math.round((parseYMD(ymd) - new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())) / 86400000);
    if (off < 0) return true;
    const h = hashStr(hotel.id + ymd);
    return h % 17 === 0;
  }

  function computeStayPrice(hotel, checkIn, checkOut, roomType, guests, pkgs) {
    const nights = nightsBetween(checkIn, checkOut);
    const base = roomPriceForType(hotel, roomType);
    let subtotal = base * nights;
    const guestAdj = 1 + Math.max(0, guests - 2) * 0.07;
    subtotal *= guestAdj;

    const lines = [];
    lines.push({ label: `${ROOM_LABEL[roomType]} × ${nights} night(s)`, amount: Math.round(base * nights * guestAdj) });

    let extras = 0;
    if (pkgs.meals) {
      const m = 220 * nights * guests;
      extras += m;
      lines.push({ label: "Half-board meals", amount: m });
    }
    if (pkgs.activities) {
      const m = 380 * Math.max(1, Math.ceil(guests / 2));
      extras += m;
      lines.push({ label: "Guided ridge walk", amount: m });
    }
    if (pkgs.transport) {
      const m = 650;
      extras += m;
      lines.push({ label: "Shuttle from Maseru", amount: m });
    }

    const taxes = Math.round((subtotal + extras) * 0.08);
    lines.push({ label: "Tourism + service (sample 8%)", amount: taxes });

    const total = Math.round(subtotal + extras + taxes);
    return { lines, total, nights };
  }

  function renderCost(lines, total) {
    const dl = $("#costLines");
    dl.innerHTML = lines.map((l) => `<dt>${escapeHTML(l.label)}</dt><dd>${escapeHTML(formatPrice(l.amount))}</dd>`).join("");
    $("#costTotal").textContent = formatPrice(total);
    $("#costBreakdown").classList.remove("hidden");
  }

  /************ Auth (local demo) ************/
  function loadUsers() {
    try {
      return JSON.parse(localStorage.getItem(LS.usersKey) || "{}");
    } catch {
      return {};
    }
  }
  function saveUsers(u) {
    localStorage.setItem(LS.usersKey, JSON.stringify(u));
  }
  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(LS.sessionKey) || "null");
    } catch {
      return null;
    }
  }
  function setSession(u) {
    localStorage.setItem(LS.sessionKey, JSON.stringify(u));
  }
  function clearSession() {
    localStorage.removeItem(LS.sessionKey);
  }

  function renderSession() {
    const s = getSession();
    if (s?.email) {
      $("#sessionUserLabel").textContent = s.name || s.email;
      $("#signOutBtn").classList.remove("hidden");
      $("#signInBtn").classList.add("hidden");
    } else {
      $("#sessionUserLabel").textContent = "Guest";
      $("#signOutBtn").classList.add("hidden");
      $("#signInBtn").classList.remove("hidden");
    }
  }

  let authNext = null;

  function openAuth() {
    $("#authOverlay").classList.add("open");
    $("#authModal").classList.add("open");
  }
  function closeAuth() {
    $("#authOverlay").classList.remove("open");
    $("#authModal").classList.remove("open");
  }

  function syncBookingFromState() {
    if (!state.availability || !currentHotel) return;
    const a = state.availability;
    $("#bookRoomType").innerHTML = ROOM_TYPES.map(
      (t) => `<option value="${t}">${ROOM_LABEL[t]}</option>`
    ).join("");
    $("#bookRoomType").value = a.roomType;
    $("#bookGuests").innerHTML = "";
    for (let g = 1; g <= 8; g++) $("#bookGuests").innerHTML += `<option value="${g}">${g}</option>`;
    $("#bookGuests").value = String(a.guests);
    $("#bookCheckIn").value = a.checkIn;
    $("#bookCheckOut").value = a.checkOut;
    const s = getSession();
    $("#bookName").value = s?.name || "";
    $("#bookEmail").value = s?.email || "";
    const echo = [];
    if (a.packages.meals) echo.push("Meals");
    if (a.packages.activities) echo.push("Activities");
    if (a.packages.transport) echo.push("Shuttle");
    $("#bookingAddonsEcho").textContent = echo.length ? echo.join(", ") : "None selected";
  }

  /************ Deep linking ************/
  function pushDeepLink(slug) {
    const url = new URL(window.location.href);
    url.searchParams.set("lodge", slug);
    history.replaceState({}, "", url);
  }
  function clearQueryParam(key) {
    const url = new URL(window.location.href);
    url.searchParams.delete(key);
    history.replaceState({}, "", url);
  }
  function tryOpenFromURL() {
    const id = new URLSearchParams(location.search).get("lodge");
    if (!id) return;
    const h = HOTELS.find((x) => x.slug === id) || (id === SECRET_LODGE.slug ? SECRET_LODGE : null);
    if (h) openLodge(h);
  }

  /************ Companion suggestions (AI-style heuristics) ************/
  function suggestLodges() {
    const mood = $("#moodSelect").value;
    const budget = Number($("#budgetCompanion").value) || 2500;
    const pack = I18N[lang] || I18N.en;
    const scored = HOTELS.map((h) => {
      let s = h.rating * 20 + Math.log1p(h.reviewCount);
      if (mood === "calm" && h.persona === "peace") s += 15;
      if (mood === "adventure" && h.amenities.includes("Mountain View")) s += 12;
      if (mood === "celebrate" && h.price >= 3800) s += 18;
      if (mood === "budget" && h.price <= budget * 1.05) s += 20;
      if (h.price > budget * 1.15) s -= 30;
      return { h, s };
    }).sort((a, b) => b.s - a.s);

    const top = scored.slice(0, 3).map((x) => x.h);
    const t = tone;
    const lines = top.map((h) => {
      if (t === "formal")
        return `• ${h.name} (${h.district}) — estimated suitability score based on your parameters; nightly from ${formatPrice(
          h.price
        )}.`;
      if (t === "casual")
        return `• ${h.name}: chill vibes in ${h.district}, from ${formatPrice(h.price)} — good match.`;
      return `• ${h.name} — ${h.district} calls; lanterns, ${h.tagline.toLowerCase()}`;
    });
    const intro =
      t === "formal"
        ? "Recommendations:"
        : t === "casual"
        ? "Here are three I'd actually book:"
        : "The ridgelines suggest…";
    $("#companionOutput").textContent = `${intro}\n${lines.join("\n")}`;
    $("#companionOutput").className = "msg ok";
  }

  /************ Live feel ticker ************/
  function rotateLiveFeel() {
    const h = HOTELS[(Math.random() * HOTELS.length) | 0];
    $("#trendingName").textContent = h.name;
    const busy = 3 + ((Math.random() * 8) | 0);
    $("#liveFeelText").textContent = `${busy} travelers are customizing stays near ${h.district} right now…`;
  }

  /************ Parallax on scroll ************/
  function onScrollParallax() {
    const y = window.scrollY;
    $$(".parallax-layer").forEach((layer) => {
      const sp = Number(layer.dataset.speed || 0.2);
      layer.style.transform = `translate3d(0, ${y * sp}px, 0) scale(1.05)`;
    });
    $$(".parallax-scene").forEach((scene) => {
      const r = scene.getBoundingClientRect();
      const p = clamp(1 - r.top / (window.innerHeight + 100), 0, 1);
      const media = scene.querySelector(".scene-media");
      if (media) media.style.transform = `translate3d(0, ${(p - 0.5) * 24}px, 0) scale(${1.05 + p * 0.03})`;
    });
  }

  /************ Personality filter ************/
  function applyPersona(p) {
    localStorage.setItem(LS.personaKey, p);
    $$(".persona-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.persona === p));
    const map = {
      peace: { g: 2, sort: "topRated", max: 8000 },
      luxury: { g: 2, sort: "topRated", min: 3500 },
      budget: { g: 2, sort: "priceAsc", max: 3000 },
      village: { g: 3, sort: "mostReviewed", max: 7000 },
    }[p];
    if (!map) return;
    $("#guestsFilter").value = String(map.g);
    $("#sortFilter").value = map.sort;
    if (map.min) $("#minPrice").value = String(map.min);
    if (map.max) $("#maxPrice").value = String(map.max);
    renderHotelGrid();
    $("#mapSection").scrollIntoView({ behavior: "smooth" });
  }

  /************ Easter egg ************/
  function unlockSecret() {
    $("#secretOverlay").classList.add("open");
    $("#secretModal").classList.add("open");
  }
  function closeSecret() {
    $("#secretOverlay").classList.remove("open");
    $("#secretModal").classList.remove("open");
  }

  /************ Init wiring ************/
  function bind() {
    buildMapRoutes();
    renderMapPins();
    selectDistrict("Maseru");
    initFilterControls();
    initCuratedTabs();
    renderHotelGrid();
    renderSession();
    renderMemory();
    applyI18n();

    const theme = localStorage.getItem(LS.themeKey) || "day";
    document.body.setAttribute("data-theme", theme);
    $("#fabTheme").setAttribute("aria-pressed", theme === "night");
    $("#fabThemeIcon").textContent = theme === "night" ? "🌙" : "☀️";

    $("#fabTheme").addEventListener("click", () => {
      const next = document.body.getAttribute("data-theme") === "day" ? "night" : "day";
      document.body.setAttribute("data-theme", next);
      localStorage.setItem(LS.themeKey, next);
      $("#fabTheme").setAttribute("aria-pressed", next === "night");
      $("#fabThemeIcon").textContent = next === "night" ? "🌙" : "☀️";
      if (currentHotel) openLodge(currentHotel);
    });

    $("#ambientCheckbox").addEventListener("change", (e) => {
      if (e.target.checked) {
        ensureAudio()?.resume?.();
        playAmbient();
      } else {
        stopAmbient();
      }
    });

    $("#fabCompanion").addEventListener("click", () => {
      $("#companionDrawer").classList.add("open");
      $("#companionBackdrop").hidden = false;
    });
    $("#companionClose").addEventListener("click", () => {
      $("#companionDrawer").classList.remove("open");
      $("#companionBackdrop").hidden = true;
    });
    $("#companionBackdrop").addEventListener("click", () => {
      $("#companionDrawer").classList.remove("open");
      $("#companionBackdrop").hidden = true;
    });

    $("#langSelect").addEventListener("change", () => {
      lang = $("#langSelect").value;
      applyI18n();
    });
    $("#toneSelect").addEventListener("change", () => {
      tone = $("#toneSelect").value;
    });
    $("#companionSuggestBtn").addEventListener("click", suggestLodges);

    $("#exploreStaysBtn").addEventListener("click", () => {
      $("#filtersPanel")?.scrollIntoView({ behavior: "smooth" });
    });

    $$(".persona-btn").forEach((b) =>
      b.addEventListener("click", () => applyPersona(b.dataset.persona))
    );

    [
      "searchInput",
      "districtFilter",
      "minPrice",
      "maxPrice",
      "guestsFilter",
      "roomTypeFilter",
      "sortFilter",
    ].forEach((id) =>
      $(`#${id}`).addEventListener(id === "searchInput" ? "input" : "change", renderHotelGrid)
    );
    $$('input[name="amenities"]').forEach((x) => x.addEventListener("change", renderHotelGrid));

    $("#clearFiltersBtn").addEventListener("click", () => {
      $("#districtFilter").value = "all";
      $("#minPrice").value = "600";
      $("#maxPrice").value = "12000";
      $("#guestsFilter").value = "1";
      $("#roomTypeFilter").value = "all";
      $("#sortFilter").value = "topRated";
      $("#searchInput").value = "";
      $$('input[name="amenities"]').forEach((c) => (c.checked = false));
      renderHotelGrid();
    });

    $("#scrollResultsBtn").addEventListener("click", () => $("#hotelGrid")?.scrollIntoView({ behavior: "smooth" }));

    $("#surpriseMeBtn").addEventListener("click", () => {
      const h = HOTELS[(Math.random() * HOTELS.length) | 0];
      openLodge(h);
    });

    $("#shareStayBtn").addEventListener("click", async () => {
      const url = new URL(location.href);
      if (currentHotel) url.searchParams.set("lodge", currentHotel.slug);
      try {
        await navigator.clipboard.writeText(url.toString());
        $("#filtersSummary").textContent = "Stay link copied — send it to fellow travelers.";
      } catch {
        prompt("Copy link:", url.toString());
      }
    });

    $("#lodgeCloseBtn").addEventListener("click", closeLodge);

    $("#availabilityForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!currentHotel) return;
      const checkIn = $("#availCheckIn").value;
      const checkOut = $("#availCheckOut").value;
      const roomType = $("#availRoomType").value;
      const guests = Number($("#availGuests").value);
      if (!ROOM_TYPES.includes(roomType)) return;

      const nights = nightsBetween(checkIn, checkOut);
      if (nights <= 0) {
        $("#availabilityMsg").className = "msg err";
        $("#availabilityMsg").textContent = "Check-out must be after check-in.";
        return;
      }

      /** Blocked nights demo */
      let blocked = false;
      let d = new Date(parseYMD(checkIn));
      const end = parseYMD(checkOut);
      while (d < end) {
        const ymd = dateToYMD(d);
        if (isNightBlocked(currentHotel, ymd)) {
          blocked = true;
          break;
        }
        d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
      }

      state.packages = {
        meals: $("#pkgMeals").checked,
        activities: $("#pkgActivities").checked,
        transport: $("#pkgTransport").checked,
      };

      if (blocked) {
        $("#availabilityMsg").className = "msg warn";
        $("#availabilityMsg").textContent =
          "Some nights in this range are limited. Try nudging your checkout by a day.";
        $("#availPulse").textContent = "Availability pulse: tighter window detected.";
        return;
      }

      const pcalc = computeStayPrice(currentHotel, checkIn, checkOut, roomType, guests, state.packages);
      renderCost(pcalc.lines, pcalc.total);

      state.availabilityChecked = true;
      state.availability = {
        checkIn,
        checkOut,
        roomType,
        guests,
        nights: pcalc.nights,
        total: pcalc.total,
        packages: { ...state.packages },
      };

      $("#availabilityMsg").className = "msg ok";
      $("#availabilityMsg").textContent = `Your dates are open — ${pcalc.nights} night(s). Estimate below updates live.`;
      $("#availPulse").textContent = `Live pulse: ${3 + (hashStr(checkIn + checkOut) % 5)} parties viewing this lodge.`;
      $("#bookingGate").classList.remove("hidden");
      $("#bookingGateHelper").textContent = "Availability confirmed. Sign in to unlock the booking form.";
      $("#bookingFormWrap").classList.add("hidden");
    });

    $("#continueToBookingBtn").addEventListener("click", () => {
      if (!state.availabilityChecked) return;
      if (!getSession()) {
        authNext = "booking";
        openAuth();
        $("#authMsg").textContent = "Sign in to finish your booking.";
        return;
      }
      syncBookingFromState();
      $("#bookingFormWrap").classList.remove("hidden");
      $("#bookingGateHelper").textContent = "Signed in — confirm details below.";
    });

    $("#editAvailabilityBtn").addEventListener("click", () => {
      $("#bookingFormWrap").classList.add("hidden");
      state.availabilityChecked = false;
    });

    $("#bookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!getSession()) {
        openAuth();
        return;
      }
      if (!state.availability) return;
      const a = state.availability;
      if ($("#bookCheckIn").value !== a.checkIn || $("#bookCheckOut").value !== a.checkOut) {
        $("#bookingMsg").className = "msg warn";
        $("#bookingMsg").textContent = "Dates must match your availability check.";
        return;
      }
      const phone = ($("#bookPhone").value || "").trim();
      if (!/^[+()0-9][0-9\s().-]{6,}$/.test(phone)) {
        $("#bookingMsg").className = "msg err";
        $("#bookingMsg").textContent = "Please enter a valid phone number.";
        return;
      }
      if ($("#bookRoomType").value !== a.roomType || Number($("#bookGuests").value) !== a.guests) {
        $("#bookingMsg").className = "msg err";
        $("#bookingMsg").textContent = "Room type and guests must match your availability check.";
        return;
      }
      $("#bookingMsg").className = "msg ok";
      $("#bookingMsg").textContent = `Booked (demo): ${$("#bookName").value}, we will email ${$("#bookEmail").value}. Total ${formatPrice(
        a.total
      )}.`;
    });

    /** Auth */
    $("#signInBtn").addEventListener("click", openAuth);
    $("#signOutBtn").addEventListener("click", () => {
      clearSession();
      renderSession();
    });
    $("#authCloseBtn").addEventListener("click", closeAuth);
    $("#authOverlay").addEventListener("click", closeAuth);

    $("#tabLogin").addEventListener("click", () => {
      $("#authMode").value = "login";
      $("#tabLogin").classList.add("is-active");
      $("#tabSignup").classList.remove("is-active");
      $("#authSubmitBtn").textContent = "Login";
      $("#authNameField").classList.add("hidden");
    });
    $("#tabSignup").addEventListener("click", () => {
      $("#authMode").value = "signup";
      $("#tabSignup").classList.add("is-active");
      $("#tabLogin").classList.remove("is-active");
      $("#authSubmitBtn").textContent = "Sign up";
      $("#authNameField").classList.remove("hidden");
    });

    $("#authForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const mode = $("#authMode").value;
      const email = $("#authEmail").value.trim().toLowerCase();
      const pass = $("#authPassword").value;
      const name = $("#authName").value.trim();
      const users = loadUsers();
      if (mode === "signup") {
        if (name.length < 2) {
          $("#authMsg").textContent = "Please enter your name.";
          return;
        }
        if (pass.length < 6) {
          $("#authMsg").textContent = "Password must be at least 6 characters.";
          return;
        }
        if (users[email]) {
          $("#authMsg").textContent = "Account exists; try login.";
          return;
        }
        users[email] = { name, password: pass };
        saveUsers(users);
        setSession({ email, name });
      } else {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          $("#authMsg").textContent = "Enter a valid email.";
          return;
        }
        const u = users[email];
        if (!u || u.password !== pass) {
          $("#authMsg").textContent = "Invalid login.";
          return;
        }
        setSession({ email, name: u.name });
      }
      renderSession();
      closeAuth();
      if (authNext === "booking" && state.availabilityChecked) {
        syncBookingFromState();
        $("#bookingFormWrap").classList.remove("hidden");
      }
      authNext = null;
    });

    $("#authDemoFillBtn").addEventListener("click", () => {
      $("#authEmail").value = "demo@kingdomquest.ls";
      $("#authPassword").value = "demo1234";
      $("#authName").value = "Demo Traveler";
      const users = loadUsers();
      users["demo@kingdomquest.ls"] = { name: "Demo Traveler", password: "demo1234" };
      saveUsers(users);
    });

    $("#authContinueAsGuestBtn").addEventListener("click", closeAuth);

    $("#authNameField").classList.add("hidden");

    /** Secret modal */
    $("#secretClose").addEventListener("click", closeSecret);
    $("#secretOverlay").addEventListener("click", closeSecret);
    $("#openSecretLodge").addEventListener("click", () => {
      closeSecret();
      openLodge(SECRET_LODGE);
    });

    /** Logo triple-click */
    $(".brand")?.addEventListener("click", (e) => {
      e.preventDefault();
      logoClickCount++;
      clearTimeout(logoClickTimer);
      logoClickTimer = setTimeout(() => (logoClickCount = 0), 600);
      if (logoClickCount >= 3) {
        logoClickCount = 0;
        unlockSecret();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.shiftKey && e.key.toLowerCase() === "k") window.__kqSeq = 1;
      else if (window.__kqSeq === 1 && e.key.toLowerCase() === "q") {
        unlockSecret();
        window.__kqSeq = 0;
      } else window.__kqSeq = 0;

      if (e.key === "Escape") {
        closeAuth();
        closeSecret();
        if ($("#lodgeDetail").classList.contains("open")) closeLodge();
      }
    });

    window.addEventListener("scroll", onScrollParallax, { passive: true });
    onScrollParallax();

    setInterval(rotateLiveFeel, 9000);
    rotateLiveFeel();

    $("#brandHome").addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /** Apply package toggles → re-run estimate if already checked */
    ["pkgMeals", "pkgActivities", "pkgTransport"].forEach((id) =>
      $(`#${id}`).addEventListener("change", () => {
        if (!state.availabilityChecked || !currentHotel) return;
        state.packages = {
          meals: $("#pkgMeals").checked,
          activities: $("#pkgActivities").checked,
          transport: $("#pkgTransport").checked,
        };
        const a = state.availability;
        const pcalc = computeStayPrice(currentHotel, a.checkIn, a.checkOut, a.roomType, a.guests, state.packages);
        a.total = pcalc.total;
        renderCost(pcalc.lines, pcalc.total);
      })
    );

    tryOpenFromURL();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();










// ❌ OLD (if any exist)
fetch('lodging.php')

// ✅ NEW
fetch(`${API_BASE}/properties.php?action=list`)