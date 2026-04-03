// API-ready modular events page — sections + browse grid.

const eventData = [
  {
    id: "e1",
    name: "Maseru Moonlight Jazz",
    district: "Maseru",
    venue: "Royal Crown Gardens, CBD",
    type: "music",
    description: "Live jazz under a mountain skyline with local and regional artists.",
    datetime: "2026-04-01T19:30:00",
    price: 180,
    popularity: 92,
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80",
    hasSeating: true,
    premium: true,
    dynamicPricing: true,
    earlyBird: true,
    weather: { tempC: 14, condition: "Cloudy", season: "autumn" },
    pastGallery: [
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80"
    ],
    updates: ["Stage timing changed to 19:30", "Weather alert: carry a light jacket"]
  },
  {
    id: "e2",
    name: "Leribe Street Food Carnival",
    district: "Leribe",
    venue: "Main Street promenade",
    type: "food",
    description: "A district-wide tasting tour with chef demos and family activities.",
    datetime: "2026-04-02T12:00:00",
    price: 0,
    popularity: 88,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
    hasSeating: false,
    premium: false,
    dynamicPricing: false,
    earlyBird: false,
    weather: { tempC: 20, condition: "Sunny", season: "autumn" },
    pastGallery: [],
    updates: ["New vendors added from Butha-Buthe"]
  },
  {
    id: "e3",
    name: "Berea Heritage Dance Night",
    district: "Berea",
    venue: "Heritage amphitheatre",
    type: "cultural",
    description: "Traditional dance, storytelling, and handcrafted art displays.",
    datetime: "2026-04-07T18:00:00",
    price: 120,
    popularity: 78,
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80",
    hasSeating: true,
    premium: false,
    dynamicPricing: false,
    earlyBird: true,
    weather: { tempC: 12, condition: "Windy", season: "autumn" },
    pastGallery: [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80"
    ],
    updates: ["Parking guidance updated for Zone C"]
  },
  {
    id: "e4",
    name: "Mokhotlong Peak Trail Run",
    district: "Mokhotlong",
    venue: "Highland trail base camp",
    type: "sports",
    description: "Competitive and amateur trail categories through highland routes.",
    datetime: "2026-03-31T07:00:00",
    price: 350,
    popularity: 95,
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80",
    hasSeating: false,
    premium: true,
    dynamicPricing: true,
    earlyBird: false,
    weather: { tempC: 9, condition: "Rain", season: "autumn" },
    pastGallery: [],
    updates: ["Weather alert: wet terrain expected"]
  },
  {
    id: "e5",
    name: "Quthing River Lanterns",
    district: "Quthing",
    venue: "Riverside lantern deck",
    type: "cultural",
    description: "Floating lanterns, choral bridges, and night markets along the river bend.",
    datetime: "2026-04-11T20:00:00",
    price: 60,
    popularity: 81,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
    hasSeating: false,
    premium: false,
    dynamicPricing: false,
    earlyBird: false,
    weather: { tempC: 11, condition: "Clear", season: "autumn" },
    pastGallery: [],
    updates: ["New riverside viewing zone opened"]
  }
];

const AUTH_STORAGE_KEY = "kq_events_session_v1";
const SECTION_PREVIEW = 2;

function loadSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw);
    if (o && typeof o.email === "string" && typeof o.name === "string") return o;
  } catch {
    /* ignore */
  }
  return null;
}

function saveSession(session) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

function clearSessionStore() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

function getCheckoutJsPdf() {
  const j = window.jspdf;
  if (!j || !j.jsPDF) return null;
  return j.jsPDF;
}

const state = {
  filters: {
    district: "all",
    dateRange: "upcoming",
    type: "all",
    price: "all",
    sort: "popular",
    search: "",
    pickedDate: null
  },
  calendarView: {
    year: new Date().getFullYear(),
    month: new Date().getMonth()
  },
  ui: {
    upcomingExpanded: false,
    weekExpanded: false
  },
  interactions: {
    rsvps: [],
    tickets: [],
    selectedSeatsByEvent: {}
  },
  modal: {
    eventId: null,
    galleryIndex: 0
  },
  auth: {
    pendingReason: "",
    afterLogin: null
  },
  checkout: {
    attendee: null
  }
};

let els = {};

