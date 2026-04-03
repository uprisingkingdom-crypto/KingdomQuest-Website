# KingdomQuest | Discover Lesotho — Floating AI Assistant Widget

Drop-in, floating, **partial-screen** AI assistant widget with **glassmorphism**, **animated particles** (birds/clouds/sun rays), **draggable + resizable** panel, **voice input**, **file upload hooks**, **mini calendar**, **itinerary export**, and **persistent chat history**.

## Quick start (any page)

1) Copy the folder `kingdomquest-assistant-widget/` onto your site (or serve it from your assets path).

2) Add these includes near the end of every page:

```html
<link rel="stylesheet" href="/assets/kq-assistant.css" />
<script src="/assets/kq-assistant.js"></script>
<script src="/assets/kq-assistant.embed.js"></script>
```

That’s it — the widget auto-injects a bottom-right icon on every page.

## Manual init (recommended when integrating APIs)

Instead of `kq-assistant.embed.js`, initialize directly:

```html
<link rel="stylesheet" href="/assets/kq-assistant.css" />
<script src="/assets/kq-assistant.js"></script>
<script>
  window.KQAssistant.init({
    brandName: "KingdomQuest",
    brandSubtitle: "Discover Lesotho • Your poetic travel companion",
    locale: "en", // "en" | "st" | "fr"
    theme: "dark", // "dark" | "light"

    // Replace with your real orchestration (OpenAI/Gemini/Google APIs/etc.)
    aiRouter: async ({ locale, messages, intent, attachments, link }) => {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, messages, intent, attachmentsMeta: attachments, link }),
      });
      const data = await res.json();
      return data.text;
    },

    // Optional hooks:
    fileAnalyzer: null,        // async (files[]) => string|object
    weatherProvider: null,     // async ({ start, end, locale }) => string|object
    eventsProvider: null,      // async ({ start, end, locale }) => string|object
    itineraryExporter: null,   // async ({ pins, start, end, locale }) => void
    onOpenMiniMap: null,       // (payload) => void
    onPinToPage: null,         // (pin) => void
  });
</script>
```

## Supported UX features (built-in)

- **Floating launcher**: bottom-right, stays on every page
- **Partial-screen panel**: opens with a smooth slide animation (does not cover the whole page)
- **Glassmorphism**: blur, translucent layers, soft shadows, rounded corners
- **Particles**: birds, clouds, sun rays (respects “reduced motion”)
- **Chat persistence**: uses `localStorage` (key: `kq_assistant_v1` by default)
- **Typing indicator**: animated dots
- **Quick actions**: “Add to itinerary”, “See map”, “Book hotel”, “Weather”, “Events”
- **Draggable header** + **resizable corner**
- **Voice input**: Web Speech API (auto-hides if unsupported)
- **File upload**: accepts images/PDF/docs/CSV/HTML/JSON (analysis requires `fileAnalyzer` hook)
- **Mini-calendar**: start/end date selection
- **Itinerary export**: default exports printable HTML (users can “Save as PDF”); override via `itineraryExporter`
- **Accessibility**: focus-visible, Escape to close, keyboard suggestion selection (↑/↓ + Enter)
- **Dark/light + high contrast**: toggles inside the widget

## Files

- `kq-assistant.css`: all widget styles (scoped; safe to include globally)
- `kq-assistant.js`: widget runtime + UI + hooks
- `kq-assistant.embed.js`: auto-inject + auto-init helper
- `demo.html`: standalone demo page

## Notes for production

- For real AI + file/link analysis, prefer a **backend** endpoint (keeps API keys off the client).
- If your site uses a strict CSP, allow your asset paths and any API endpoints you call.

