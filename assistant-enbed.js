/* Auto-inject KingdomQuest assistant on every page.
   Include after kq-assistant.css + kq-assistant.js (or bundle).
*/
(function () {
  "use strict";
  function boot() {
    if (!window.KQAssistant?.init) return;
    if (window.__KQ_ASSISTANT_BOOTED__) return;
    window.__KQ_ASSISTANT_BOOTED__ = true;
    window.KQAssistant.init({
      // Minimal config: override these per site/page as needed.
      brandName: "KingdomQuest",
      brandSubtitle: "Discover Lesotho • Your poetic travel companion",
      locale: document.documentElement.lang?.startsWith("fr") ? "fr" : document.documentElement.lang?.startsWith("st") ? "st" : "en",
      theme: window.matchMedia?.("(prefers-color-scheme: light)")?.matches ? "light" : "dark",
      startOpen: false,

      // Hook examples (safe no-ops by default):
      aiRouter: null,
      fileAnalyzer: null,
      weatherProvider: null,
      eventsProvider: null,
      itineraryExporter: null,

      // Optional: integrate with your site map / itinerary UI
      onOpenMiniMap: null,
      onPinToPage: null,
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