function cacheElements() {
  els = {
    districtFilter: document.getElementById("districtFilter"),
    dateFilter: document.getElementById("dateFilter"),
    eventTypeFilter: document.getElementById("eventTypeFilter"),
    priceFilter: document.getElementById("priceFilter"),
    sortFilter: document.getElementById("sortFilter"),
    searchInput: document.getElementById("searchInput"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),
    filtersToggleBtn: document.getElementById("filtersToggleBtn"),
    filtersPanel: document.getElementById("filtersPanel"),
    resultCount: document.getElementById("resultCount"),
    eventsGrid: document.getElementById("eventsGrid"),
    emptyState: document.getElementById("emptyState"),
    eventCardTemplate: document.getElementById("eventCardTemplate"),
    recommendationsList: document.getElementById("recommendationsList"),
    loyaltyStatus: document.getElementById("loyaltyStatus"),
    liveUpdateFeed: document.getElementById("liveUpdateFeed"),
    upcomingGrid: document.getElementById("upcomingGrid"),
    upcomingSeeMoreBtn: document.getElementById("upcomingSeeMoreBtn"),
    weekGrid: document.getElementById("weekGrid"),
    weekSeeMoreBtn: document.getElementById("weekSeeMoreBtn"),
    attendanceGallery: document.getElementById("attendanceGallery"),
    eventModal: document.getElementById("eventModal"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    modalTitle: document.getElementById("modalTitle"),
    modalMeta: document.getElementById("modalMeta"),
    modalImage: document.getElementById("modalImage"),
    modalDescription: document.getElementById("modalDescription"),
    weatherText: document.getElementById("weatherText"),
    outfitText: document.getElementById("outfitText"),
    seatSelectionWrap: document.getElementById("seatSelectionWrap"),
    seatMap: document.getElementById("seatMap"),
    pastGalleryWrap: document.getElementById("pastGalleryWrap"),
    galleryImage: document.getElementById("galleryImage"),
    galleryPrevBtn: document.getElementById("galleryPrevBtn"),
    galleryNextBtn: document.getElementById("galleryNextBtn"),
    attendeeFullName: document.getElementById("attendeeFullName"),
    attendeePhone: document.getElementById("attendeePhone"),
    attendeeEmail: document.getElementById("attendeeEmail"),
    attendeeNotes: document.getElementById("attendeeNotes"),
    loginGateHint: document.getElementById("loginGateHint"),
    ticketPriceLine: document.getElementById("ticketPriceLine"),
    ticketSuccessPanel: document.getElementById("ticketSuccessPanel"),
    ticketSuccessDetail: document.getElementById("ticketSuccessDetail"),
    downloadPdfTicketBtn: document.getElementById("downloadPdfTicketBtn"),
    rsvpFreeBtn: document.getElementById("rsvpFreeBtn"),
    rsvpTentativeBtn: document.getElementById("rsvpTentativeBtn"),
    buyTicketBtn: document.getElementById("buyTicketBtn"),
    downloadTicketLink: document.getElementById("downloadTicketLink"),
    attendanceStatus: document.getElementById("attendanceStatus"),
    arPreviewBtn: document.getElementById("arPreviewBtn"),
    shareEventBtn: document.getElementById("shareEventBtn"),
    sharePhotoBtn: document.getElementById("sharePhotoBtn"),
    ratingInput: document.getElementById("ratingInput"),
    submitRatingBtn: document.getElementById("submitRatingBtn"),
    nextSuggestionText: document.getElementById("nextSuggestionText"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    contrastToggleBtn: document.getElementById("contrastToggleBtn"),
    fontSizeToggleBtn: document.getElementById("fontSizeToggleBtn"),
    ticketQr: document.getElementById("ticketQr"),
    calendarGrid: document.getElementById("calendarGrid"),
    calendarMonthTitle: document.getElementById("calendarMonthTitle"),
    calendarPrevBtn: document.getElementById("calendarPrevBtn"),
    calendarNextBtn: document.getElementById("calendarNextBtn"),
    calendarClearBtn: document.getElementById("calendarClearBtn"),
    calendarSelectionLive: document.getElementById("calendarSelectionLive"),
    heroAuthBtn: document.getElementById("heroAuthBtn"),
    heroAuthLabel: document.getElementById("heroAuthLabel"),
    heroUserChip: document.getElementById("heroUserChip"),
    heroUserName: document.getElementById("heroUserName"),
    heroSignOutBtn: document.getElementById("heroSignOutBtn"),
    authModal: document.getElementById("authModal"),
    authModalReason: document.getElementById("authModalReason"),
    closeAuthModalBtn: document.getElementById("closeAuthModalBtn"),
    authForm: document.getElementById("authForm"),
    authDisplayName: document.getElementById("authDisplayName"),
    authEmail: document.getElementById("authEmail"),
    authPassword: document.getElementById("authPassword"),
    paymentModal: document.getElementById("paymentModal"),
    closePaymentModalBtn: document.getElementById("closePaymentModalBtn"),
    paymentSummary: document.getElementById("paymentSummary"),
    paymentForm: document.getElementById("paymentForm"),
    payCardName: document.getElementById("payCardName"),
    payCardNumber: document.getElementById("payCardNumber"),
    payCardExpiry: document.getElementById("payCardExpiry"),
    payCardCvc: document.getElementById("payCardCvc"),
    paySubmitBtn: document.getElementById("paySubmitBtn"),
    paySubmitLabel: document.getElementById("paySubmitLabel"),
    paymentStatus: document.getElementById("paymentStatus")
  };
}

function updateHeroAuthUI() {
  const s = loadSession();
  if (!els.heroAuthBtn || !els.heroUserChip) return;
  if (s) {
    els.heroAuthBtn.hidden = true;
    els.heroUserChip.hidden = false;
    if (els.heroUserName) els.heroUserName.textContent = s.name;
  } else {
    els.heroAuthBtn.hidden = false;
    els.heroUserChip.hidden = true;
    if (els.heroAuthLabel) els.heroAuthLabel.textContent = "Sign in";
  }
  updateLoginGateHint();
}

function updateLoginGateHint() {
  if (!els.loginGateHint) return;
  els.loginGateHint.textContent = loadSession()
    ? "You’re signed in — complete your details below."
    : "Sign in from the hero (top left) to RSVP or purchase tickets.";
}

function isLoggedIn() {
  return Boolean(loadSession());
}

function openAuthModal(reasonText, afterLogin) {
  if (!els.authModal) return;
  state.auth.pendingReason = reasonText || "";
  state.auth.afterLogin = typeof afterLogin === "function" ? afterLogin : null;
  if (els.authModalReason) els.authModalReason.textContent = reasonText || "Sign in to RSVP and unlock ticket checkout.";
  const s = loadSession();
  if (els.authDisplayName && s) els.authDisplayName.value = s.name;
  if (els.authEmail && s) els.authEmail.value = s.email;
  els.authModal.classList.add("show");
  els.authModal.setAttribute("aria-hidden", "false");
  if (!s && els.authDisplayName) els.authDisplayName.focus();
}

function closeAuthModal() {
  if (!els.authModal) return;
  els.authModal.classList.remove("show");
  els.authModal.setAttribute("aria-hidden", "true");
  state.auth.afterLogin = null;
}

function requireAuth(reason, next) {
  if (isLoggedIn()) {
    next();
    return;
  }
  openAuthModal(reason, next);
}

function syncAttendeeFromSession() {
  const s = loadSession();
  if (!s) return;
  if (els.attendeeFullName && !els.attendeeFullName.value.trim()) els.attendeeFullName.value = s.name;
  if (els.attendeeEmail && !els.attendeeEmail.value.trim()) els.attendeeEmail.value = s.email;
}

function validateAttendeeForm() {
  const name = els.attendeeFullName?.value.trim() || "";
  const email = els.attendeeEmail?.value.trim() || "";
  const phone = els.attendeePhone?.value.trim() || "";
  if (!name) return { ok: false, msg: "Please enter your full name." };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, msg: "Enter a valid email address." };
  if (!phone) return { ok: false, msg: "Add a phone number so we can reach you at the gate." };
  return {
    ok: true,
    payload: {
      fullName: name,
      email,
      phone,
      notes: els.attendeeNotes?.value.trim() || ""
    }
  };
}

function resetTicketSuccessUI() {
  if (els.ticketSuccessPanel) els.ticketSuccessPanel.hidden = true;
  if (els.downloadTicketLink) els.downloadTicketLink.removeAttribute("href");
  if (els.buyTicketBtn) els.buyTicketBtn.hidden = false;
}

function formatMoney(n) {
  if (n === 0) return "Free";
  return `M${n}`;
}

function openPaymentModal(event, attendee) {
  if (!els.paymentModal || !els.paymentSummary) return;
  state.checkout.attendee = attendee;
  const seats = state.interactions.selectedSeatsByEvent[event.id] || [];
  els.paymentSummary.innerHTML = `
    <p class="payment-summary__event">${event.name}</p>
    <div class="payment-summary__row"><span>When</span><span>${formatDateTime(event.datetime)}</span></div>
    <div class="payment-summary__row"><span>Where</span><span>${event.venue || event.district}</span></div>
    <div class="payment-summary__row"><span>Guest</span><span>${attendee.fullName}</span></div>
    ${seats.length ? `<div class="payment-summary__row"><span>Seats</span><span>${seats.map((x) => `S${x}`).join(", ")}</span></div>` : ""}
    <div class="payment-summary__total">
      <span>Total due</span>
      <span>${formatMoney(event.price)}</span>
    </div>
  `;
  if (els.paymentForm) els.paymentForm.reset();
  if (els.paymentStatus) {
    els.paymentStatus.textContent = "";
    els.paymentStatus.classList.remove("is-ok", "is-busy");
  }
  if (els.paySubmitLabel) els.paySubmitLabel.textContent = `Pay ${formatMoney(event.price)}`;
  els.paymentModal.classList.add("show");
  els.paymentModal.setAttribute("aria-hidden", "false");
}

function closePaymentModal() {
  if (!els.paymentModal) return;
  els.paymentModal.classList.remove("show");
  els.paymentModal.setAttribute("aria-hidden", "true");
  state.checkout.attendee = null;
}

function bindAuthChrome() {
  els.heroAuthBtn?.addEventListener("click", () => openAuthModal("Sign in to RSVP and purchase tickets."));
  els.heroSignOutBtn?.addEventListener("click", () => {
    clearSessionStore();
    updateHeroAuthUI();
    if (els.attendanceStatus) els.attendanceStatus.textContent = "Signed out.";
  });

  els.closeAuthModalBtn?.addEventListener("click", closeAuthModal);
  els.authModal?.addEventListener("click", (e) => {
    if (e.target === els.authModal) closeAuthModal();
  });

  els.authForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = els.authDisplayName?.value.trim() || "";
    const email = els.authEmail?.value.trim() || "";
    const pass = els.authPassword?.value || "";
    if (!name || !email || !pass) return;
    saveSession({ name, email });
    els.authPassword.value = "";
    updateHeroAuthUI();
    syncAttendeeFromSession();
    closeAuthModal();
    const cb = state.auth.afterLogin;
    state.auth.afterLogin = null;
    if (cb) cb();
    else if (els.attendanceStatus) els.attendanceStatus.textContent = "Welcome — you can RSVP or continue to payment.";
  });
}

