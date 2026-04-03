/* =========================================================
   KingdomQuest Dashboard Interactions
   - Role switch: traveler / owner
   - Tabs: traveler and owner
   - Collapsible itinerary cards
   - Animated charts (Chart.js)
   - Owner listing inline edit via modal
   - Popovers: notifications, profile menu
   - Dark/light mode + reduce motion (persisted)
   ========================================================= */
const API_BASE = 'http://localhost/KingdomQuest-Website/backend/api';

// Function to get auth header
function getAuthHeader() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('kq_token')}`
    };
}

// Check if user is authenticated
function checkAuth() {
    const token = localStorage.getItem('kq_token');
    if (!token) {
        window.location.href = 'auth.html';
        return false;
    }
    return true;
}
(() => {
  "use strict";

  // ---------------------------
  // Data (demo content)
  // ---------------------------
  const traveler = {
    upcoming: [
      { icon: "🧚", title: "Mystwood Glade", sub: "Check-in • Apr 14–17 • Cabin stay", right: "3d" },
      { icon: "🛡️", title: "Citadel Tour", sub: "Tickets • Apr 18 • 2 guests", right: "1w" },
      { icon: "🍯", title: "Honeymarket Food Crawl", sub: "Reservation • Apr 20 • 7:30 PM", right: "9d" },
    ],
    itineraries: [
      {
        id: "it-101",
        title: "Frostpeak Weekend Quest",
        destination: "Frostpeak",
        dateRange: "Apr 14–17, 2026",
        status: "booked",
        note: "Pack layers. Sunrise hike planned for Day 2; reserve snow-shoe gear by noon.",
      },
      {
        id: "it-102",
        title: "Sunspire Coastal Escape",
        destination: "Sunspire",
        dateRange: "May 8–12, 2026",
        status: "upcoming",
        note: "Try the harbor ramen crawl; keep one free evening for a lantern boat ride.",
      },
      {
        id: "it-103",
        title: "Silvermere City Bites",
        destination: "Silvermere",
        dateRange: "Mar 2–4, 2026",
        status: "completed",
        note: "Favorites: Ember & Thyme (tavern plates), Moonmilk Gelato, Spicewright noodles.",
      },
      {
        id: "it-104",
        title: "Dragonfall Day Trip",
        destination: "Dragonfall",
        dateRange: "Jun 1, 2026",
        status: "upcoming",
        note: "Cliffside viewpoints; best light at golden hour. Bring a small tripod.",
      },
      {
        id: "it-105",
        title: "Riverstone Relax Retreat",
        destination: "Riverstone",
        dateRange: "Feb 10–12, 2026",
        status: "completed",
        note: "Spa booked. Next time: add kayak rental and the night market.",
      },
      {
        id: "it-106",
        title: "Skyforge Festival Plan",
        destination: "Skyforge",
        dateRange: "Jul 22–26, 2026",
        status: "booked",
        note: "Festival pass confirmed. Schedule: smithing workshop + fireworks finale.",
      },
    ],
    bookings: [
      { icon: "🏡", title: "Mystwood Cabin", sub: "Apr 14–17 • 2 guests • $680", right: "Confirmed" },
      { icon: "🎟️", title: "Citadel Tour", sub: "Apr 18 • 2 tickets • $58", right: "Reserved" },
      { icon: "🍜", title: "Harbor Ramen", sub: "Apr 20 • 7:30 PM • $75", right: "Booked" },
    ],
    pastTrips: [
      { icon: "🌙", title: "Silvermere Nights", sub: "Mar 2–4 • 3 restaurants • $420", right: "⭐ 4.8" },
      { icon: "🌿", title: "Riverstone Retreat", sub: "Feb 10–12 • Spa & market • $610", right: "⭐ 4.9" },
      { icon: "🏖️", title: "Dunes of Dawn", sub: "Jan 5–9 • Desert camp • $1,072", right: "⭐ 4.7" },
    ],
    cuisines: ["Ramen", "Tavern plates", "Bakeries", "Spicy noodles", "Tea houses", "Seafood", "Gelato", "Grill", "Street snacks"],
    restaurants: [
      { id: "r1", title: "Ember & Thyme", sub: "Silvermere • Tavern plates", starred: true },
      { id: "r2", title: "Harbor Ramen", sub: "Sunspire • Tonkotsu", starred: true },
      { id: "r3", title: "Moonmilk Gelato", sub: "Silvermere • Desserts", starred: true },
      { id: "r4", title: "Spicewright Noodles", sub: "Frostpeak • Chili broth", starred: false },
    ],
    spendByCategory: { labels: ["Stays", "Food", "Experiences", "Transport"], values: [1580, 720, 410, 130] },
    tripStatus: { labels: ["Booked", "Upcoming", "Completed"], values: [2, 2, 2] },
  };

  const owner = {
    notifications: [
      { id: "n1", icon: "🗝️", title: "New booking", sub: "Mystwood Cabin • Apr 21–23 • 2 guests", time: "2m", unread: true },
      { id: "n2", icon: "💬", title: "New message", sub: "Traveler asks about early check-in", time: "18m", unread: true },
      { id: "n3", icon: "⭐", title: "Review alert", sub: "5-star review posted on Sunspire Loft", time: "2h", unread: true },
      { id: "n4", icon: "📣", title: "Views spike", sub: "Dragonfall Tower is trending in search", time: "1d", unread: false },
    ],
    bookingStats: [
      { icon: "📅", title: "Next 7 days", sub: "9 bookings • 2 pending requests", right: "+14%" },
      { icon: "💰", title: "Revenue (30d)", sub: "$7,420 gross • $6,112 net", right: "+9%" },
      { icon: "🧭", title: "Avg stay length", sub: "2.6 nights", right: "Stable" },
    ],
    reviews: [
      { name: "Lina", rating: 5.0, text: "Spotless, cozy, and the sunrise view was legendary. Would book again!" },
      { name: "Orin", rating: 4.8, text: "Great location and quick responses. The welcome basket was a nice touch." },
      { name: "Mira", rating: 4.9, text: "Beautiful details everywhere—felt like living in a storybook." },
    ],
    listings: [
      {
        id: "p1",
        title: "Mystwood Cabin",
        location: "Mystwood • Glade Path",
        rate: 170,
        status: "active",
        instant: true,
        desc: "A lantern-lit cabin tucked between whispering pines. Hot cocoa included.",
        views7d: 620,
        bookings30d: 14,
        rating: 4.9,
      },
      {
        id: "p2",
        title: "Sunspire Loft",
        location: "Sunspire • Harbor District",
        rate: 210,
        status: "active",
        instant: false,
        desc: "Bright loft with sea breeze balconies, two blocks from the ramen pier.",
        views7d: 880,
        bookings30d: 19,
        rating: 4.8,
      },
      {
        id: "p3",
        title: "Dragonfall Tower",
        location: "Dragonfall • Cliffside",
        rate: 260,
        status: "paused",
        instant: true,
        desc: "Dramatic cliff views with a spiral library. Perfect for dramatic journaling.",
        views7d: 360,
        bookings30d: 8,
        rating: 4.7,
      },
    ],
    bookingsTrend: {
      daily: { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], values: [4, 5, 3, 6, 8, 7, 8] },
      weekly: { labels: ["W1", "W2", "W3", "W4"], values: [26, 29, 31, 41] },
      monthly: { labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"], values: [92, 108, 116, 121, 134, 149] },
    },
    ratingsBreakdown: { labels: ["5★", "4★", "3★", "2★", "1★"], values: [72, 18, 6, 3, 1] },
    viewsVsBookings: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
      views: [1300, 1580, 1720, 1860],
      bookings: [24, 28, 32, 41],
    },
    conversionPercent: 2.2, // bookings / views (approx)
  };

  // ---------------------------
  // DOM helpers
  // ---------------------------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function formatMoney(n) {
    const x = Number(n || 0);
    return x.toLocaleString(undefined, { maximumFractionDigits: 0 });
  }

  function safeFocus(el) {
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch {
      el.focus();
    }
  }

  // ---------------------------
  // Persisted settings
  // ---------------------------
  const STORAGE = {
    theme: "kq_theme",
    role: "kq_role",
    reduceMotion: "kq_reduce_motion",
  };

  function getThemePreferred() {
    const saved = localStorage.getItem(STORAGE.theme);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE.theme, theme);
    // Keep modal toggle in sync
    const modalToggle = $("#modalThemeToggle");
    if (modalToggle) modalToggle.checked = theme === "dark";
  }

  function getReduceMotion() {
    const saved = localStorage.getItem(STORAGE.reduceMotion);
    return saved === "true";
  }

  function setReduceMotion(v) {
    localStorage.setItem(STORAGE.reduceMotion, String(Boolean(v)));
    document.documentElement.dataset.reduceMotion = Boolean(v) ? "true" : "false";
  }

  // ---------------------------
  // Role switcher + view toggles
  // ---------------------------
  function setRole(role) {
    const isTraveler = role === "traveler";
    localStorage.setItem(STORAGE.role, role);

    $("#travelerView")?.classList.toggle("is-hidden", !isTraveler);
    $("#ownerView")?.classList.toggle("is-hidden", isTraveler);

    $$("[data-nav-scope='traveler']").forEach((g) => g.classList.toggle("is-hidden", !isTraveler));
    $$("[data-nav-scope='owner']").forEach((g) => g.classList.toggle("is-hidden", isTraveler));

    // Update segmented state
    $$(".segmented__btn[data-role]").forEach((btn) => {
      const on = btn.dataset.role === role;
      btn.setAttribute("aria-pressed", String(on));
      btn.classList.toggle("is-active", on);
    });

    // Update profile tier label
    const tier = $("#profileTier");
    if (tier) tier.textContent = isTraveler ? "Royal Traveler" : "Crowned Host";

    // Recompute badges
    refreshBadges();

    // Ensure tabs glider recalculates for visible tab headers
    requestAnimationFrame(() => {
      syncAllTabHeaders();
    });
  }

  // ---------------------------
  // Tabs
  // ---------------------------
  function syncTabGlider(headerEl) {
    if (!headerEl) return;
    const tabs = $$(".tabs__tab", headerEl);
    const glider = $(".tabs__glider", headerEl);
    if (!glider || tabs.length === 0) return;

    const activeIdx = tabs.findIndex((t) => t.classList.contains("is-active"));
    const idx = activeIdx >= 0 ? activeIdx : 0;
    const activeTab = tabs[idx];
    // Position glider using actual tab geometry so it works for 3 or 4 tabs
    // and remains correct across responsive gaps/padding.
    const left = activeTab.offsetLeft; // includes header padding
    const width = activeTab.offsetWidth;
    glider.style.width = `${width}px`;
    // Glider is positioned with left: 6px in CSS, so subtract that padding.
    glider.style.transform = `translateX(${Math.max(0, left - 6)}px)`;
  }

  function syncAllTabHeaders() {
    $$(".tabs__header").forEach(syncTabGlider);
  }

  function activatePanel(scopeEl, panelName) {
    // Activate tab
    const header = $(".tabs__header", scopeEl);
    if (header) {
      $$(".tabs__tab", header).forEach((tab) => {
        const on = tab.dataset.panel === panelName;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", String(on));
      });
      syncTabGlider(header);
    }

    // Activate panel(s) within the same tabs component
    $$(".tabs__panel", scopeEl).forEach((p) => p.classList.toggle("is-active", p.dataset.panel === panelName));
  }

  // ---------------------------
  // Popovers
  // ---------------------------
  let openPopoverId = null;

  function closePopover(id) {
    const el = id ? document.getElementById(id) : null;
    if (!el) return;
    el.classList.remove("is-open");
    openPopoverId = null;
    // Update aria-expanded on controllers
    if (id === "notifPopover") $("#notifBtn")?.setAttribute("aria-expanded", "false");
    if (id === "profilePopover") $("#profileChipBtn")?.setAttribute("aria-expanded", "false");
  }

  function openPopover(id, anchorBtn) {
    // Close any other popover
    if (openPopoverId && openPopoverId !== id) closePopover(openPopoverId);

    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("is-open");
    openPopoverId = id;
    if (anchorBtn) anchorBtn.setAttribute("aria-expanded", "true");
  }

  function togglePopover(id, anchorBtn) {
    if (openPopoverId === id) closePopover(id);
    else openPopover(id, anchorBtn);
  }

  // ---------------------------
  // Modals
  // ---------------------------
  let lastFocus = null;
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    safeFocus($("button, input, select, textarea, [tabindex]", modal));
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    lastFocus = null;
  }

  // ---------------------------
  // Rendering helpers
  // ---------------------------
  function renderListItem(item) {
    const el = document.createElement("div");
    el.className = "list-item";
    el.innerHTML = `
      <div class="list-item__left">
        <div class="list-item__title">${item.icon ? `<span aria-hidden="true">${item.icon}</span> ` : ""}${escapeHtml(item.title)}</div>
        <div class="list-item__sub">${escapeHtml(item.sub || "")}</div>
      </div>
      <div class="list-item__right">
        <span class="pill">${escapeHtml(item.right || "")}</span>
      </div>
    `;
    return el;
  }

  function escapeHtml(s) {
    return String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  // ---------------------------
  // Traveler: itineraries + favorites
  // ---------------------------
  function renderTravelerUpcoming() {
    const root = $("#upcomingList");
    if (!root) return;
    root.replaceChildren(...traveler.upcoming.map(renderListItem));
  }

  function renderTravelerTrips() {
    const grid = $("#itineraryGrid");
    if (!grid) return;

    const cards = traveler.itineraries.map((it) => {
      const card = document.createElement("article");
      card.className = `itinerary itinerary__status--${it.status}`;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-expanded", "false");
      card.dataset.status = it.status;
      card.dataset.title = it.title.toLowerCase();
      card.dataset.destination = it.destination.toLowerCase();
      card.dataset.dates = it.dateRange.toLowerCase();

      const statusLabel = it.status[0].toUpperCase() + it.status.slice(1);
      card.innerHTML = `
        <div class="itinerary__top">
          <div>
            <h3 class="itinerary__title">${escapeHtml(it.title)}</h3>
            <div class="itinerary__meta">
              <span><span aria-hidden="true">📍</span> ${escapeHtml(it.destination)}</span>
              <span><span aria-hidden="true">🗓️</span> ${escapeHtml(it.dateRange)}</span>
            </div>
          </div>
          <div class="itinerary__status">
            <span class="itinerary__status-dot" aria-hidden="true"></span>
            <span>${escapeHtml(statusLabel)}</span>
          </div>
        </div>
        <div class="itinerary__body">
          <p class="itinerary__notes">${escapeHtml(it.note)}</p>
          <div class="itinerary__actions">
            <button class="btn btn--ghost" type="button" data-action="share" aria-label="Share itinerary">
              <span class="btn__icon" aria-hidden="true">🔗</span>
              <span class="btn__text">Share</span>
            </button>
            <button class="btn btn--ghost" type="button" data-action="duplicate" aria-label="Duplicate itinerary">
              <span class="btn__icon" aria-hidden="true">🧩</span>
              <span class="btn__text">Duplicate</span>
            </button>
            <button class="btn btn--primary" type="button" data-action="book" aria-label="Book from itinerary">
              <span class="btn__icon" aria-hidden="true">🧾</span>
              <span class="btn__text">Book</span>
            </button>
          </div>
        </div>
      `;

      card.addEventListener("click", (e) => {
        // Avoid toggling when clicking inner buttons
        const btn = e.target && e.target.closest && e.target.closest("button");
        if (btn) return;
        toggleItinerary(card);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleItinerary(card);
        }
      });
      card.addEventListener("click", (e) => {
        const actionBtn = e.target && e.target.closest && e.target.closest("button[data-action]");
        if (!actionBtn) return;
        e.preventDefault();
        const action = actionBtn.dataset.action;
        pushToast(`Itinerary: ${it.title}`, action === "book" ? "Opening booking flow…" : `Action: ${action}`);
      });

      return card;
    });

    grid.replaceChildren(...cards);
  }

  function toggleItinerary(card) {
    const open = !card.classList.contains("is-open");
    card.classList.toggle("is-open", open);
    card.setAttribute("aria-expanded", String(open));
  }

  function renderTravelerBookings() {
    const list = $("#bookingList");
    const pill = $("#bookingCountPill");
    if (!list || !pill) return;
    pill.textContent = String(traveler.bookings.length);
    list.replaceChildren(...traveler.bookings.map(renderListItem));
  }

  function renderTravelerPastTrips() {
    const list = $("#pastTripList");
    const pill = $("#pastTripPill");
    if (!list || !pill) return;
    pill.textContent = String(traveler.pastTrips.length);
    list.replaceChildren(...traveler.pastTrips.map(renderListItem));
  }

  function renderFavorites() {
    const tagsRoot = $("#cuisineTags");
    const restRoot = $("#restaurantGrid");
    if (!tagsRoot || !restRoot) return;

    $("#cuisineCountPill").textContent = String(traveler.cuisines.length);

    const tags = traveler.cuisines.map((c) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "tag";
      el.textContent = c;
      el.addEventListener("click", () => {
        el.classList.toggle("is-favorited");
        pushToast("Cuisine updated", `${c} ${el.classList.contains("is-favorited") ? "starred" : "unstarred"}.`);
      });
      return el;
    });
    tagsRoot.replaceChildren(...tags);

    $("#restaurantCountPill").textContent = String(traveler.restaurants.length);

    const cards = traveler.restaurants.map((r) => {
      const el = document.createElement("div");
      el.className = "fav-card";
      el.dataset.title = r.title.toLowerCase();
      el.dataset.sub = r.sub.toLowerCase();
      el.innerHTML = `
        <div class="fav-card__top">
          <div>
            <div class="fav-card__title">${escapeHtml(r.title)}</div>
            <div class="fav-card__sub">${escapeHtml(r.sub)}</div>
          </div>
          <button class="star-btn ${r.starred ? "is-on" : ""}" type="button" aria-label="Toggle favorite">
            <span aria-hidden="true">${r.starred ? "⭐" : "☆"}</span>
          </button>
        </div>
      `;
      const star = $(".star-btn", el);
      star.addEventListener("click", () => {
        r.starred = !r.starred;
        star.classList.toggle("is-on", r.starred);
        star.querySelector("span").textContent = r.starred ? "⭐" : "☆";
        pushToast("Favorites", `${r.title} ${r.starred ? "added" : "removed"}.`);
      });
      return el;
    });
    restRoot.replaceChildren(...cards);
  }

  // ---------------------------
  // Owner: listings, stats, notifications
  // ---------------------------
  function renderOwnerNotifFeed() {
    const root = $("#ownerNotifFeed");
    if (!root) return;
    const nodes = owner.notifications.map((n) => {
      const el = document.createElement("div");
      el.className = `notif ${n.unread ? "is-unread" : ""}`;
      el.dataset.id = n.id;
      el.innerHTML = `
        <div class="notif__icon" aria-hidden="true">${escapeHtml(n.icon)}</div>
        <div>
          <div class="notif__title">${escapeHtml(n.title)}</div>
          <div class="notif__sub">${escapeHtml(n.sub)}</div>
        </div>
        <div class="notif__time">${escapeHtml(n.time)}</div>
      `;
      el.addEventListener("click", () => {
        n.unread = false;
        el.classList.remove("is-unread");
        refreshBadges();
        pushToast(n.title, "Opened notification.");
      });
      return el;
    });
    root.replaceChildren(...nodes);
  }

  function renderOwnerBookingStats() {
    const root = $("#ownerBookingStats");
    if (!root) return;
    root.replaceChildren(...owner.bookingStats.map(renderListItem));
  }

  function renderOwnerReviews() {
    const root = $("#ownerReviews");
    if (!root) return;
    const nodes = owner.reviews.map((r) => {
      const el = document.createElement("div");
      el.className = "review";
      el.innerHTML = `
        <div class="review__top">
          <div class="review__name">${escapeHtml(r.name)}</div>
          <div class="review__rating">${escapeHtml(r.rating.toFixed(1))} ★</div>
        </div>
        <div class="review__text">${escapeHtml(r.text)}</div>
      `;
      return el;
    });
    root.replaceChildren(...nodes);
  }

  function statusClass(status) {
    if (status === "active") return "meta-pill--active";
    if (status === "paused") return "meta-pill--paused";
    return "meta-pill--draft";
  }

  function renderListings() {
    const grid = $("#listingGrid");
    if (!grid) return;
    const nodes = owner.listings.map((p) => {
      const el = document.createElement("article");
      el.className = "listing";
      el.dataset.id = p.id;
      el.innerHTML = `
        <div class="listing__hero" aria-hidden="true"></div>
        <div class="listing__body">
          <div class="listing__title">${escapeHtml(p.title)}</div>
          <div class="listing__sub">${escapeHtml(p.location)}</div>
          <div class="listing__meta">
            <span class="meta-pill ${statusClass(p.status)}">${escapeHtml(p.status.toUpperCase())}</span>
            <span class="meta-pill">💰 $${escapeHtml(String(p.rate))}/night</span>
            <span class="meta-pill">👁️ ${escapeHtml(String(p.views7d))} views</span>
            <span class="meta-pill">📅 ${escapeHtml(String(p.bookings30d))} bookings</span>
            <span class="meta-pill">⭐ ${escapeHtml(String(p.rating))}</span>
          </div>
          <div class="listing__actions">
            <button class="btn btn--ghost" type="button" data-action="preview">
              <span class="btn__icon" aria-hidden="true">🔎</span>
              <span class="btn__text">Preview</span>
            </button>
            <button class="btn btn--primary" type="button" data-action="edit">
              <span class="btn__icon" aria-hidden="true">✏️</span>
              <span class="btn__text">Edit</span>
            </button>
          </div>
        </div>
      `;

      el.addEventListener("click", (e) => {
        const btn = e.target && e.target.closest && e.target.closest("button[data-action]");
        if (!btn) return;
        const action = btn.dataset.action;
        if (action === "edit") openListingEditor(p.id);
        if (action === "preview") pushToast("Preview", `Opening ${p.title}…`);
      });
      return el;
    });
    grid.replaceChildren(...nodes);
  }

  function openListingEditor(listingId) {
    const p = owner.listings.find((x) => x.id === listingId);
    if (!p) return;
    $("#listingId").value = p.id;
    $("#listingTitleInput").value = p.title;
    $("#listingLocationInput").value = p.location;
    $("#listingRateInput").value = String(p.rate);
    $("#listingStatusInput").value = p.status;
    $("#listingInstantInput").value = p.instant ? "true" : "false";
    $("#listingDescInput").value = p.desc || "";
    $("#listingTitle").textContent = `Edit listing • ${p.title}`;
    openModal("listingModal");
  }

  function saveListingFromModal() {
    const id = $("#listingId").value;
    const p = owner.listings.find((x) => x.id === id);
    if (!p) return;

    const title = $("#listingTitleInput").value.trim();
    const location = $("#listingLocationInput").value.trim();
    const rate = Number($("#listingRateInput").value);
    const status = $("#listingStatusInput").value;
    const instant = $("#listingInstantInput").value === "true";
    const desc = $("#listingDescInput").value.trim();

    if (!title || !location || !Number.isFinite(rate) || rate <= 0) {
      pushToast("Can’t save", "Please fill title, location, and rate.");
      return;
    }

    p.title = title;
    p.location = location;
    p.rate = Math.round(rate);
    p.status = status;
    p.instant = instant;
    p.desc = desc;

    renderListings();
    closeModal($("#listingModal"));
    pushToast("Listing updated", `${p.title} saved successfully.`);
  }

  // ---------------------------
  // Badges & notifications list
  // ---------------------------
  function refreshBadges() {
    // Owner badge: unread notification count
    const unreadOwner = owner.notifications.filter((n) => n.unread).length;
    const ownerDot = $("[data-badge='owner']");
    if (ownerDot) ownerDot.style.display = unreadOwner > 0 ? "" : "none";

    // Trips dot (traveler): upcoming + bookings pending "new"
    const tripsDot = $("[data-badge='trips']");
    if (tripsDot) tripsDot.style.display = traveler.upcoming.length > 0 ? "" : "none";

    // Favorites badge: count of starred restaurants + cuisines
    const favBadge = $("[data-badge='favorites']");
    if (favBadge) favBadge.textContent = String(traveler.restaurants.filter((r) => r.starred).length + traveler.cuisines.length);

    // Listings badge
    const listBadge = $("[data-badge='listings']");
    if (listBadge) listBadge.textContent = String(owner.listings.length);

    // Topbar notifications count (shows combined in this demo)
    const notifCount = $("#notifCount");
    if (notifCount) {
      const combined = unreadOwner + 1; // +1 demo traveler alert
      notifCount.textContent = String(combined);
      notifCount.style.display = combined > 0 ? "" : "none";
    }
  }

  function renderNotifPopover() {
    const root = $("#notifList");
    if (!root) return;

    const items = [
      { icon: "🧭", title: "Trip reminder", sub: "Frostpeak Weekend Quest starts in 3 days", right: "Traveler" },
      ...owner.notifications.map((n) => ({
        icon: n.icon,
        title: n.title,
        sub: n.sub,
        right: n.unread ? "New" : "Seen",
      })),
    ];

    root.replaceChildren(
      ...items.map((x) => {
        const el = renderListItem(x);
        el.addEventListener("click", () => pushToast(x.title, "Opened notification."));
        return el;
      })
    );
  }

  // ---------------------------
  // Search + filters
  // ---------------------------
  function applySearch(term) {
    const t = String(term || "").trim().toLowerCase();

    // Itineraries
    $$(".itinerary").forEach((card) => {
      const hay = `${card.dataset.title} ${card.dataset.destination} ${card.dataset.dates}`;
      card.style.display = !t || hay.includes(t) ? "" : "none";
    });

    // Favorites restaurants
    $$(".fav-card").forEach((card) => {
      const hay = `${card.dataset.title} ${card.dataset.sub}`;
      card.style.display = !t || hay.includes(t) ? "" : "none";
    });

    // Listings
    $$(".listing").forEach((card) => {
      const title = $(".listing__title", card)?.textContent?.toLowerCase() || "";
      const sub = $(".listing__sub", card)?.textContent?.toLowerCase() || "";
      card.style.display = !t || `${title} ${sub}`.includes(t) ? "" : "none";
    });
  }

  function setupTripFilters() {
    $$(".chip[data-filter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        $$(".chip[data-filter]").forEach((c) => c.classList.toggle("is-active", c === chip));
        const f = chip.dataset.filter;
        $$(".itinerary").forEach((card) => {
          const ok = f === "all" ? true : card.dataset.status === f;
          card.style.display = ok ? "" : "none";
        });
      });
    });
  }

  // ---------------------------
  // Animated stat counters
  // ---------------------------
  function animateCounters(scope = document) {
    const reduce = getReduceMotion() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = $$("[data-count-to]", scope);
    nodes.forEach((el) => {
      const to = Number(el.dataset.countTo);
      const decimals = Number(el.dataset.decimals || 0);
      const prefix = el.dataset.countPrefix || "";
      const suffix = el.dataset.countSuffix || "";

      if (!Number.isFinite(to)) return;

      if (reduce) {
        el.textContent = `${prefix}${to.toFixed(decimals)}${suffix}`;
        return;
      }

      const start = performance.now();
      const dur = 900 + Math.random() * 550;
      const from = 0;
      function tick(now) {
        const t = clamp((now - start) / dur, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = from + (to - from) * eased;
        el.textContent = `${prefix}${val.toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // ---------------------------
  // Charts (Chart.js)
  // ---------------------------
  const charts = new Map();

  function getChartDefaults() {
    const isLight = document.documentElement.dataset.theme === "light";
    const text = isLight ? "rgba(20,24,38,0.8)" : "rgba(255,255,255,0.8)";
    const grid = isLight ? "rgba(20,24,38,0.12)" : "rgba(255,255,255,0.12)";
    return { text, grid };
  }

  function destroyChart(id) {
    const c = charts.get(id);
    if (c) c.destroy();
    charts.delete(id);
  }

  function mountTravelerCharts() {
    if (!window.Chart) return;
    const reduce = getReduceMotion() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { text, grid } = getChartDefaults();

    // Spend by category (bar)
    const spendEl = $("#travelerSpendChart");
    if (spendEl) {
      destroyChart("travelerSpendChart");
      charts.set(
        "travelerSpendChart",
        new Chart(spendEl, {
          type: "bar",
          data: {
            labels: traveler.spendByCategory.labels,
            datasets: [
              {
                label: "Spend ($)",
                data: traveler.spendByCategory.values,
                borderRadius: 10,
                backgroundColor: ["rgba(124,92,255,0.7)", "rgba(255,208,122,0.7)", "rgba(64,208,255,0.7)", "rgba(255,102,217,0.6)"],
              },
            ],
          },
          options: {
            responsive: true,
            animation: reduce ? false : { duration: 900, easing: "easeOutQuart" },
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: { label: (ctx) => `$${formatMoney(ctx.parsed.y)}` },
              },
            },
            scales: {
              x: { ticks: { color: text }, grid: { display: false } },
              y: { ticks: { color: text }, grid: { color: grid } },
            },
          },
        })
      );
    }

    // Trip status (doughnut)
    const statusEl = $("#travelerStatusChart");
    if (statusEl) {
      destroyChart("travelerStatusChart");
      charts.set(
        "travelerStatusChart",
        new Chart(statusEl, {
          type: "doughnut",
          data: {
            labels: traveler.tripStatus.labels,
            datasets: [
              {
                data: traveler.tripStatus.values,
                backgroundColor: ["rgba(57,217,138,0.7)", "rgba(255,211,106,0.7)", "rgba(64,208,255,0.7)"],
                borderColor: "rgba(255,255,255,0.08)",
                borderWidth: 1,
                hoverOffset: 6,
              },
            ],
          },
          options: {
            responsive: true,
            animation: reduce ? false : { duration: 900 },
            plugins: {
              legend: {
                position: "bottom",
                labels: { color: text, boxWidth: 10, usePointStyle: true, pointStyle: "circle" },
              },
            },
            cutout: "62%",
          },
        })
      );
    }
  }

  function mountOwnerCharts(range = "daily") {
    if (!window.Chart) return;
    const reduce = getReduceMotion() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { text, grid } = getChartDefaults();

    // Bookings trend (line)
    const trendEl = $("#ownerBookingsChart");
    if (trendEl) {
      const ds = owner.bookingsTrend[range] || owner.bookingsTrend.daily;
      destroyChart("ownerBookingsChart");
      charts.set(
        "ownerBookingsChart",
        new Chart(trendEl, {
          type: "line",
          data: {
            labels: ds.labels,
            datasets: [
              {
                label: "Bookings",
                data: ds.values,
                borderColor: "rgba(64,208,255,0.9)",
                backgroundColor: "rgba(64,208,255,0.15)",
                fill: true,
                tension: 0.35,
                pointRadius: 3,
                pointHoverRadius: 5,
              },
            ],
          },
          options: {
            responsive: true,
            animation: reduce ? false : { duration: 900 },
            plugins: { legend: { display: false } },
            scales: {
              x: { ticks: { color: text }, grid: { display: false } },
              y: { ticks: { color: text }, grid: { color: grid } },
            },
          },
        })
      );
    }

    // Ratings breakdown (bar horizontal)
    const ratingsEl = $("#ownerRatingsChart");
    if (ratingsEl) {
      destroyChart("ownerRatingsChart");
      charts.set(
        "ownerRatingsChart",
        new Chart(ratingsEl, {
          type: "bar",
          data: {
            labels: owner.ratingsBreakdown.labels,
            datasets: [
              {
                label: "Count",
                data: owner.ratingsBreakdown.values,
                borderRadius: 10,
                backgroundColor: "rgba(255,208,122,0.65)",
              },
            ],
          },
          options: {
            responsive: true,
            indexAxis: "y",
            animation: reduce ? false : { duration: 900 },
            plugins: { legend: { display: false } },
            scales: {
              x: { ticks: { color: text }, grid: { color: grid } },
              y: { ticks: { color: text }, grid: { display: false } },
            },
          },
        })
      );
    }

    // Views vs bookings (combo-ish: 2 lines)
    const vbEl = $("#ownerViewsBookingsChart");
    if (vbEl) {
      destroyChart("ownerViewsBookingsChart");
      charts.set(
        "ownerViewsBookingsChart",
        new Chart(vbEl, {
          type: "line",
          data: {
            labels: owner.viewsVsBookings.labels,
            datasets: [
              {
                label: "Views",
                data: owner.viewsVsBookings.views,
                borderColor: "rgba(124,92,255,0.85)",
                backgroundColor: "rgba(124,92,255,0.16)",
                fill: true,
                tension: 0.35,
                yAxisID: "y",
              },
              {
                label: "Bookings",
                data: owner.viewsVsBookings.bookings,
                borderColor: "rgba(57,217,138,0.9)",
                backgroundColor: "rgba(57,217,138,0.12)",
                fill: true,
                tension: 0.35,
                yAxisID: "y1",
              },
            ],
          },
          options: {
            responsive: true,
            animation: reduce ? false : { duration: 900 },
            plugins: {
              legend: { position: "bottom", labels: { color: text, boxWidth: 10, usePointStyle: true } },
            },
            scales: {
              x: { ticks: { color: text }, grid: { display: false } },
              y: { position: "left", ticks: { color: text }, grid: { color: grid } },
              y1: { position: "right", ticks: { color: text }, grid: { display: false } },
            },
          },
        })
      );
    }

    // Conversion radial (doughnut)
    const convEl = $("#ownerConversionChart");
    if (convEl) {
      destroyChart("ownerConversionChart");
      const pct = clamp(owner.conversionPercent, 0, 100);
      charts.set(
        "ownerConversionChart",
        new Chart(convEl, {
          type: "doughnut",
          data: {
            labels: ["Conversion", "Remaining"],
            datasets: [
              {
                data: [pct, 100 - pct],
                backgroundColor: ["rgba(255,102,217,0.72)", "rgba(255,255,255,0.08)"],
                borderWidth: 0,
              },
            ],
          },
          options: {
            responsive: true,
            animation: reduce ? false : { duration: 900 },
            plugins: {
              legend: { display: false },
              tooltip: { enabled: false },
            },
            cutout: "76%",
          },
          plugins: [
            {
              id: "centerText",
              afterDraw(chart) {
                const { ctx } = chart;
                const meta = chart.getDatasetMeta(0);
                if (!meta?.data?.[0]) return;
                const { x, y } = meta.data[0];
                ctx.save();
                ctx.fillStyle = text;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.font = "800 18px ui-sans-serif, system-ui";
                ctx.fillText(`${pct.toFixed(1)}%`, x, y - 6);
                ctx.font = "700 12px ui-sans-serif, system-ui";
                ctx.fillStyle = text;
                ctx.fillText("Conversion", x, y + 14);
                ctx.restore();
              },
            },
          ],
        })
      );
    }
  }

  function remountAllCharts() {
    mountTravelerCharts();
    mountOwnerCharts(currentOwnerRange);
  }

  // ---------------------------
  // Tiny toast system (no extra CSS needed)
  // ---------------------------
  let toastRoot = null;
  function ensureToastRoot() {
    if (toastRoot) return toastRoot;
    toastRoot = document.createElement("div");
    toastRoot.style.position = "fixed";
    toastRoot.style.left = "50%";
    toastRoot.style.bottom = "18px";
    toastRoot.style.transform = "translateX(-50%)";
    toastRoot.style.display = "grid";
    toastRoot.style.gap = "10px";
    toastRoot.style.zIndex = "120";
    toastRoot.style.width = "min(520px, calc(100vw - 24px))";
    document.body.appendChild(toastRoot);
    return toastRoot;
  }

  function pushToast(title, message) {
    const reduce = getReduceMotion() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = ensureToastRoot();
    const el = document.createElement("div");
    el.style.border = "1px solid rgba(255,255,255,0.14)";
    el.style.borderRadius = "18px";
    el.style.background = document.documentElement.dataset.theme === "light" ? "rgba(255,255,255,0.9)" : "rgba(10,12,18,0.7)";
    el.style.backdropFilter = "blur(14px)";
    el.style.boxShadow = "0 14px 40px rgba(0,0,0,0.25)";
    el.style.padding = "12px 14px";
    el.style.color = document.documentElement.dataset.theme === "light" ? "rgba(20,24,38,0.92)" : "rgba(255,255,255,0.92)";
    el.style.display = "grid";
    el.style.gap = "4px";
    el.style.transform = reduce ? "none" : "translateY(6px)";
    el.style.opacity = "0";
    el.style.transition = "opacity 220ms ease, transform 420ms cubic-bezier(.2,.9,.2,1)";
    el.innerHTML = `<div style="font-weight:900">${escapeHtml(title)}</div><div style="opacity:.75;font-weight:750">${escapeHtml(message)}</div>`;
    root.appendChild(el);

    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });

    const ttl = 2600;
    window.setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = reduce ? "none" : "translateY(6px)";
      window.setTimeout(() => el.remove(), 260);
    }, ttl);
  }

  // ---------------------------
  // Mobile drawer
  // ---------------------------
  function setDrawer(open) {
    const root = $("#appRoot");
    const btn = $("#mobileMenuBtn");
    if (!root || !btn) return;
    root.classList.toggle("is-drawer-open", open);
    btn.setAttribute("aria-expanded", String(open));
  }

  // ---------------------------
  // Owner chart range
  // ---------------------------
  let currentOwnerRange = "daily";
  function setOwnerRange(range) {
    currentOwnerRange = range;
    $$("[data-owner-range]").forEach((b) => b.classList.toggle("is-active", b.dataset.ownerRange === range));
    mountOwnerCharts(range);
  }

  // ---------------------------
  // Wiring: events
  // ---------------------------
  function bindEvents() {
    // Role switch buttons
    $$(".segmented__btn[data-role]").forEach((btn) => {
      btn.addEventListener("click", () => setRole(btn.dataset.role));
    });

    // Sidebar navigation: maps to tabs inside current role view
    $$(".nav__item[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        // Toggle active state within its group
        const group = btn.closest(".nav__group");
        $$(".nav__item", group).forEach((b) => b.classList.toggle("is-active", b === btn));

        // Activate matching panel in the currently visible view
        const role = localStorage.getItem(STORAGE.role) || "traveler";
        const view = role === "owner" ? $("#ownerView") : $("#travelerView");
        if (!view) return;

        const tabsCard = $(".tabs", view);
        if (!tabsCard) return;

        // If traveler: map "trips/favorites/profile"
        // If owner: map "owner-overview/owner-listings/owner-analytics/profile"
        activatePanel(tabsCard, tab);
        setDrawer(false);
      });
    });

    // Tabs: any tabs header
    $$(".tabs").forEach((tabsCard) => {
      const header = $(".tabs__header", tabsCard);
      if (!header) return;
      header.addEventListener("click", (e) => {
        const btn = e.target && e.target.closest && e.target.closest(".tabs__tab");
        if (!btn) return;
        activatePanel(tabsCard, btn.dataset.panel);
      });
    });

    // Theme toggle
    $("#themeToggle")?.addEventListener("click", () => {
      const cur = document.documentElement.dataset.theme || "dark";
      setTheme(cur === "dark" ? "light" : "dark");
      remountAllCharts();
      pushToast("Theme", `Switched to ${document.documentElement.dataset.theme} mode.`);
    });

    // Account settings modal open
    $("#settingsBtn")?.addEventListener("click", () => openModal("settingsModal"));
    $("#openSettingsBtn")?.addEventListener("click", () => {
      closePopover("profilePopover");
      openModal("settingsModal");
    });

    // Modal close handlers
    $$("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.closest(".modal")));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (openPopoverId) closePopover(openPopoverId);
      $$(".modal.is-open").forEach((m) => closeModal(m));
      setDrawer(false);
    });

    // Settings modal toggles
    $("#modalThemeToggle")?.addEventListener("change", (e) => {
      setTheme(e.target.checked ? "dark" : "light");
      remountAllCharts();
    });
    $("#reduceMotionToggle")?.addEventListener("change", (e) => {
      setReduceMotion(e.target.checked);
      remountAllCharts();
      animateCounters();
    });
    $("#saveSettingsBtn")?.addEventListener("click", () => {
      pushToast("Settings", "Saved successfully.");
      closeModal($("#settingsModal"));
    });

    // Notifications popover
    $("#notifBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      renderNotifPopover();
      togglePopover("notifPopover", $("#notifBtn"));
    });
    $("#clearNotifBtn")?.addEventListener("click", () => {
      owner.notifications.forEach((n) => (n.unread = false));
      refreshBadges();
      renderNotifPopover();
      renderOwnerNotifFeed();
      pushToast("Notifications", "Cleared.");
    });
    $$("[data-popover-close]").forEach((btn) => btn.addEventListener("click", () => closePopover(btn.closest(".popover")?.id)));

    // Profile popover
    $("#profileChipBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePopover("profilePopover", $("#profileChipBtn"));
    });
    $("#openProfileTabBtn")?.addEventListener("click", () => {
      closePopover("profilePopover");
      // Activate profile panel in current visible tabs
      const role = localStorage.getItem(STORAGE.role) || "traveler";
      const view = role === "owner" ? $("#ownerView") : $("#travelerView");
      const tabsCard = view ? $(".tabs", view) : null;
      if (tabsCard) activatePanel(tabsCard, "profile");
      pushToast("Profile", "Opened profile tab.");
    });
    $("#signOutBtn")?.addEventListener("click", () => {
      closePopover("profilePopover");
      pushToast("Signed out", "Demo action only.");
    });

    // Click-away to close popovers
    document.addEventListener("click", (e) => {
      if (!openPopoverId) return;
      const pop = document.getElementById(openPopoverId);
      const inPopover = pop && pop.contains(e.target);
      const inTrigger =
        (openPopoverId === "notifPopover" && $("#notifBtn")?.contains(e.target)) ||
        (openPopoverId === "profilePopover" && $("#profileChipBtn")?.contains(e.target));
      if (!inPopover && !inTrigger) closePopover(openPopoverId);
    });

    // Mobile drawer button
    $("#mobileMenuBtn")?.addEventListener("click", () => {
      const root = $("#appRoot");
      const open = root?.classList.contains("is-drawer-open");
      setDrawer(!open);
    });

    // Drawer click-away (tap outside sidebar closes it)
    document.addEventListener("click", (e) => {
      const root = $("#appRoot");
      if (!root?.classList.contains("is-drawer-open")) return;
      const sidebar = $(".sidebar");
      const menuBtn = $("#mobileMenuBtn");
      if (sidebar?.contains(e.target) || menuBtn?.contains(e.target)) return;
      setDrawer(false);
    });

    // Search
    $("#searchInput")?.addEventListener("input", (e) => applySearch(e.target.value));
    $("#searchClearBtn")?.addEventListener("click", () => {
      const i = $("#searchInput");
      i.value = "";
      applySearch("");
      safeFocus(i);
    });

    // Trip filters
    setupTripFilters();

    // Favorites shuffle
    $("#shuffleFavBtn")?.addEventListener("click", () => {
      traveler.restaurants.sort(() => Math.random() - 0.5);
      renderFavorites();
      pushToast("Favorites", "Shuffled.");
    });

    // Profile save/reset (traveler)
    $("#saveProfileBtn")?.addEventListener("click", () => {
      const name = $("#profileNameInput").value.trim() || "Traveler";
      $("#profileName").textContent = name;
      $("#miniProfileName").textContent = name;
      pushToast("Profile", "Saved.");
    });
    $("#resetProfileBtn")?.addEventListener("click", () => {
      $("#profileNameInput").value = "Ari Stormrider";
      pushToast("Profile", "Reset to defaults.");
    });

    // Profile save/reset (owner)
    $("#saveOwnerProfileBtn")?.addEventListener("click", () => {
      const name = $("#ownerProfileNameInput").value.trim() || "Owner";
      $("#profileName").textContent = name;
      $("#miniProfileName").textContent = name;
      pushToast("Owner profile", "Saved.");
    });
    $("#resetOwnerProfileBtn")?.addEventListener("click", () => {
      $("#ownerProfileNameInput").value = "Ari Stormrider";
      pushToast("Owner profile", "Reset.");
    });

    // Owner actions
    $("#markAllReadBtn")?.addEventListener("click", () => {
      owner.notifications.forEach((n) => (n.unread = false));
      renderOwnerNotifFeed();
      refreshBadges();
      pushToast("Notifications", "Marked all as read.");
    });
    $("#newMessageBtn")?.addEventListener("click", () => {
      owner.notifications.unshift({
        id: `n${Math.floor(Math.random() * 10000)}`,
        icon: "💬",
        title: "New message",
        sub: "Traveler: “Is the fireplace usable after 9pm?”",
        time: "now",
        unread: true,
      });
      renderOwnerNotifFeed();
      refreshBadges();
      pushToast("Messages", "New inquiry received.");
    });

    // Owner chart range
    $$("[data-owner-range]").forEach((btn) =>
      btn.addEventListener("click", () => {
        $$(".segmented__btn[data-owner-range]").forEach((b) => b.classList.toggle("is-active", b === btn));
        setOwnerRange(btn.dataset.ownerRange);
      })
    );

    // Listing modal save
    $("#saveListingBtn")?.addEventListener("click", saveListingFromModal);
    $("#listingForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      saveListingFromModal();
    });
    $("#addListingBtn")?.addEventListener("click", () => {
      // Demo: clone first listing with new id
      const base = owner.listings[0];
      const next = {
        ...base,
        id: `p${Math.floor(Math.random() * 10000)}`,
        title: "New Castle Stay",
        location: "New Realm • Placeholder",
        status: "draft",
        rate: 150,
        views7d: 0,
        bookings30d: 0,
        rating: 0,
        desc: "Describe your listing…",
      };
      owner.listings.unshift(next);
      renderListings();
      refreshBadges();
      openListingEditor(next.id);
    });

    // Analytics export (CSV)
    $("#exportCsvBtn")?.addEventListener("click", () => {
      const rows = [["label", "views", "bookings"]];
      owner.viewsVsBookings.labels.forEach((label, i) => rows.push([label, owner.viewsVsBookings.views[i], owner.viewsVsBookings.bookings[i]]));
      const csv = rows.map((r) => r.join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "kingdomquest-analytics.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      pushToast("Export", "Downloaded CSV.");
    });

    // Demo: New plan button
    $("#addTripBtn")?.addEventListener("click", () => pushToast("New plan", "Quest planner opened (demo)."));
  }

  // ---------------------------
  // Init
  // ---------------------------
  function init() {
    // Apply settings
    setTheme(getThemePreferred());
    setReduceMotion(getReduceMotion());
    $("#reduceMotionToggle").checked = getReduceMotion();
    $("#modalThemeToggle").checked = document.documentElement.dataset.theme === "dark";

    // Default role
    const role = localStorage.getItem(STORAGE.role) || "traveler";
    setRole(role === "owner" ? "owner" : "traveler");

    // Render all sections
    renderTravelerUpcoming();
    renderTravelerTrips();
    renderTravelerBookings();
    renderTravelerPastTrips();
    renderFavorites();
    renderOwnerNotifFeed();
    renderOwnerBookingStats();
    renderOwnerReviews();
    renderListings();
    refreshBadges();

    // Profile chips sync
    $("#miniProfileName").textContent = $("#profileName").textContent;

    // Initial tabs gliders
    syncAllTabHeaders();

    // Animate counters + mount charts
    animateCounters();
    mountTravelerCharts();
    mountOwnerCharts(currentOwnerRange);

    // Bind interactions
    bindEvents();

    // Keep gliders/charts responsive on resize
    window.addEventListener("resize", () => {
      syncAllTabHeaders();
    });

    // If theme changes from OS, follow only when user hasn't saved a theme
    if (!localStorage.getItem(STORAGE.theme) && window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: light)");
      mq.addEventListener?.("change", () => {
        setTheme(getThemePreferred());
        remountAllCharts();
      });
    }
  }

  // Kick off after DOM is ready
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();












// Example for loading dashboard stats
async function loadDashboardStats() {
    try {
        const response = await fetch(`${API_BASE}/admin/dashboard.php?action=stats`, {
            method: 'GET',
            headers: getAuthHeader()
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Update UI with data
            updateStatistics(data.data);
        } else {
            console.error('Error:', data.message);
        }
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

// Call on page load
document.addEventListener('DOMContentLoaded', () => {
    if (checkAuth()) {
        loadDashboardStats();
    }
});