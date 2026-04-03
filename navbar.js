/**
 * KingdomQuest Glass Navbar
 * - Hover reveals labels
 * - Click locks one active label (single-active)
 * - Search icon expands input; close collapses
 * - Bonus: sliding underline that follows active item
 */

(() => {
  const nav = document.querySelector(".kqNav");
  const itemsWrap = document.getElementById("kqNavItems");
  const underline = document.getElementById("kqUnderline");

  const searchToggle = document.getElementById("kqSearchToggle");
  const searchClose = document.getElementById("kqSearchClose");
  const searchInput = document.getElementById("kqSearchInput");

  if (!nav || !itemsWrap || !underline) return;

  /** Minimal i18n (bonus) */
  const LABELS = {
    en: {
      home: "Home",
      destinations: "Destinations",
      lodging: "Lodging",
      about: "About",
      events: "Events",
      guide: "Guide",
      transport: "Transport",
    },
    es: {
      home: "Inicio",
      destinations: "Destinos",
      lodging: "Alojamiento",
      about: "Acerca de",
      events: "Eventos",
      guide: "Guía",
      transport: "Transporte",
    },
    fr: {
      home: "Accueil",
      destinations: "Destinations",
      lodging: "Hébergement",
      about: "À propos",
      events: "Événements",
      guide: "Guide",
      transport: "Transport",
    },
  };

  function setLanguage(lang = "en") {
    const dict = LABELS[lang] || LABELS.en;
    itemsWrap.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      el.textContent = dict[key] ?? el.textContent;
    });
  }

  /** Active-state (click-to-lock) */
  function setActive(btn) {
    const all = itemsWrap.querySelectorAll(".kqItem");
    all.forEach((b) => b.classList.remove("is-active"));

    if (btn) {
      btn.classList.add("is-active");
      all.forEach((b) => b.removeAttribute("aria-current"));
      btn.setAttribute("aria-current", "page");
    }

    positionUnderline(btn);
  }

  /** Underline slider */
  function positionUnderline(btn) {
    if (!btn) {
      underline.classList.remove("is-visible");
      return;
    }

    const rail = nav.querySelector(".kqNav__rail");
    if (!rail) return;

    const btnRect = btn.getBoundingClientRect();
    const railRect = rail.getBoundingClientRect();

    // Underline aligns with the button width but stays slightly inset.
    const width = Math.max(22, btnRect.width - 18);
    const x = btnRect.left - railRect.left + (btnRect.width - width) / 2;

    underline.style.width = `${width}px`;
    underline.style.transform = `translateX(${x}px)`;
    underline.classList.add("is-visible");
  }

  /** Search expand/collapse */
  function openSearch() {
    nav.classList.add("is-search-open");
    searchToggle?.setAttribute("aria-expanded", "true");
    nav.querySelector(".kqSearch__fieldWrap")?.setAttribute("aria-hidden", "false");
    // Close any locked label when search opens to reduce crowding.
    setActive(null);

    window.setTimeout(() => searchInput?.focus(), 10);
  }

  function closeSearch({ clear = false } = {}) {
    nav.classList.remove("is-search-open");
    searchToggle?.setAttribute("aria-expanded", "false");
    nav.querySelector(".kqSearch__fieldWrap")?.setAttribute("aria-hidden", "true");
    if (clear && searchInput) searchInput.value = "";
  }

  /** Events */
  itemsWrap.addEventListener("click", (e) => {
    const btn = e.target?.closest?.(".kqItem");
    if (!btn) return;
    closeSearch();
    setActive(btn);
  });

  searchToggle?.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-search-open");
    if (isOpen) closeSearch();
    else openSearch();
  });

  searchClose?.addEventListener("click", () => closeSearch({ clear: true }));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (nav.classList.contains("is-search-open")) closeSearch();
    }
  });

  window.addEventListener("resize", () => {
    const active = itemsWrap.querySelector(".kqItem.is-active");
    positionUnderline(active);
  });

  // Initial state: set Home active by default (matches aria-current in markup)
  const initial = itemsWrap.querySelector('.kqItem[aria-current="page"]') || itemsWrap.querySelector(".kqItem");
  setActive(initial);

  // Public API (bonus)
  window.KQNav = {
    setLanguage,
    setActiveByKey(key) {
      const btn = itemsWrap.querySelector(`.kqItem[data-key="${CSS.escape(String(key))}"]`);
      if (btn) setActive(btn);
    },
    openSearch,
    closeSearch,
  };

  // Default language
  setLanguage("en");
})();