function bindPaymentModal() {
  els.closePaymentModalBtn?.addEventListener("click", () => {
    closePaymentModal();
    if (els.paymentStatus) els.paymentStatus.textContent = "";
  });
  els.paymentModal?.addEventListener("click", (e) => {
    if (e.target === els.paymentModal) closePaymentModal();
  });

  els.paymentForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const event = selectedEvent();
    const attendee = state.checkout.attendee;
    if (!event || !attendee) return;
    if (els.paymentStatus) {
      els.paymentStatus.textContent = "Processing secure payment…";
      els.paymentStatus.classList.add("is-busy");
      els.paymentStatus.classList.remove("is-ok");
    }
    if (els.paySubmitBtn) els.paySubmitBtn.disabled = true;

    window.setTimeout(() => {
      if (els.paymentStatus) {
        els.paymentStatus.textContent = "Payment received — issuing your pass.";
        els.paymentStatus.classList.remove("is-busy");
        els.paymentStatus.classList.add("is-ok");
      }
      const holderSnap = state.checkout.attendee || attendee;
      closePaymentModal();
      if (els.paySubmitBtn) els.paySubmitBtn.disabled = false;
      finalizeTicketIssue(event, holderSnap).catch((err) => console.error("[ticket]", err));
    }, 1600);
  });
}

const api = {
  sendRsvpEmail(payload) {
    return new Promise((resolve) => {
      console.info("[mock-api] sendRsvpEmail", payload);
      setTimeout(resolve, 350);
    });
  },
  scheduleReminders(payload) {
    return new Promise((resolve) => {
      console.info("[mock-api] scheduleReminders", payload);
      setTimeout(resolve, 300);
    });
  },
  recordTicketPurchase(payload) {
    return new Promise((resolve) => {
      console.info("[mock-api] recordTicketPurchase", payload);
      setTimeout(resolve, 450);
    });
  },
  recordRating(payload) {
    return new Promise((resolve) => {
      console.info("[mock-api] recordRating", payload);
      setTimeout(resolve, 250);
    });
  }
};

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function localDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function initialCalendarView() {
  const sorted = [...eventData].sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
  if (!sorted.length) {
    const n = new Date();
    return { year: n.getFullYear(), month: n.getMonth() };
  }
  const now = new Date();
  const nowKey = localDateKey(now);
  const touchesToday = eventData.some((e) => localDateKey(new Date(e.datetime)) === nowKey);
  if (touchesToday) {
    return { year: now.getFullYear(), month: now.getMonth() };
  }
  const d0 = new Date(sorted[0].datetime);
  return { year: d0.getFullYear(), month: d0.getMonth() };
}

function eventCountByLocalDate() {
  const map = new Map();
  eventData.forEach((e) => {
    const k = localDateKey(new Date(e.datetime));
    map.set(k, (map.get(k) || 0) + 1);
  });
  return map;
}

function uniqueDistricts() {
  return [...new Set(eventData.map((e) => e.district))].sort();
}

function isToday(date) {
  const now = new Date();
  return date.toDateString() === now.toDateString();
}

function isThisWeek(date) {
  const now = new Date();
  const day = now.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const weekStart = new Date(now);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(now.getDate() + diffToMonday);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 7);
  return date >= weekStart && date < weekEnd;
}

function getUpcomingEvents() {
  const t = startOfToday();
  return [...eventData]
    .filter((e) => new Date(e.datetime) >= t)
    .sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
}

function getThisWeekEvents() {
  return [...eventData]
    .filter((e) => isThisWeek(new Date(e.datetime)))
    .sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
}

function getPriceBucket(price) {
  if (price === 0) return "free";
  if (price <= 200) return "budget";
  if (price <= 500) return "mid";
  return "premium";
}

function recommendedScore(event) {
  const previousRsvps = state.interactions.rsvps;
  const likedTypeCount = previousRsvps.filter((r) => r.type === event.type).length;
  return event.popularity + likedTypeCount * 15;
}

function filteredEvents() {
  const now = new Date();
  return eventData
    .filter((event) => {
      const eventDate = new Date(event.datetime);
      if (state.filters.district !== "all" && event.district !== state.filters.district) return false;
      if (state.filters.type !== "all" && event.type !== state.filters.type) return false;
      if (state.filters.price !== "all" && getPriceBucket(event.price) !== state.filters.price) return false;
      if (state.filters.search && !`${event.name} ${event.description}`.toLowerCase().includes(state.filters.search.toLowerCase())) return false;

      if (state.filters.pickedDate) {
        return localDateKey(eventDate) === state.filters.pickedDate;
      }

      if (state.filters.dateRange === "today" && !isToday(eventDate)) return false;
      if (state.filters.dateRange === "week" && !isThisWeek(eventDate)) return false;
      if (state.filters.dateRange === "upcoming" && eventDate < now && !isToday(eventDate)) return false;
      return true;
    })
    .sort((a, b) => {
      if (state.filters.sort === "latest") return new Date(b.datetime) - new Date(a.datetime);
      if (state.filters.sort === "recommended") return recommendedScore(b) - recommendedScore(a);
      return b.popularity - a.popularity;
    });
}

function formatDateTime(iso) {
  return new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

function priceLabel(event) {
  if (event.price === 0) return "Free";
  return `M${event.price}`;
}

function dynamicTag(event) {
  const tags = [];
  if (event.earlyBird) tags.push("Early-Bird");
  if (event.dynamicPricing) tags.push("Dynamic Pricing");
  if (event.premium) tags.push("Premium");
  return tags;
}

function weatherOutfitSuggestion(weather) {
  const lower = weather.condition.toLowerCase();
  if (lower.includes("rain")) return "Bring a waterproof jacket and sturdy shoes.";
  if (weather.tempC <= 10) return "Wear a warm coat, layered knitwear, and boots.";
  if (weather.tempC <= 17) return "A light jacket and comfortable long sleeves are recommended.";
  return "Light breathable clothing and a hat should work well.";
}

function createEventCard(event) {
  const card = els.eventCardTemplate.content.firstElementChild.cloneNode(true);
  card.dataset.eventId = event.id;
  card.querySelector(".event-image").src = event.image;
  card.querySelector(".event-image").alt = `${event.name} image`;
  card.querySelector(".event-title").textContent = event.name;
  card.querySelector(".event-description").textContent = event.description;
  card.querySelector(".event-datetime").textContent = `${formatDateTime(event.datetime)} · ${event.district}`;

  const tagWrap = card.querySelector(".meta-tags");
  tagWrap.innerHTML = "";
  const tags = [event.type, priceLabel(event), ...dynamicTag(event)];
  tags.forEach((t) => {
    const span = document.createElement("span");
    span.className = "meta-tag";
    span.textContent = t;
    tagWrap.appendChild(span);
  });

  card.querySelector(".card-rsvp-btn").addEventListener("click", (ev) => {
    ev.stopPropagation();
    requireAuth("Sign in to RSVP for this gathering.", () => {
      openModal(event.id);
      if (els.attendanceStatus) els.attendanceStatus.textContent = "Complete your details, then choose RSVP.";
    });
  });

  card.querySelector(".card-ticket-btn").addEventListener("click", (ev) => {
    ev.stopPropagation();
    requireAuth("Sign in to purchase tickets.", () => {
      openModal(event.id);
      if (els.attendanceStatus) els.attendanceStatus.textContent = "Fill in your details, then continue to checkout.";
    });
  });

  card.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    openModal(event.id);
  });

  return card;
}

function createGalleryCell(event) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "gallery-cell";
  btn.dataset.eventId = event.id;

  const img = document.createElement("img");
  img.src = event.image;
  img.alt = "";

  const veil = document.createElement("span");
  veil.className = "gallery-cell__veil";
  veil.setAttribute("aria-hidden", "true");

  const badge = document.createElement("span");
  badge.className = "gallery-cell__badge";
  badge.textContent = `${event.popularity}% interest`;

  const title = document.createElement("span");
  title.className = "gallery-cell__title";
  title.textContent = event.name;

  btn.append(img, veil, badge, title);
  btn.addEventListener("click", () => openModal(event.id));

  return btn;
}

function renderUpcomingSection() {
  if (!els.upcomingGrid) return;
  const all = getUpcomingEvents();
  const limit = state.ui.upcomingExpanded ? all.length : Math.min(SECTION_PREVIEW, all.length);
  els.upcomingGrid.innerHTML = "";
  all.slice(0, limit).forEach((e) => els.upcomingGrid.appendChild(createEventCard(e)));

  const hasMore = all.length > SECTION_PREVIEW;
  if (els.upcomingSeeMoreBtn) {
    els.upcomingSeeMoreBtn.hidden = !hasMore || state.ui.upcomingExpanded;
  }
}

function renderThisWeekSection() {
  if (!els.weekGrid) return;
  const all = getThisWeekEvents();
  const limit = state.ui.weekExpanded ? all.length : Math.min(SECTION_PREVIEW, all.length);
  els.weekGrid.innerHTML = "";
  all.slice(0, limit).forEach((e) => els.weekGrid.appendChild(createEventCard(e)));

  const hasMore = all.length > SECTION_PREVIEW;
  if (els.weekSeeMoreBtn) {
    els.weekSeeMoreBtn.hidden = !hasMore || state.ui.weekExpanded;
  }
}

function renderAttendanceGallery() {
  if (!els.attendanceGallery) return;
  const top = [...eventData].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  els.attendanceGallery.innerHTML = "";
  top.forEach((e) => els.attendanceGallery.appendChild(createGalleryCell(e)));
}

function renderEvents() {
  const list = filteredEvents();
  els.eventsGrid.innerHTML = "";
  list.forEach((event) => els.eventsGrid.appendChild(createEventCard(event)));
  const base = `${list.length} gathering${list.length === 1 ? "" : "s"} in the full list`;
  if (state.filters.pickedDate) {
    const human = new Date(`${state.filters.pickedDate}T12:00:00`).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
    els.resultCount.textContent = `${base} · filtered to ${human}`;
  } else {
    els.resultCount.textContent = base;
  }
  els.emptyState.hidden = list.length > 0;
  updateCalendarFilterHint();
}

function updateCalendarFilterHint() {
  if (!els.calendarSelectionLive) return;
  if (state.filters.pickedDate) {
    const d = new Date(`${state.filters.pickedDate}T12:00:00`);
    els.calendarSelectionLive.textContent = `Neon calendar: showing ${d.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric"
    })}.`;
  } else {
    els.calendarSelectionLive.textContent = "";
  }
}

function renderCalendar() {
  if (!els.calendarGrid || !els.calendarMonthTitle) return;

  const { year, month } = state.calendarView;
  const first = new Date(year, month, 1);
  const pad = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayKey = localDateKey(new Date());
  const counts = eventCountByLocalDate();

  els.calendarMonthTitle.textContent = `${first.toLocaleString(undefined, { month: "long" }).toLowerCase()} ${year}`;

  els.calendarGrid.innerHTML = "";
  els.calendarGrid.setAttribute("aria-label", `Days in ${first.toLocaleString(undefined, { month: "long", year: "numeric" })}`);

  for (let i = 0; i < pad; i += 1) {
    const ph = document.createElement("span");
    ph.className = "neon-cal__pad";
    ph.setAttribute("aria-hidden", "true");
    els.calendarGrid.appendChild(ph);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const cellDate = new Date(year, month, day);
    const key = localDateKey(cellDate);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "neon-cal__day";
    btn.setAttribute("aria-label", `Filter events on ${cellDate.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}`);
    const col = (pad + day - 1) % 7;
    btn.style.setProperty("--nc-x", String(Math.round((col / 6) * 100)));

    const num = document.createElement("span");
    num.className = "neon-cal__day-num";
    num.textContent = String(day).padStart(2, "0");
    btn.appendChild(num);

    if (counts.has(key)) btn.classList.add("has-events");
    if (key === todayKey) btn.classList.add("is-today");
    if (key === state.filters.pickedDate) btn.classList.add("is-selected");
    if (day === daysInMonth) btn.classList.add("is-eom");

    btn.addEventListener("click", () => {
      if (state.filters.pickedDate === key) {
        state.filters.pickedDate = null;
      } else {
        state.filters.pickedDate = key;
        state.filters.dateRange = "all";
        if (els.dateFilter) els.dateFilter.value = "all";
      }
      renderCalendar();
      renderEvents();
      const browse = document.getElementById("browse-all");
      if (state.filters.pickedDate && browse) {
        browse.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    els.calendarGrid.appendChild(btn);
  }
}

function bindCalendarNav() {
  if (els.calendarPrevBtn) {
    els.calendarPrevBtn.addEventListener("click", () => {
      state.calendarView.month -= 1;
      if (state.calendarView.month < 0) {
        state.calendarView.month = 11;
        state.calendarView.year -= 1;
      }
      renderCalendar();
    });
  }
  if (els.calendarNextBtn) {
    els.calendarNextBtn.addEventListener("click", () => {
      state.calendarView.month += 1;
      if (state.calendarView.month > 11) {
        state.calendarView.month = 0;
        state.calendarView.year += 1;
      }
      renderCalendar();
    });
  }
  if (els.calendarClearBtn) {
    els.calendarClearBtn.addEventListener("click", () => {
      state.filters.pickedDate = null;
      renderCalendar();
      renderEvents();
    });
  }
}

function renderPersonalizedBlocks() {
  const recommended = [...eventData].sort((a, b) => recommendedScore(b) - recommendedScore(a)).slice(0, 4);
  els.recommendationsList.innerHTML = "";
  recommended.forEach((event) => {
    const li = document.createElement("li");
    li.textContent = `${event.name} (${event.type})`;
    els.recommendationsList.appendChild(li);
  });

  const confirmed = state.interactions.tickets.length;
  const badges =
    confirmed >= 10 ? "Platinum Pathfinder" : confirmed >= 5 ? "Gold Explorer" : confirmed >= 2 ? "Silver Wanderer" : "New Adventurer";
  els.loyaltyStatus.textContent = `${confirmed} confirmed attendances · Badge: ${badges}`;

  const feedItems = eventData.flatMap((e) => e.updates.map((u) => `${e.name}: ${u}`)).slice(0, 5);
  els.liveUpdateFeed.innerHTML = "";
  feedItems.forEach((text) => {
    const div = document.createElement("div");
    div.className = "feed-item";
    div.textContent = text;
    els.liveUpdateFeed.appendChild(div);
  });
}

function selectedEvent() {
  return eventData.find((e) => e.id === state.modal.eventId);
}

function renderSeatMap(event) {
  els.seatMap.innerHTML = "";
  const selected = state.interactions.selectedSeatsByEvent[event.id] || [];
  for (let i = 1; i <= 32; i += 1) {
    const seat = document.createElement("button");
    seat.type = "button";
    seat.className = "seat";
    seat.textContent = `S${i}`;
    const taken = i % 7 === 0;
    if (taken) seat.classList.add("taken");
    if (selected.includes(i)) seat.classList.add("selected");
    seat.addEventListener("click", () => {
      if (taken) return;
      const current = new Set(state.interactions.selectedSeatsByEvent[event.id] || []);
      if (current.has(i)) current.delete(i);
      else current.add(i);
      state.interactions.selectedSeatsByEvent[event.id] = [...current].sort((a, b) => a - b);
      renderSeatMap(event);
    });
    els.seatMap.appendChild(seat);
  }
}

function renderGallery(event) {
  if (!event.pastGallery.length) {
    els.pastGalleryWrap.hidden = true;
    return;
  }
  els.pastGalleryWrap.hidden = false;
  const index = state.modal.galleryIndex % event.pastGallery.length;
  const safeIndex = index < 0 ? event.pastGallery.length - 1 : index;
  state.modal.galleryIndex = safeIndex;
  els.galleryImage.src = event.pastGallery[safeIndex];
}

function openModal(eventId) {
  state.modal.eventId = eventId;
  state.modal.galleryIndex = 0;
  const event = selectedEvent();
  if (!event) return;
  els.modalTitle.textContent = event.name;
  els.modalMeta.textContent = `${formatDateTime(event.datetime)} · ${event.district} · ${event.type}`;
  els.modalImage.src = event.image;
  els.modalImage.alt = event.name;
  els.modalDescription.textContent = event.description;
  els.weatherText.textContent = `Forecast: ${event.weather.condition}, ${event.weather.tempC}°C`;
  els.outfitText.textContent = `Suggested outfit: ${weatherOutfitSuggestion(event.weather)}`;
  els.nextSuggestionText.textContent = `Next recommendation: ${nextEventSuggestion(event.id)}`;

  els.seatSelectionWrap.hidden = !event.hasSeating;
  if (event.hasSeating) renderSeatMap(event);
  renderGallery(event);

  resetTicketSuccessUI();
  els.attendanceStatus.textContent = "";
  clearTicketQr();
  syncAttendeeFromSession();
  updateLoginGateHint();

  if (els.ticketPriceLine) {
    els.ticketPriceLine.textContent =
      event.price > 0
        ? `Admission ${formatMoney(event.price)} · you’ll complete secure checkout next.`
        : "This gathering is free — we’ll confirm your pass instantly after you submit.";
  }

  if (els.buyTicketBtn) {
    els.buyTicketBtn.textContent = event.price > 0 ? "Continue to payment" : "Issue my free pass";
  }

  els.eventModal.classList.add("show");
  els.eventModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  els.eventModal.classList.remove("show");
  els.eventModal.setAttribute("aria-hidden", "true");
}

function nextEventSuggestion(currentEventId) {
  const list = filteredEvents().filter((e) => e.id !== currentEventId);
  return list.length ? list[0].name : "No nearby suggestions right now.";
}

function queueRsvpEmail({ email, eventName, mode }) {
  api.sendRsvpEmail({ email, eventName, mode }).catch((err) => {
    console.error("[rsvp-email] failed (mock)", err);
  });
}

function queueReminderNotifications({ email, eventId }) {
  api.scheduleReminders({ email, eventId }).catch((err) => {
    console.error("[reminders] failed (mock)", err);
  });
}

function rsvp(mode) {
  const event = selectedEvent();
  if (!event) return;
  requireAuth("Sign in to RSVP.", () => {
    const check = validateAttendeeForm();
    if (!check.ok) {
      els.attendanceStatus.textContent = check.msg;
      return;
    }
    const { fullName, email, phone, notes } = check.payload;
    state.interactions.rsvps.push({
      eventId: event.id,
      type: event.type,
      mode,
      email,
      fullName,
      phone,
      notes,
      ts: Date.now()
    });
    queueRsvpEmail({ email, eventName: event.name, mode, fullName, phone, notes });
    queueReminderNotifications({ email, eventId: event.id });
    els.attendanceStatus.textContent =
      mode === "free"
        ? `You’re confirmed for ${event.name}. We’ve queued your confirmation email.`
        : `Tentative hold saved — we’ll nudge you before the date.`;
    renderPersonalizedBlocks();
  });
}

function drawQrToDataUrl(text, size = 200) {
  return new Promise((resolve) => {
    const holder = document.createElement("div");
    holder.style.position = "fixed";
    holder.style.left = "-9999px";
    holder.style.top = "0";
    document.body.appendChild(holder);
    if (typeof QRCode === "undefined") {
      document.body.removeChild(holder);
      resolve(null);
      return;
    }
    const qr = new QRCode(holder, {
      text,
      width: size,
      height: size,
      correctLevel: QRCode.CorrectLevel.H
    });
    window.requestAnimationFrame(() => {
      const canv = holder.querySelector("canvas");
      const imgEl = holder.querySelector("img");
      let url = null;
      if (canv) url = canv.toDataURL("image/png");
      else if (imgEl && imgEl.src) url = imgEl.src;
      document.body.removeChild(holder);
      resolve(url);
    });
  });
}

function buildTicketCanvasSync(event, ticketId, holder, qrDataUrl) {
  const W = 920;
  const H = 520;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#0a0e1a");
  g.addColorStop(0.45, "#12182e");
  g.addColorStop(1, "#1a1030");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(232, 212, 168, 0.55)";
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.fillStyle = "rgba(148, 255, 233, 0.12)";
  ctx.fillRect(32, 32, 6, H - 64);

  const brandGrad = ctx.createLinearGradient(48, 0, 320, 0);
  brandGrad.addColorStop(0, "#e8d4a8");
  brandGrad.addColorStop(1, "#94ffe9");
  ctx.fillStyle = brandGrad;
  ctx.font = "italic 600 38px 'Cormorant Garamond', Georgia, serif";
  ctx.fillText("KingdomQuest", 52, 78);

  ctx.fillStyle = "rgba(244, 246, 255, 0.9)";
  ctx.font = "600 11px system-ui, sans-serif";
  ctx.fillText("OFFICIAL DIGITAL PASS", 52, 100);

  ctx.fillStyle = "#f4f6ff";
  ctx.font = "600 26px system-ui, sans-serif";
  const title = event.name.length > 44 ? `${event.name.slice(0, 42)}…` : event.name;
  ctx.fillText(title, 52, 142);

  ctx.fillStyle = "rgba(168, 176, 200, 0.95)";
  ctx.font = "15px system-ui, sans-serif";
  const seats = state.interactions.selectedSeatsByEvent[event.id] || [];
  const detailLines = [
    `When · ${formatDateTime(event.datetime)}`,
    `Venue · ${event.venue || event.district}`,
    `District · ${event.district} · ${event.type}`,
    `Ticket · ${ticketId}`,
    `${holder.fullName} · ${holder.email}`,
    `Phone · ${holder.phone}`,
    seats.length ? `Seats · ${seats.map((s) => `S${s}`).join(", ")}` : null,
    `Admission · ${formatMoney(event.price)} · CONFIRMED`,
    `Issued · ${new Date().toLocaleString()}`
  ].filter(Boolean);

  let y = 178;
  detailLines.forEach((line) => {
    ctx.fillText(line, 52, y);
    y += 26;
  });

  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  ctx.moveTo(52, 400);
  ctx.lineTo(W - 220, 400);
  ctx.stroke();
  ctx.setLineDash([]);

  if (qrDataUrl) {
    const im = new Image();
    im.src = qrDataUrl;
    /* draw synchronous if already loaded */
    if (im.complete) {
      ctx.fillStyle = "#fff";
      drawRoundedRect(ctx, W - 214, 100, 190, 190, 14);
      ctx.fill();
      ctx.drawImage(im, W - 202, 112, 166, 166);
    }
  }

  return canvas;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

async function composeTicketCanvas(event, ticketId, holder, qrText) {
  const qrDataUrl = await drawQrToDataUrl(qrText, 220);
  const canvas = buildTicketCanvasSync(event, ticketId, holder, null);
  const ctx = canvas.getContext("2d");
  if (qrDataUrl) {
    await new Promise((resolve) => {
      const im = new Image();
      im.onload = () => {
        ctx.fillStyle = "#fff";
        drawRoundedRect(ctx, canvas.width - 214, 100, 190, 190, 14);
        ctx.fill();
        ctx.drawImage(im, canvas.width - 202, 112, 166, 166);
        resolve();
      };
      im.onerror = resolve;
      im.src = qrDataUrl;
    });
  }
  return canvas;
}

function downloadPdfFromCanvas(canvas, filenameBase) {
  const JsPDF = getCheckoutJsPdf();
  if (!JsPDF) {
    if (els.attendanceStatus) els.attendanceStatus.textContent += " PDF library unavailable.";
    return;
  }
  const dataUrl = canvas.toDataURL("image/png");
  const doc = new JsPDF({
    orientation: "landscape",
    unit: "px",
    format: [canvas.width, canvas.height]
  });
  doc.addImage(dataUrl, "PNG", 0, 0, canvas.width, canvas.height, undefined, "FAST");
  doc.save(`${filenameBase}.pdf`);
}

function clearTicketQr() {
  if (!els.ticketQr) return;
  els.ticketQr.innerHTML = "";
}

function renderTicketQr(qrText) {
  if (!els.ticketQr || typeof QRCode === "undefined") return;
  clearTicketQr();
  new QRCode(els.ticketQr, {
    text: qrText,
    width: 160,
    height: 160,
    correctLevel: QRCode.CorrectLevel.M
  });
}

function startTicketPurchase() {
  const event = selectedEvent();
  if (!event) return;

  requireAuth("Sign in to complete ticket purchase.", () => {
    const check = validateAttendeeForm();
    if (!check.ok) {
      els.attendanceStatus.textContent = check.msg;
      return;
    }
    const holder = check.payload;

    if (event.price > 0) {
      openPaymentModal(event, holder);
      return;
    }

    finalizeTicketIssue(event, holder).catch((err) => console.error("[ticket]", err));
  });
}

async function finalizeTicketIssue(event, holder) {
  const ticketId = `KQ-${event.id.toUpperCase()}-${Date.now().toString(36).toUpperCase().slice(-8)}`;
  const qrText = JSON.stringify({
    t: ticketId,
    e: event.id,
    g: holder.email,
    n: holder.fullName
  });

  const canvas = await composeTicketCanvas(event, ticketId, holder, qrText);
  const dataUrl = canvas.toDataURL("image/png");

  state.interactions.tickets.push({
    ticketId,
    eventId: event.id,
    email: holder.email,
    fullName: holder.fullName,
    phone: holder.phone,
    notes: holder.notes,
    confirmed: true,
    seats: state.interactions.selectedSeatsByEvent[event.id] || [],
    paid: event.price > 0,
    ts: Date.now()
  });

  api
    .recordTicketPurchase({
      ticketId,
      eventId: event.id,
      email: holder.email,
      fullName: holder.fullName,
      seats: state.interactions.selectedSeatsByEvent[event.id] || []
    })
    .catch((err) => {
      console.error("[ticket-purchase] failed (mock)", err);
    });
  queueReminderNotifications({ email: holder.email, eventId: event.id });

  if (els.buyTicketBtn) els.buyTicketBtn.hidden = true;
  if (els.ticketSuccessPanel) els.ticketSuccessPanel.hidden = false;
  if (els.ticketSuccessDetail) {
    els.ticketSuccessDetail.textContent = `${ticketId} · ${formatDateTime(event.datetime)} · ${event.venue || event.district}`;
  }
  if (els.downloadTicketLink) {
    els.downloadTicketLink.href = dataUrl;
    els.downloadTicketLink.download = `kingdomquest-${ticketId}.png`;
  }

  if (els.downloadPdfTicketBtn) {
    els.downloadPdfTicketBtn.onclick = () => {
      downloadPdfFromCanvas(canvas, `kingdomquest-${ticketId}`);
    };
  }

  clearTicketQr();
  renderTicketQr(qrText);
  els.attendanceStatus.textContent =
    event.price > 0
      ? `Payment received — your pass is ready. Ticket ${ticketId}`
      : `Your complimentary pass is ready. Ticket ${ticketId}`;
  renderPersonalizedBlocks();
}

function submitRating() {
  const event = selectedEvent();
  if (!event) return;
  const rating = Number(els.ratingInput.value);
  api.recordRating({ eventId: event.id, rating }).catch((err) => {
    console.error("[rating] failed (mock)", err);
  });
  els.nextSuggestionText.textContent = `Thanks for rating ${rating}/5. Next pick: ${nextEventSuggestion(event.id)}`;
}

function setFiltersToggleLabel(open) {
  const label = els.filtersToggleBtn && els.filtersToggleBtn.querySelector(".filters-toggle-text");
  if (label) label.textContent = open ? "Hide filters" : "Show filters";
}

function bindFiltersPanel() {
  if (!els.filtersToggleBtn || !els.filtersPanel) return;

  els.filtersToggleBtn.addEventListener("click", () => {
    const willShow = els.filtersPanel.hidden;
    els.filtersPanel.hidden = !willShow;
    els.filtersToggleBtn.setAttribute("aria-expanded", String(willShow));
    setFiltersToggleLabel(willShow);
  });
}

function bindSeeMore() {
  if (els.upcomingSeeMoreBtn) {
    els.upcomingSeeMoreBtn.addEventListener("click", () => {
      state.ui.upcomingExpanded = true;
      renderUpcomingSection();
    });
  }
  if (els.weekSeeMoreBtn) {
    els.weekSeeMoreBtn.addEventListener("click", () => {
      state.ui.weekExpanded = true;
      renderThisWeekSection();
    });
  }
}

function bindTypeExplorer() {
  document.querySelectorAll(".type-card[data-filter-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.filterType;
      state.filters.type = type;
      if (els.eventTypeFilter) els.eventTypeFilter.value = type;
      renderEvents();
      const browse = document.getElementById("browse-all");
      if (browse) browse.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function bindHeroParallax() {
  const hero = document.getElementById("heroImmersive");
  if (!hero) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const layers = hero.querySelectorAll(".hero-immersive__parallax");

  function update() {
    const scrollY = window.scrollY || window.pageYOffset;
    const heroTop = hero.offsetTop;
    const scrolled = Math.max(0, scrollY - heroTop);

    layers.forEach((el) => {
      const factor = parseFloat(el.getAttribute("data-parallax") || "0.2", 10);
      const y = scrolled * factor * 0.35;
      if (el.classList.contains("hero-immersive__media")) {
        el.style.transform = `translate3d(0, ${y}px, 0) scale(1.09)`;
      } else {
        el.style.transform = `translate3d(0, ${y}px, 0)`;
      }
    });
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          update();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

function bindFilters() {
  els.districtFilter.addEventListener("change", (e) => {
    state.filters.district = e.target.value;
    renderEvents();
  });
  els.dateFilter.addEventListener("change", (e) => {
    state.filters.dateRange = e.target.value;
    state.filters.pickedDate = null;
    renderCalendar();
    renderEvents();
  });
  els.eventTypeFilter.addEventListener("change", (e) => {
    state.filters.type = e.target.value;
    renderEvents();
  });
  els.priceFilter.addEventListener("change", (e) => {
    state.filters.price = e.target.value;
    renderEvents();
  });
  els.sortFilter.addEventListener("change", (e) => {
    state.filters.sort = e.target.value;
    renderEvents();
  });
  els.searchInput.addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    renderEvents();
  });
  els.clearFiltersBtn.addEventListener("click", () => {
    state.filters = {
      district: "all",
      dateRange: "upcoming",
      type: "all",
      price: "all",
      sort: "popular",
      search: "",
      pickedDate: null
    };
    els.districtFilter.value = state.filters.district;
    els.dateFilter.value = state.filters.dateRange;
    els.eventTypeFilter.value = state.filters.type;
    els.priceFilter.value = state.filters.price;
    els.sortFilter.value = state.filters.sort;
    els.searchInput.value = "";
    renderCalendar();
    renderEvents();
  });
}

function bindModal() {
  els.closeModalBtn.addEventListener("click", closeModal);
  els.eventModal.addEventListener("click", (e) => {
    if (e.target === els.eventModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (els.paymentModal?.classList.contains("show")) {
      closePaymentModal();
      return;
    }
    if (els.authModal?.classList.contains("show")) {
      closeAuthModal();
      return;
    }
    if (els.eventModal.classList.contains("show")) closeModal();
  });

  els.galleryPrevBtn.addEventListener("click", () => {
    const event = selectedEvent();
    if (!event || !event.pastGallery.length) return;
    state.modal.galleryIndex -= 1;
    renderGallery(event);
  });

  els.galleryNextBtn.addEventListener("click", () => {
    const event = selectedEvent();
    if (!event || !event.pastGallery.length) return;
    state.modal.galleryIndex += 1;
    renderGallery(event);
  });

  els.rsvpFreeBtn.addEventListener("click", () => rsvp("free"));
  els.rsvpTentativeBtn.addEventListener("click", () => rsvp("tentative"));
  els.buyTicketBtn.addEventListener("click", startTicketPurchase);
  els.submitRatingBtn.addEventListener("click", submitRating);

  els.shareEventBtn.addEventListener("click", () => {
    const event = selectedEvent();
    if (!event) return;
    console.info("[placeholder] share event", event.id);
    els.attendanceStatus.textContent = "Share flow placeholder triggered.";
  });

  els.sharePhotoBtn.addEventListener("click", () => {
    console.info("[placeholder] share photo");
    els.attendanceStatus.textContent = "Photo share placeholder triggered.";
  });

  els.arPreviewBtn.addEventListener("click", () => {
    const event = selectedEvent();
    if (!event) return;
    els.attendanceStatus.textContent = event.premium
      ? "AR preview placeholder launched for premium event."
      : "AR preview available only for premium events.";
  });
}

function bindAccessibilityToggles() {
  els.themeToggleBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    const label = nextTheme === "dark" ? "Light" : "Dark";
    const txt = els.themeToggleBtn.querySelector(".hero-a11y__txt");
    if (txt) txt.textContent = label;
    els.themeToggleBtn.setAttribute("title", `${label} mode`);
  });

  els.contrastToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
  });

  els.fontSizeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("large-font");
  });
}

function initFiltersUI() {
  uniqueDistricts().forEach((district) => {
    const option = document.createElement("option");
    option.value = district;
    option.textContent = district;
    els.districtFilter.appendChild(option);
  });
}

function init() {
  cacheElements();
  if (!els.eventsGrid || !els.eventCardTemplate) {
    console.warn("[events] Required DOM not found; skipping init.");
    return;
  }

  const cal = initialCalendarView();
  state.calendarView.year = cal.year;
  state.calendarView.month = cal.month;

  initFiltersUI();
  bindFiltersPanel();
  bindSeeMore();
  bindTypeExplorer();
  bindHeroParallax();
  bindFilters();
  bindCalendarNav();
  bindModal();
  bindAccessibilityToggles();
  bindAuthChrome();
  bindPaymentModal();
  updateHeroAuthUI();

  const rootTheme = document.documentElement.dataset.theme;
  if (els.themeToggleBtn) {
    const txt = els.themeToggleBtn.querySelector(".hero-a11y__txt");
    if (txt) txt.textContent = rootTheme === "light" ? "Dark" : "Light";
  }

  renderCalendar();
  renderUpcomingSection();
  renderThisWeekSection();
  renderAttendanceGallery();
  renderEvents();
  renderPersonalizedBlocks();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
