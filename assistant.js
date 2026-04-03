/* KingdomQuest | Discover Lesotho — Floating AI Assistant Widget
   Drop-in module: injects UI, persists chat, supports voice/file hooks, draggable + resizable panel,
   background particles, tabs (Chat / Itinerary / Utilities), and accessibility basics.

   Integration:
   - Call window.KQAssistant.init({ ... }) or include kq-assistant.embed.js which auto-inits.
   - Provide hooks: aiRouter, weatherProvider, eventsProvider, itineraryExporter, fileAnalyzer.
*/

(function () {
  "use strict";

  const DEFAULTS = {
    mountTo: document.body,
    brandName: "KingdomQuest",
    brandSubtitle: "Discover Lesotho • Ask in poetry, plan with precision",
    accentName: "Royal-Teal",
    locale: "en", // "en" | "st" | "fr"
    theme: "dark", // "dark" | "light"
    highContrast: false,
    startOpen: false,
    enableVoice: true,
    enableFileUpload: true,
    enableLinkAnalysis: true,
    enableParticles: true,
    storageKey: "kq_assistant_v1",
    maxMessageChars: 5000,
    quickReplies: [
      { id: "itinerary", label: "Add to itinerary", intent: "add_to_itinerary" },
      { id: "map", label: "See map", intent: "see_map" },
      { id: "book", label: "Book hotel", intent: "book_hotel" },
      { id: "weather", label: "Weather", intent: "weather" },
      { id: "events", label: "Events", intent: "events" },
    ],
    aiRouter: null,
    fileAnalyzer: null,
    weatherProvider: null,
    eventsProvider: null,
    itineraryExporter: null,
    onPinToPage: null,
    onOpenMiniMap: null,
  };

  const I18N = {
    en: {
      chat: "Chat",
      itinerary: "Itinerary",
      utilities: "Utilities",
      placeholder: "Ask of Lesotho — routes, rites, weather, wonders…",
      send: "Send",
      attach: "Attach a file",
      mic: "Voice input",
      theme: "Theme",
      contrast: "High contrast",
      clear: "Clear chat",
      minimize: "Minimize",
      close: "Close",
      export: "Export itinerary",
      date: "Date",
      youtube: "Video/YouTube link",
      analyze: "Analyze",
      pinned: "Pinned to page",
      copied: "Copied",
    },
    st: {
      chat: "Puisano",
      itinerary: "Leeto",
      utilities: "Disebelisoa",
      placeholder: "Botsa ka Lesotho — litsela, litso, boemo ba leholimo…",
      send: "Romela",
      attach: "Kenya faele",
      mic: "Lentsoe",
      theme: "Sehlooho",
      contrast: "Phapang e phahameng",
      clear: "Hlakola puisano",
      minimize: "Nyenyefatsa",
      close: "Koala",
      export: "Ntša leeto",
      date: "Letsatsi",
      youtube: "Sehokelo sa video/YouTube",
      analyze: "Hlahloba",
      pinned: "E khomaretsoe leqepheng",
      copied: "E kopiloe",
    },
    fr: {
      chat: "Discussion",
      itinerary: "Itinéraire",
      utilities: "Outils",
      placeholder: "Demandez sur le Lesotho — routes, rites, météo, merveilles…",
      send: "Envoyer",
      attach: "Joindre un fichier",
      mic: "Entrée vocale",
      theme: "Thème",
      contrast: "Contraste élevé",
      clear: "Effacer l’historique",
      minimize: "Réduire",
      close: "Fermer",
      export: "Exporter l’itinéraire",
      date: "Date",
      youtube: "Lien vidéo/YouTube",
      analyze: "Analyser",
      pinned: "Épinglé à la page",
      copied: "Copié",
    },
  };

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function nowTime() {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function safeJsonParse(text, fallback) {
    try {
      return JSON.parse(text);
    } catch {
      return fallback;
    }
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k === "dataset") Object.assign(node.dataset, v);
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else if (v === true) node.setAttribute(k, "");
      else if (v !== false && v != null) node.setAttribute(k, String(v));
    }
    for (const c of children) node.append(c);
    return node;
  }

  function iconSvg(pathD) {
    const svg = el("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" });
    svg.append(
      el("path", {
        d: pathD,
        stroke: "currentColor",
        "stroke-width": "1.8",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      })
    );
    return svg;
  }

  function shieldCrestSvg() {
    const svg = el("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" });
    svg.append(
      el("path", {
        d: "M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4Z",
        stroke: "currentColor",
        "stroke-width": "1.7",
      })
    );
    svg.append(
      el("path", {
        d: "M8.5 11.5h7M9.5 9l2.5 7 2.5-7",
        stroke: "currentColor",
        "stroke-width": "1.7",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      })
    );
    return svg;
  }

  function launcherGlyphSvg() {
    const svg = el("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" });
    svg.append(
      el("path", {
        d: "M12 3c4.4 0 8 3.6 8 8 0 4.8-3.1 8.6-7.4 9-.4 0-.8 0-1.2 0C7.1 19.6 4 15.8 4 11c0-4.4 3.6-8 8-8Z",
        stroke: "currentColor",
        "stroke-width": "1.8",
      })
    );
    svg.append(
      el("path", {
        d: "M8.4 12.3c1.1 1.1 2.4 1.7 3.6 1.7 1.8 0 3.3-1.3 4.3-3.7",
        stroke: "currentColor",
        "stroke-width": "1.8",
        "stroke-linecap": "round",
      })
    );
    svg.append(
      el("path", {
        d: "M9.2 9.8h.01M14.8 9.2h.01",
        stroke: "currentColor",
        "stroke-width": "2.8",
        "stroke-linecap": "round",
      })
    );
    return svg;
  }

  function makePoeticFallbackAnswer({ locale, userText }) {
    const s = (userText || "").trim();
    const base = {
      en:
        "I hear you. Let us trace the Mountain Kingdom’s breath—valleys of basalt, rivers of silver, and roads that climb like hymns.\n\nTell me: where are you starting from, your travel dates, and what kind of magic you seek (culture, hikes, waterfalls, villages, food, events)?",
      st:
        "Kea u utloa. Ha re latele moea oa Naha ea Lithaba—mehoatata ea basalt, linoka tse benyang, le litsela tse nyolohelang joaloka lipina.\n\nMpolelle: u qala hokae, matsatsi a leeto, le seo u se batlang (setso, ho hloa lithaba, liphororo, metse, lijo, liketsahalo)?",
      fr:
        "Je t’entends. Suivons le souffle du Royaume des Montagnes—vallées de basalte, rivières d’argent, routes qui montent comme des hymnes.\n\nDis-moi: tu pars d’où, tes dates, et quel genre de magie tu cherches (culture, randonnées, cascades, villages, cuisine, événements) ?",
    };
    if (!s) return base[locale] || base.en;
    const prefix =
      locale === "fr"
        ? "Sur ta question, je peux t’aider—"
        : locale === "st"
          ? "Ka potso ea hao, nka thusa—"
          : "On your question, I can help—";
    return `${prefix}\n\n“${s}”\n\n${base[locale] || base.en}`;
  }

  function isProbablyYouTube(url) {
    try {
      const u = new URL(url);
      return /(^|\.)youtube\.com$/.test(u.hostname) || u.hostname === "youtu.be";
    } catch {
      return false;
    }
  }

  function sanitizeTextForDisplay(text) {
    return String(text ?? "")
      .replace(/\r\n/g, "\n")
      .replace(/[ \t]+\n/g, "\n")
      .slice(0, 12000);
  }

  function formatAssistantText(text) {
    // Lightweight formatting: paragraphs + simple bullet detection.
    const safe = sanitizeTextForDisplay(text);
    const lines = safe.split("\n");
    const frag = document.createDocumentFragment();
    let ul = null;
    const flushUl = () => {
      if (ul) {
        frag.append(ul);
        ul = null;
      }
    };
    for (const raw of lines) {
      const line = raw.trimEnd();
      const bullet = line.match(/^[-*]\s+(.+)/);
      if (bullet) {
        if (!ul) ul = el("ul", { style: "margin:8px 0 0 18px; padding:0; color:inherit;" });
        ul.append(el("li", { style: "margin:6px 0;" }, [document.createTextNode(bullet[1])]));
        continue;
      }
      flushUl();
      if (!line.trim()) {
        frag.append(el("div", { style: "height:8px" }));
        continue;
      }
      frag.append(el("div", { style: "white-space:pre-wrap; word-wrap:break-word;" }, [document.createTextNode(line)]));
    }
    flushUl();
    return frag;
  }

  function computeSuggestedActions(msgText) {
    const t = (msgText || "").toLowerCase();
    const actions = [];
    if (/(itinerary|plan|day\s*\d|route|schedule)/.test(t)) actions.push({ id: "add_to_itinerary", label: "Add to itinerary" });
    if (/(map|where|location|near|distance|route)/.test(t)) actions.push({ id: "see_map", label: "See map" });
    if (/(hotel|lodge|stay|booking|room)/.test(t)) actions.push({ id: "book_hotel", label: "Book hotel" });
    if (/(weather|forecast|rain|snow|wind)/.test(t)) actions.push({ id: "weather", label: "Weather" });
    if (/(event|festival|concert|market)/.test(t)) actions.push({ id: "events", label: "Events" });
    return actions.slice(0, 3);
  }

  function createParticles(canvas, opts) {
    const ctx = canvas.getContext("2d", { alpha: true });
    let raf = 0;
    let running = false;
    let w = 1;
    let h = 1;
    let t = 0;
    let dpr = 1;

    const state = {
      clouds: [],
      birds: [],
      rays: [],
    };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      w = Math.max(1, Math.floor(rect.width * dpr));
      h = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = w;
      canvas.height = h;
    }

    function seed() {
      state.clouds = [];
      state.birds = [];
      state.rays = [];
      const cloudCount = Math.round(clamp(w / 240, 2, 6));
      for (let i = 0; i < cloudCount; i++) {
        state.clouds.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.45,
          s: (0.7 + Math.random() * 1.2) * dpr,
          v: (10 + Math.random() * 24) * dpr,
          a: 0.10 + Math.random() * 0.12,
        });
      }
      const birdCount = Math.round(clamp(w / 320, 2, 5));
      for (let i = 0; i < birdCount; i++) {
        state.birds.push({
          x: Math.random() * w,
          y: h * (0.12 + Math.random() * 0.32),
          v: (26 + Math.random() * 44) * dpr,
          a: 0.26 + Math.random() * 0.18,
          phase: Math.random() * Math.PI * 2,
          span: (8 + Math.random() * 10) * dpr,
        });
      }
      const rayCount = 10;
      for (let i = 0; i < rayCount; i++) {
        state.rays.push({
          ang: (i / rayCount) * Math.PI * 2,
          a: 0.035 + Math.random() * 0.03,
          w: 10 + Math.random() * 24,
        });
      }
    }

    function drawSunRays() {
      const cx = w * 0.18;
      const cy = h * 0.14;
      const r = Math.min(w, h) * 0.22;
      ctx.save();
      ctx.translate(cx, cy);
      for (const ray of state.rays) {
        ctx.save();
        ctx.rotate(ray.ang + t * 0.02);
        const grad = ctx.createLinearGradient(0, 0, r, 0);
        grad.addColorStop(0, `rgba(255,255,255,${ray.a})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = ray.w;
        ctx.beginPath();
        ctx.moveTo(r * 0.2, 0);
        ctx.lineTo(r, 0);
        ctx.stroke();
        ctx.restore();
      }
      // sun disc
      const disc = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.55);
      disc.addColorStop(0, "rgba(255,255,255,.15)");
      disc.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = disc;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawCloud(cl) {
      ctx.save();
      ctx.globalAlpha = cl.a;
      ctx.translate(cl.x, cl.y);
      ctx.scale(cl.s, cl.s);
      const grad = ctx.createRadialGradient(0, 0, 0, 10, 6, 46);
      grad.addColorStop(0, "rgba(255,255,255,.46)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 66, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawBird(b) {
      ctx.save();
      ctx.globalAlpha = b.a;
      ctx.translate(b.x, b.y);
      ctx.strokeStyle = "rgba(255,255,255,.8)";
      ctx.lineWidth = 1.6 * dpr;
      const flap = Math.sin(t * 3 + b.phase) * b.span * 0.07;
      ctx.beginPath();
      ctx.moveTo(-10 * dpr, 0);
      ctx.quadraticCurveTo(-4 * dpr, -6 * dpr - flap, 0, 0);
      ctx.quadraticCurveTo(4 * dpr, -6 * dpr - flap, 10 * dpr, 0);
      ctx.stroke();
      ctx.restore();
    }

    function step(dt) {
      t += dt;
      ctx.clearRect(0, 0, w, h);
      drawSunRays();
      for (const cl of state.clouds) {
        cl.x += (cl.v * dt) / 1.0;
        if (cl.x - 120 * dpr > w) cl.x = -140 * dpr;
        drawCloud(cl);
      }
      for (const b of state.birds) {
        b.x += (b.v * dt) / 1.0;
        if (b.x - 40 * dpr > w) {
          b.x = -60 * dpr;
          b.y = h * (0.12 + Math.random() * 0.32);
        }
        drawBird(b);
      }
    }

    function loop(ts) {
      if (!running) return;
      const dt = Math.min(0.035, Math.max(0.012, (ts - (loop._lastTs || ts)) / 1000));
      loop._lastTs = ts;
      step(dt);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running) return;
      running = true;
      resize();
      seed();
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    const ro = new ResizeObserver(() => {
      resize();
      seed();
    });
    ro.observe(canvas);

    if (!opts?.reducedMotion) start();

    return { start, stop, resize, seed, destroy: () => (stop(), ro.disconnect()) };
  }

  function createSpeechRecognizer({ onResult, onError, onEnd }) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      let full = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        full += e.results[i][0].transcript;
      }
      onResult?.(full, e.results[e.results.length - 1]?.isFinal === true);
    };
    rec.onerror = (e) => onError?.(e);
    rec.onend = () => onEnd?.();
    return rec;
  }

  function defaultAiRouter({ locale, messages, intent, attachments, link }) {
    // Placeholder router. Replace with real orchestration (OpenAI/Gemini/Google APIs).
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    const userText = lastUser?.content || "";
    const extra = [];
    if (intent) extra.push(`Intent: ${intent}`);
    if (attachments?.length) extra.push(`Attachments: ${attachments.map((a) => a.name).join(", ")}`);
    if (link) extra.push(`Link: ${link}`);
    const suffix = extra.length ? `\n\n—\n${extra.join("\n")}` : "";
    return Promise.resolve(makePoeticFallbackAnswer({ locale, userText }) + suffix);
  }

  function buildDom(i18n) {
    const root = el("div", { class: "kqA11yRoot", role: "region", "aria-label": "KingdomQuest assistant layer" });

    const assistant = el("div", { class: "kqAssistant" });

    const launcher = el(
      "button",
      {
        class: "kqLauncher",
        type: "button",
        "aria-label": "Open KingdomQuest assistant",
        "aria-expanded": "false",
        dataset: { hasUnread: "false" },
      },
      [
        el("span", { class: "kqLauncher__badge", "aria-hidden": "true" }),
        el("span", { class: "kqLauncher__glyph" }, [launcherGlyphSvg()]),
      ]
    );

    const panel = el("section", {
      class: "kqPanel",
      role: "dialog",
      "aria-modal": "false",
      "aria-label": "KingdomQuest AI assistant",
      dataset: { open: "false", theme: "dark", contrast: "false" },
    });

    const bg = el("div", { class: "kqPanel__bg", "aria-hidden": "true" }, [el("canvas", { width: "1", height: "1" })]);

    const header = el("div", { class: "kqHeader" });
    const drag = el("div", { class: "kqHeader__drag", role: "toolbar", "aria-label": "Assistant header (drag to move)" }, [
      el("div", { class: "kqCrest", "aria-hidden": "true" }, [shieldCrestSvg()]),
      el("div", { class: "kqTitle" }, [
        el("div", { class: "kqTitle__name", id: "kqTitleName" }, [document.createTextNode("KingdomQuest Guide")]),
        el("div", { class: "kqTitle__sub", id: "kqTitleSub" }, [document.createTextNode("Discover Lesotho • Mountain Kingdom")]),
      ]),
    ]);

    const actions = el("div", { class: "kqHeader__actions" });
    const lang = el("select", { class: "kqSelect", "aria-label": "Language" }, [
      el("option", { value: "en" }, [document.createTextNode("EN")]),
      el("option", { value: "st" }, [document.createTextNode("ST")]),
      el("option", { value: "fr" }, [document.createTextNode("FR")]),
    ]);

    const themeBtn = el("button", { class: "kqPill", type: "button", "aria-label": i18n.theme, title: i18n.theme }, [
      iconSvg("M12 3a7.5 7.5 0 0 0 0 15 7.5 7.5 0 0 1 0-15Z"),
      el("span", {}, [document.createTextNode(i18n.theme)]),
    ]);

    const contrastBtn = el("button", { class: "kqIconBtn", type: "button", "aria-label": i18n.contrast, title: i18n.contrast }, [
      iconSvg("M12 4a8 8 0 1 0 0 16m0-16v16"),
    ]);

    const clearBtn = el("button", { class: "kqIconBtn", type: "button", "aria-label": i18n.clear, title: i18n.clear }, [
      iconSvg("M6 7h12M9 7V5h6v2m-7 3v9m8-9v9M8 7l1 14h6l1-14"),
    ]);

    const minBtn = el("button", { class: "kqIconBtn", type: "button", "aria-label": i18n.minimize, title: i18n.minimize }, [
      iconSvg("M6 12h12"),
    ]);

    actions.append(lang, themeBtn, contrastBtn, clearBtn, minBtn);
    header.append(drag, actions);

    const body = el("div", { class: "kqBody" });
    const tabs = el("div", { class: "kqTabs", role: "tablist", "aria-label": "Assistant sections" });
    const tabChat = el("button", { class: "kqTab", type: "button", role: "tab", "aria-selected": "true", dataset: { tab: "chat" } }, [
      document.createTextNode(i18n.chat),
    ]);
    const tabItin = el("button", { class: "kqTab", type: "button", role: "tab", "aria-selected": "false", dataset: { tab: "itinerary" } }, [
      document.createTextNode(i18n.itinerary),
    ]);
    const tabUtil = el("button", { class: "kqTab", type: "button", role: "tab", "aria-selected": "false", dataset: { tab: "utilities" } }, [
      document.createTextNode(i18n.utilities),
    ]);
    tabs.append(tabChat, tabItin, tabUtil);

    // Chat pane
    const paneChat = el("div", { class: "kqPane", dataset: { pane: "chat", active: "true" } });
    const stream = el("div", { class: "kqStream", role: "log", "aria-live": "polite", "aria-relevant": "additions text" });
    const typing = el("div", { class: "kqTyping", dataset: { show: "false" }, "aria-hidden": "true" }, [
      el("div", { class: "kqAvatar", "aria-hidden": "true" }, [document.createTextNode("KQ")]),
      el("div", { class: "kqBubble" }, [
        el("div", { style: "font-size:12px; color: rgba(255,255,255,.88); margin-bottom: 4px;" }, [document.createTextNode("Thinking…")]),
        el("div", { class: "kqDots", "aria-hidden": "true" }, [el("span", { class: "kqDot" }), el("span", { class: "kqDot" }), el("span", { class: "kqDot" })]),
      ]),
    ]);

    const composer = el("div", { class: "kqComposer" });
    const quickRow = el("div", { class: "kqQuickRow", role: "listbox", "aria-label": "Quick actions" });
    const inputRow = el("div", { class: "kqInputRow" });
    const textarea = el("textarea", {
      class: "kqTextarea",
      maxlength: String(DEFAULTS.maxMessageChars),
      placeholder: i18n.placeholder,
      "aria-label": "Message input",
      rows: "2",
    });
    const send = el("button", { class: "kqSend", type: "button", "aria-label": i18n.send, title: i18n.send }, [
      iconSvg("M4 12l16-8-6.6 16-2.1-6.1L4 12Z"),
    ]);
    inputRow.append(textarea, send);

    const toolsRow = el("div", { class: "kqToolsRow" });
    const toolsLeft = el("div", { class: "kqToolsLeft" });
    const fileBtn = el("button", { class: "kqIconBtn", type: "button", "aria-label": i18n.attach, title: i18n.attach }, [
      iconSvg("M12 5v10m-4-6h8M6 21h12a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2-2H9L7 7H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z"),
    ]);
    const fileInput = el("input", { class: "kqFileInput", type: "file", multiple: true, "aria-hidden": "true" });
    const micBtn = el("button", { class: "kqIconBtn", type: "button", "aria-label": i18n.mic, title: i18n.mic }, [
      iconSvg("M12 14a3 3 0 0 0 3-3V7a3 3 0 0 0-6 0v4a3 3 0 0 0 3 3Zm-6 0a6 6 0 0 0 12 0M12 20v-2"),
    ]);
    toolsLeft.append(fileBtn, fileInput, micBtn);
    const hint = el("div", { class: "kqHint", id: "kqHint" }, [document.createTextNode("↑/↓ to pick actions • Enter to send • Shift+Enter newline")]);
    toolsRow.append(toolsLeft, hint);

    composer.append(quickRow, inputRow, toolsRow);
    paneChat.append(stream, typing, composer);

    // Itinerary pane
    const paneItin = el("div", { class: "kqPane", dataset: { pane: "itinerary", active: "false" } });
    const itinTop = el("div", { class: "kqCard" }, [
      el("div", { class: "kqCard__title" }, [document.createTextNode("Mini-calendar")]),
      el("div", { class: "kqCard__muted" }, [document.createTextNode("Pick dates; the guide will suggest events & adventures.")]),
      el("div", { class: "kqGrid2", style: "margin-top:10px;" }, [
        el("label", { style: "display:flex; flex-direction:column; gap:6px;" }, [
          el("span", { style: "font-size:11px; color: rgba(255,255,255,.72);" }, [document.createTextNode(i18n.date)]),
          el("input", { type: "date", id: "kqDateStart", style: "height:40px; border-radius:14px; border:1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: inherit; padding:0 10px;" }),
        ]),
        el("label", { style: "display:flex; flex-direction:column; gap:6px;" }, [
          el("span", { style: "font-size:11px; color: rgba(255,255,255,.72);" }, [document.createTextNode("End")]),
          el("input", { type: "date", id: "kqDateEnd", style: "height:40px; border-radius:14px; border:1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: inherit; padding:0 10px;" }),
        ]),
      ]),
      el("div", { class: "kqGrid2", style: "margin-top:10px;" }, [
        el("button", { class: "kqLinkBtn", type: "button", id: "kqSuggestItin" }, [document.createTextNode("Suggest activities")]),
        el("button", { class: "kqLinkBtn", type: "button", id: "kqExportItin" }, [document.createTextNode(i18n.export)]),
      ]),
    ]);
    const itinList = el("div", { class: "kqCard", id: "kqItinCard" }, [
      el("div", { class: "kqCard__title" }, [document.createTextNode("Pinned highlights")]),
      el("div", { class: "kqCard__muted", id: "kqItinEmpty" }, [document.createTextNode("No highlights yet. Use chat suggestions to add.")]),
      el("div", { id: "kqItinList", style: "margin-top:10px; display:flex; flex-direction:column; gap:8px;" }),
    ]);
    paneItin.append(itinTop, itinList);

    // Utilities pane
    const paneUtil = el("div", { class: "kqPane", dataset: { pane: "utilities", active: "false" } });
    const utilCard = el("div", { class: "kqCard" }, [
      el("div", { class: "kqCard__title" }, [document.createTextNode("Analyze a link")]),
      el("div", { class: "kqCard__muted" }, [document.createTextNode("Paste a webpage or YouTube link; the guide can summarize and extract itinerary gems (hook-ready).")]),
      el("div", { style: "display:flex; gap:10px; margin-top:10px;" }, [
        el("input", {
          type: "url",
          id: "kqLinkInput",
          placeholder: "https://…",
          style:
            "flex:1; height:40px; border-radius:14px; border:1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: inherit; padding:0 10px;",
        }),
        el("button", { class: "kqLinkBtn", type: "button", id: "kqAnalyzeLink", style: "width:120px;" }, [document.createTextNode(i18n.analyze)]),
      ]),
    ]);
    const utilWeather = el("div", { class: "kqCard" }, [
      el("div", { class: "kqCard__title" }, [document.createTextNode("Weather (hook)")]),
      el("div", { class: "kqCard__muted", id: "kqWeatherText" }, [document.createTextNode("Connect a provider to show forecasts for planned days.")]),
      el("div", { style: "margin-top:10px; display:flex; gap:10px;" }, [
        el("button", { class: "kqLinkBtn", type: "button", id: "kqLoadWeather" }, [document.createTextNode("Load forecast")]),
        el("button", { class: "kqLinkBtn", type: "button", id: "kqLoadEvents" }, [document.createTextNode("Load events")]),
      ]),
    ]);
    const utilEvents = el("div", { class: "kqCard" }, [
      el("div", { class: "kqCard__title" }, [document.createTextNode("Events & festivals (hook)")]),
      el("div", { class: "kqCard__muted", id: "kqEventsText" }, [document.createTextNode("Wire to a Lesotho events calendar feed or CMS.")]),
    ]);
    paneUtil.append(utilCard, utilWeather, utilEvents);

    const toast = el("div", { class: "kqToast", dataset: { show: "false" }, "aria-live": "polite" }, [
      el("div", { class: "kqToast__bubble", id: "kqToastBubble" }, [document.createTextNode("")]),
    ]);

    const resizeHandle = el("div", { class: "kqPanel__resizeHandle", role: "button", tabindex: "0", "aria-label": "Resize panel" });

    body.append(tabs, paneChat, paneItin, paneUtil);
    panel.append(bg, header, body, resizeHandle, toast);
    assistant.append(panel, launcher);
    root.append(assistant);

    return {
      root,
      assistant,
      launcher,
      panel,
      canvas: bg.querySelector("canvas"),
      drag,
      resizeHandle,
      stream,
      typing,
      quickRow,
      textarea,
      send,
      fileBtn,
      fileInput,
      micBtn,
      lang,
      themeBtn,
      contrastBtn,
      clearBtn,
      minBtn,
      tabs: { tabChat, tabItin, tabUtil },
      panes: { paneChat, paneItin, paneUtil },
      itin: {
        start: () => panel.querySelector("#kqDateStart"),
        end: () => panel.querySelector("#kqDateEnd"),
        suggest: () => panel.querySelector("#kqSuggestItin"),
        export: () => panel.querySelector("#kqExportItin"),
        list: () => panel.querySelector("#kqItinList"),
        empty: () => panel.querySelector("#kqItinEmpty"),
      },
      util: {
        linkInput: () => panel.querySelector("#kqLinkInput"),
        analyzeLink: () => panel.querySelector("#kqAnalyzeLink"),
        weatherText: () => panel.querySelector("#kqWeatherText"),
        eventsText: () => panel.querySelector("#kqEventsText"),
        loadWeather: () => panel.querySelector("#kqLoadWeather"),
        loadEvents: () => panel.querySelector("#kqLoadEvents"),
      },
      toast: { wrap: toast, bubble: toast.querySelector("#kqToastBubble") },
    };
  }

  function createStore(storageKey) {
    const read = () => safeJsonParse(localStorage.getItem(storageKey) || "{}", {});
    const write = (data) => localStorage.setItem(storageKey, JSON.stringify(data));
    const clear = () => localStorage.removeItem(storageKey);
    return { read, write, clear };
  }

  function normalizeFileList(fileList) {
    const arr = [];
    if (!fileList) return arr;
    for (const f of fileList) arr.push({ name: f.name, size: f.size, type: f.type || "application/octet-stream", file: f });
    return arr;
  }

  function inferAllowedTypes() {
    // Images, PDFs, docs, CSVs, HTML, JSON (plus common office types).
    return [
      "image/*",
      "application/pdf",
      ".doc",
      ".docx",
      ".ppt",
      ".pptx",
      ".xls",
      ".xlsx",
      ".csv",
      ".txt",
      ".html",
      ".htm",
      ".json",
      ".md",
    ].join(",");
  }

  function init(userConfig = {}) {
    const cfg = { ...DEFAULTS, ...userConfig };
    const i18n = I18N[cfg.locale] || I18N.en;
    const dom = buildDom(i18n);
    const store = createStore(cfg.storageKey);

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
    const particleCtl = cfg.enableParticles ? createParticles(dom.canvas, { reducedMotion }) : null;

    // State
    const state = {
      open: false,
      theme: cfg.theme,
      contrast: !!cfg.highContrast,
      locale: cfg.locale,
      messages: [],
      itineraryPins: [],
      pendingQuickIndex: -1,
      voice: { rec: null, listening: false, buffer: "" },
      layout: {
        x: null,
        y: null,
        w: null,
        h: null,
      },
    };

    function load() {
      const saved = store.read();
      if (saved?.messages?.length) state.messages = saved.messages;
      if (saved?.itineraryPins?.length) state.itineraryPins = saved.itineraryPins;
      if (saved?.theme) state.theme = saved.theme;
      if (typeof saved?.contrast === "boolean") state.contrast = saved.contrast;
      if (saved?.locale) state.locale = saved.locale;
      if (saved?.layout) state.layout = { ...state.layout, ...saved.layout };
    }
    function persist() {
      store.write({
        messages: state.messages.slice(-80),
        itineraryPins: state.itineraryPins.slice(-80),
        theme: state.theme,
        contrast: state.contrast,
        locale: state.locale,
        layout: state.layout,
      });
    }

    function toast(text) {
      dom.toast.bubble.textContent = text;
      dom.toast.wrap.dataset.show = "true";
      window.clearTimeout(toast._t);
      toast._t = window.setTimeout(() => (dom.toast.wrap.dataset.show = "false"), 1600);
    }

    function applyTheme() {
      dom.panel.dataset.theme = state.theme;
      dom.panel.dataset.contrast = state.contrast ? "true" : "false";
      persist();
    }

    function setLocale(locale) {
      state.locale = locale;
      // Minimal runtime i18n update (tabs + placeholder + tooltips).
      const t = I18N[state.locale] || I18N.en;
      dom.tabs.tabChat.textContent = t.chat;
      dom.tabs.tabItin.textContent = t.itinerary;
      dom.tabs.tabUtil.textContent = t.utilities;
      dom.textarea.placeholder = t.placeholder;
      dom.send.setAttribute("aria-label", t.send);
      dom.fileBtn.setAttribute("aria-label", t.attach);
      dom.micBtn.setAttribute("aria-label", t.mic);
      dom.themeBtn.setAttribute("aria-label", t.theme);
      dom.contrastBtn.setAttribute("aria-label", t.contrast);
      dom.clearBtn.setAttribute("aria-label", t.clear);
      dom.minBtn.setAttribute("aria-label", t.minimize);
      persist();
    }

    function setOpen(open) {
      state.open = !!open;
      dom.panel.dataset.open = state.open ? "true" : "false";
      dom.launcher.setAttribute("aria-expanded", state.open ? "true" : "false");
      if (state.open) {
        dom.launcher.dataset.hasUnread = "false";
        // Focus input for keyboard users.
        setTimeout(() => dom.textarea.focus({ preventScroll: true }), 50);
        particleCtl?.start?.();
      } else {
        particleCtl?.stop?.();
      }
      persist();
    }

    function setTab(tab) {
      const tabs = ["chat", "itinerary", "utilities"];
      for (const k of tabs) {
        const selected = k === tab;
        dom.panel.querySelector(`[data-tab="${k}"]`)?.setAttribute("aria-selected", selected ? "true" : "false");
        dom.panel.querySelector(`[data-pane="${k}"]`)?.dataset && (dom.panel.querySelector(`[data-pane="${k}"]`).dataset.active = selected ? "true" : "false");
      }
    }

    function addMessage(role, content, meta = {}) {
      const msg = {
        id: crypto?.randomUUID?.() || String(Date.now()) + Math.random().toString(16).slice(2),
        role,
        content: String(content ?? ""),
        ts: Date.now(),
        meta,
      };
      state.messages.push(msg);
      persist();
      renderMessage(msg);
      scrollToBottom();
      if (!state.open && role === "assistant") dom.launcher.dataset.hasUnread = "true";
      return msg;
    }

    function clearChat() {
      state.messages = [];
      persist();
      dom.stream.innerHTML = "";
      seedWelcome();
    }

    function scrollToBottom() {
      dom.stream.scrollTop = dom.stream.scrollHeight + 9999;
    }

    function renderMessage(msg) {
      const isUser = msg.role === "user";
      const avatar = el("div", { class: "kqAvatar" + (isUser ? " kqAvatar--user" : ""), "aria-hidden": "true" }, [
        document.createTextNode(isUser ? "You" : "KQ"),
      ]);

      const bubble = el("div", { class: "kqBubble" + (isUser ? " kqBubble--user" : "") });
      bubble.append(formatAssistantText(msg.content));

      const meta = el("div", { class: "kqBubble__meta" }, [document.createTextNode(nowTime())]);

      if (!isUser) {
        const actions = computeSuggestedActions(msg.content);
        if (actions.length) {
          meta.append(el("span", { style: "opacity:.65" }, [document.createTextNode("•")]));
          for (const a of actions) {
            const btn = el("button", { class: "kqBubble__action", type: "button", dataset: { action: a.id } }, [document.createTextNode(a.label)]);
            btn.addEventListener("click", () => handleIntent(a.id, { fromMessageId: msg.id }));
            meta.append(btn);
          }
        }
        // Copy
        meta.append(el("span", { style: "opacity:.65" }, [document.createTextNode("•")]));
        const copyBtn = el("button", { class: "kqBubble__action", type: "button" }, [document.createTextNode("Copy")]);
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(msg.content);
            toast((I18N[state.locale] || I18N.en).copied);
          } catch {
            toast("Copy failed");
          }
        });
        meta.append(copyBtn);
      }

      bubble.append(meta);

      const wrap = el("div", { class: "kqMsg" }, [avatar, bubble]);
      dom.stream.append(wrap);
    }

    function renderAll() {
      dom.stream.innerHTML = "";
      for (const m of state.messages) renderMessage(m);
      renderPins();
      scrollToBottom();
    }

    function setTyping(show) {
      dom.typing.dataset.show = show ? "true" : "false";
      dom.typing.setAttribute("aria-hidden", show ? "false" : "true");
      dom.typing.style.display = show ? "flex" : "none";
      if (show) scrollToBottom();
    }

    function renderQuickReplies() {
      dom.quickRow.innerHTML = "";
      const t = I18N[state.locale] || I18N.en;
      const items = cfg.quickReplies || [];
      items.forEach((q, idx) => {
        const b = el("button", { class: "kqQuick", type: "button", role: "option", "aria-selected": "false", dataset: { idx: String(idx), intent: q.intent } }, [
          document.createTextNode(q.label),
        ]);
        b.addEventListener("mouseenter", () => setQuickIndex(idx));
        b.addEventListener("focus", () => setQuickIndex(idx));
        b.addEventListener("click", () => handleIntent(q.intent));
        dom.quickRow.append(b);
      });
      if (!items.length) dom.quickRow.append(el("div", { class: "kqHint" }, [document.createTextNode(t.placeholder)]));
    }

    function setQuickIndex(idx) {
      const kids = [...dom.quickRow.querySelectorAll("[role='option']")];
      state.pendingQuickIndex = clamp(idx, -1, kids.length - 1);
      kids.forEach((n, i) => n.setAttribute("aria-selected", i === state.pendingQuickIndex ? "true" : "false"));
    }

    function getSelectedQuickIntent() {
      const node = dom.quickRow.querySelector(`[data-idx="${state.pendingQuickIndex}"]`);
      return node?.dataset?.intent || null;
    }

    function pinToItinerary(title, details) {
      const pin = {
        id: crypto?.randomUUID?.() || String(Date.now()) + Math.random().toString(16).slice(2),
        title: String(title || "Highlight"),
        details: String(details || ""),
        createdAt: Date.now(),
      };
      state.itineraryPins.unshift(pin);
      persist();
      renderPins();
      toast((I18N[state.locale] || I18N.en).pinned);
      cfg.onPinToPage?.(pin);
    }

    function renderPins() {
      const list = dom.itin.list();
      const empty = dom.itin.empty();
      list.innerHTML = "";
      empty.style.display = state.itineraryPins.length ? "none" : "block";
      for (const p of state.itineraryPins.slice(0, 16)) {
        const item = el("div", { style: "display:flex; flex-direction:column; gap:6px; border-radius:14px; border:1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.05); padding:10px 10px;" }, [
          el("div", { style: "font-size:12px; font-weight:650; color: rgba(255,255,255,.92);" }, [document.createTextNode(p.title)]),
          el("div", { style: "font-size:12px; color: rgba(255,255,255,.74); white-space:pre-wrap;" }, [document.createTextNode(p.details)]),
        ]);
        const row = el("div", { style: "display:flex; gap:10px; margin-top:6px; align-items:center;" }, []);
        const map = el("button", { class: "kqBubble__action", type: "button" }, [document.createTextNode("Map")]);
        map.addEventListener("click", () => cfg.onOpenMiniMap?.(p));
        const remove = el("button", { class: "kqBubble__action", type: "button" }, [document.createTextNode("Remove")]);
        remove.addEventListener("click", () => {
          state.itineraryPins = state.itineraryPins.filter((x) => x.id !== p.id);
          persist();
          renderPins();
        });
        row.append(map, remove);
        item.append(row);
        list.append(item);
      }
    }

    async function handleIntent(intent, ctx = {}) {
      if (intent === "add_to_itinerary") {
        const lastAssistant = [...state.messages].reverse().find((m) => m.role === "assistant");
        pinToItinerary("New highlight", lastAssistant?.content?.slice(0, 220) || "A place worth your day’s breath.");
        setTab("itinerary");
        return;
      }
      if (intent === "see_map") {
        const last = [...state.messages].reverse().find((m) => m.role === "assistant");
        cfg.onOpenMiniMap?.({ type: "from_message", content: last?.content || "" });
        toast("Mini-map hook");
        return;
      }
      if (intent === "book_hotel") {
        addMessage("assistant", "Booking is a doorway—tell me your dates, budget, and whether you prefer Maseru bustle or highland quiet.");
        return;
      }
      if (intent === "weather") {
        setTab("utilities");
        await loadWeather();
        return;
      }
      if (intent === "events") {
        setTab("utilities");
        await loadEvents();
        return;
      }
      // Default: send as system hint into chat
      addMessage("user", `(${intent})`);
      await runAssistant({ intent });
    }

    async function runAssistant({ intent = null, attachments = null, link = null } = {}) {
      const router = cfg.aiRouter || defaultAiRouter;
      setTyping(true);
      try {
        const answer = await router({
          locale: state.locale,
          messages: state.messages.map((m) => ({ role: m.role, content: m.content })),
          intent,
          attachments,
          link,
        });
        addMessage("assistant", String(answer ?? ""));
      } catch (e) {
        addMessage("assistant", "A storm crossed the wire. Try again, or shorten the request.");
      } finally {
        setTyping(false);
      }
    }

    async function analyzeFiles(files) {
      const analyzer = cfg.fileAnalyzer;
      const meta = files.map((f) => ({ name: f.name, size: f.size, type: f.type }));
      addMessage("user", `Uploaded ${files.length} file(s): ${meta.map((m) => m.name).join(", ")}`);
      if (!analyzer) {
        addMessage(
          "assistant",
          "I can read images, PDFs, docs, CSV, HTML, JSON—yet this page has not bound my ‘file-analyzer’ spell. Connect `fileAnalyzer(files)` to awaken it."
        );
        return;
      }
      setTyping(true);
      try {
        const out = await analyzer(files);
        addMessage("assistant", typeof out === "string" ? out : JSON.stringify(out, null, 2));
      } catch {
        addMessage("assistant", "I tried to read your offering, but it resisted. Try a smaller file or a different format.");
      } finally {
        setTyping(false);
      }
    }

    async function analyzeLink(url) {
      const link = String(url || "").trim();
      if (!link) return;
      addMessage("user", `Analyze link: ${link}`);
      if (!cfg.enableLinkAnalysis) {
        addMessage("assistant", "Link analysis is asleep in this build.");
        return;
      }
      if (isProbablyYouTube(link)) {
        addMessage("assistant", "A YouTube trail. Hook `aiRouter` with a transcript fetcher (or your backend) and I’ll distill it into itinerary gems.");
      }
      await runAssistant({ link });
    }

    async function loadWeather() {
      const t = dom.util.weatherText();
      if (!cfg.weatherProvider) {
        t.textContent = "Hook `weatherProvider({ start, end })` to show forecasts (e.g., Maseru, Semonkong, Mokhotlong).";
        return;
      }
      t.textContent = "Summoning forecast…";
      try {
        const start = dom.itin.start().value || null;
        const end = dom.itin.end().value || null;
        const w = await cfg.weatherProvider({ start, end, locale: state.locale });
        t.textContent = typeof w === "string" ? w : JSON.stringify(w, null, 2);
      } catch {
        t.textContent = "Weather provider failed.";
      }
    }

    async function loadEvents() {
      const t = dom.util.eventsText();
      if (!cfg.eventsProvider) {
        t.textContent = "Hook `eventsProvider({ start, end })` to show festivals & cultural events.";
        return;
      }
      t.textContent = "Gathering events…";
      try {
        const start = dom.itin.start().value || null;
        const end = dom.itin.end().value || null;
        const e = await cfg.eventsProvider({ start, end, locale: state.locale });
        t.textContent = typeof e === "string" ? e : JSON.stringify(e, null, 2);
      } catch {
        t.textContent = "Events provider failed.";
      }
    }

    async function exportItinerary() {
      const exporter = cfg.itineraryExporter;
      const payload = { pins: state.itineraryPins, start: dom.itin.start().value || null, end: dom.itin.end().value || null, locale: state.locale };
      if (!exporter) {
        // Default: generate simple HTML and open in new tab for printing to PDF.
        const html = `<!doctype html>
<html lang="${state.locale}">
<head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>KingdomQuest Itinerary</title>
<style>
body{font-family: ui-sans-serif,system-ui,Segoe UI,Inter,Arial; padding:24px; color:#0f172a;}
h1{margin:0 0 6px 0} .sub{color:#475569;margin-bottom:18px}
.card{border:1px solid #e2e8f0;border-radius:14px;padding:14px;margin:12px 0;background:#fff}
.t{font-weight:700;margin-bottom:6px}
.d{white-space:pre-wrap;color:#334155}
</style></head>
<body>
<h1>KingdomQuest — Lesotho Itinerary</h1>
<div class="sub">${payload.start || "?"} → ${payload.end || "?"}</div>
${payload.pins
  .map((p) => `<div class="card"><div class="t">${escapeHtml(p.title)}</div><div class="d">${escapeHtml(p.details)}</div></div>`)
  .join("")}
<script>window.print && setTimeout(()=>window.print(), 400)</script>
</body></html>`;
        const blob = new Blob([html], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank", "noopener,noreferrer");
        toast("Opened printable itinerary");
        return;
      }
      try {
        await exporter(payload);
        toast("Exported");
      } catch {
        toast("Export failed");
      }
    }

    function escapeHtml(s) {
      return String(s ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    // Drag + resize
    function applySavedLayout() {
      const { x, y, w, h } = state.layout || {};
      if (typeof w === "number") dom.panel.style.width = `${w}px`;
      if (typeof h === "number") dom.panel.style.height = `${h}px`;
      if (typeof x === "number") dom.panel.style.left = `${x}px`;
      if (typeof y === "number") dom.panel.style.top = `${y}px`;
      // Switch from right/bottom anchoring when moved.
      if (typeof x === "number" || typeof y === "number") {
        dom.panel.style.right = "auto";
        dom.panel.style.bottom = "74px";
      }
    }

    function startDrag(e) {
      if (!state.open) return;
      const startX = (e.touches?.[0]?.clientX ?? e.clientX) || 0;
      const startY = (e.touches?.[0]?.clientY ?? e.clientY) || 0;
      const rect = dom.panel.getBoundingClientRect();
      dom.panel.style.left = `${rect.left}px`;
      dom.panel.style.top = `${rect.top}px`;
      dom.panel.style.right = "auto";
      dom.panel.style.bottom = "auto";

      const onMove = (ev) => {
        const cx = (ev.touches?.[0]?.clientX ?? ev.clientX) || 0;
        const cy = (ev.touches?.[0]?.clientY ?? ev.clientY) || 0;
        const nx = clamp(rect.left + (cx - startX), 8, window.innerWidth - rect.width - 8);
        const ny = clamp(rect.top + (cy - startY), 8, window.innerHeight - rect.height - 8);
        dom.panel.style.left = `${nx}px`;
        dom.panel.style.top = `${ny}px`;
        state.layout.x = nx;
        state.layout.y = ny;
      };
      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        window.removeEventListener("touchmove", onMove);
        window.removeEventListener("touchend", onUp);
        persist();
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mouseup", onUp, { passive: true });
      window.addEventListener("touchmove", onMove, { passive: true });
      window.addEventListener("touchend", onUp, { passive: true });
    }

    function startResize(e) {
      if (!state.open) return;
      e.preventDefault?.();
      const startX = (e.touches?.[0]?.clientX ?? e.clientX) || 0;
      const startY = (e.touches?.[0]?.clientY ?? e.clientY) || 0;
      const rect = dom.panel.getBoundingClientRect();
      const onMove = (ev) => {
        const cx = (ev.touches?.[0]?.clientX ?? ev.clientX) || 0;
        const cy = (ev.touches?.[0]?.clientY ?? ev.clientY) || 0;
        const nw = clamp(rect.width + (cx - startX), 320, Math.min(720, window.innerWidth - 16));
        const nh = clamp(rect.height + (cy - startY), 360, Math.min(window.innerHeight - 16, 860));
        dom.panel.style.width = `${nw}px`;
        dom.panel.style.height = `${nh}px`;
        state.layout.w = Math.round(nw);
        state.layout.h = Math.round(nh);
      };
      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        window.removeEventListener("touchmove", onMove);
        window.removeEventListener("touchend", onUp);
        persist();
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mouseup", onUp, { passive: true });
      window.addEventListener("touchmove", onMove, { passive: true });
      window.addEventListener("touchend", onUp, { passive: true });
    }

    // Voice
    function setupVoice() {
      if (!cfg.enableVoice) {
        dom.micBtn.style.display = "none";
        return;
      }
      const rec = createSpeechRecognizer({
        onResult: (text, isFinal) => {
          state.voice.buffer = text;
          if (text) dom.textarea.value = (dom.textarea.value ? dom.textarea.value + " " : "") + text;
          if (isFinal) stopVoice();
        },
        onError: () => {
          toast("Voice failed");
          stopVoice();
        },
        onEnd: () => stopVoice(),
      });
      if (!rec) {
        dom.micBtn.style.display = "none";
        return;
      }
      state.voice.rec = rec;
      dom.micBtn.addEventListener("click", () => (state.voice.listening ? stopVoice() : startVoice()));
    }

    function startVoice() {
      if (!state.voice.rec) return;
      try {
        state.voice.listening = true;
        dom.micBtn.style.filter = "saturate(1.2)";
        state.voice.rec.lang = state.locale === "fr" ? "fr-FR" : state.locale === "st" ? "en-ZA" : "en-US";
        state.voice.rec.start();
        toast("Listening…");
      } catch {
        stopVoice();
      }
    }

    function stopVoice() {
      state.voice.listening = false;
      dom.micBtn.style.filter = "";
      try {
        state.voice.rec?.stop?.();
      } catch {}
    }

    // Input helpers
    function autoSizeTextarea() {
      dom.textarea.style.height = "auto";
      dom.textarea.style.height = `${clamp(dom.textarea.scrollHeight, 44, 130)}px`;
    }

    async function submit(text) {
      const trimmed = String(text || "").trim();
      if (!trimmed) return;
      if (trimmed.length > cfg.maxMessageChars) {
        toast(`Max ${cfg.maxMessageChars} chars`);
        return;
      }
      addMessage("user", trimmed);
      dom.textarea.value = "";
      autoSizeTextarea();
      await runAssistant();
    }

    function seedWelcome() {
      if (state.messages.length) return;
      addMessage(
        "assistant",
        state.locale === "fr"
          ? "Je suis ton guide—verre et vent, carte et conte. Dis-moi tes dates et ton style (aventure, culture, luxe, randonnée), et j’écrirai ton Lesotho."
          : state.locale === "st"
            ? "Ke motsamaisi oa hao—khalase le moea, 'mapa le pale. Mpolelle matsatsi le seo u se ratang, 'me ke tla rala Lesotho ea hao."
            : "I’m your guide—glass and wind, map and myth. Tell me your dates and style (adventure, culture, luxury, hikes), and I’ll compose your Lesotho."
      );
    }

    // Events
    dom.launcher.addEventListener("click", () => setOpen(!state.open));
    dom.minBtn.addEventListener("click", () => setOpen(false));
    dom.clearBtn.addEventListener("click", () => clearChat());
    dom.themeBtn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });
    dom.contrastBtn.addEventListener("click", () => {
      state.contrast = !state.contrast;
      applyTheme();
    });

    dom.lang.addEventListener("change", () => setLocale(dom.lang.value));

    // Tabs
    dom.panel.querySelectorAll("[data-tab]").forEach((b) =>
      b.addEventListener("click", () => setTab(b.dataset.tab))
    );

    // Drag / resize
    dom.drag.addEventListener("mousedown", startDrag);
    dom.drag.addEventListener("touchstart", startDrag, { passive: true });
    dom.resizeHandle.addEventListener("mousedown", startResize);
    dom.resizeHandle.addEventListener("touchstart", startResize, { passive: false });
    dom.resizeHandle.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      toast("Drag corner to resize");
    });

    // Composer actions
    dom.send.addEventListener("click", () => submit(dom.textarea.value));
    dom.textarea.addEventListener("input", autoSizeTextarea);
    dom.textarea.addEventListener("keydown", async (e) => {
      const up = e.key === "ArrowUp";
      const down = e.key === "ArrowDown";
      if (up || down) {
        const options = [...dom.quickRow.querySelectorAll("[role='option']")];
        if (options.length) {
          e.preventDefault();
          const next = state.pendingQuickIndex + (down ? 1 : -1);
          setQuickIndex(clamp(next, 0, options.length - 1));
          options[state.pendingQuickIndex]?.focus?.();
        }
        return;
      }
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const quickIntent = getSelectedQuickIntent();
        if (quickIntent) {
          await handleIntent(quickIntent);
          setQuickIndex(-1);
          dom.textarea.focus();
          return;
        }
        await submit(dom.textarea.value);
      }
      if (e.key === "Escape") setOpen(false);
    });

    dom.quickRow.addEventListener("mouseleave", () => setQuickIndex(-1));

    // Files
    dom.fileInput.setAttribute("accept", inferAllowedTypes());
    if (!cfg.enableFileUpload) {
      dom.fileBtn.style.display = "none";
    } else {
      dom.fileBtn.addEventListener("click", () => dom.fileInput.click());
      dom.fileInput.addEventListener("change", async () => {
        const files = normalizeFileList(dom.fileInput.files);
        dom.fileInput.value = "";
        if (files.length) await analyzeFiles(files);
      });
    }

    // Utilities
    dom.util.analyzeLink().addEventListener("click", async () => analyzeLink(dom.util.linkInput().value));
    dom.util.linkInput().addEventListener("keydown", async (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        await analyzeLink(dom.util.linkInput().value);
      }
    });
    dom.util.loadWeather().addEventListener("click", loadWeather);
    dom.util.loadEvents().addEventListener("click", loadEvents);
    dom.itin.export().addEventListener("click", exportItinerary);
    dom.itin.suggest().addEventListener("click", async () => {
      addMessage("user", "Suggest activities for my selected dates.");
      await runAssistant({ intent: "suggest_activities" });
      setTab("chat");
    });

    // Close on outside click (but not while interacting inside)
    document.addEventListener("mousedown", (e) => {
      if (!state.open) return;
      const t = e.target;
      if (dom.panel.contains(t) || dom.launcher.contains(t)) return;
      setOpen(false);
    });

    // Ensure pointer-events behave
    cfg.mountTo.append(dom.root);

    // Load persisted state
    load();
    dom.panel.dataset.theme = state.theme;
    dom.panel.dataset.contrast = state.contrast ? "true" : "false";
    dom.lang.value = state.locale;
    dom.panel.querySelector("#kqTitleName").textContent = cfg.brandName + " Guide";
    dom.panel.querySelector("#kqTitleSub").textContent = cfg.brandSubtitle;
    renderQuickReplies();
    renderAll();
    applySavedLayout();
    setupVoice();
    applyTheme();
    setLocale(state.locale);
    seedWelcome();

    if (cfg.startOpen) setOpen(true);

    // Public API
    const api = {
      open: () => setOpen(true),
      close: () => setOpen(false),
      toggle: () => setOpen(!state.open),
      setLanguage: (l) => (dom.lang.value = l, setLocale(l)),
      setTheme: (t) => (state.theme = t === "light" ? "light" : "dark", applyTheme()),
      clear: () => clearChat(),
      addSystemMessage: (text) => addMessage("assistant", text, { system: true }),
      pin: (title, details) => pinToItinerary(title, details),
      destroy: () => {
        particleCtl?.destroy?.();
        dom.root.remove();
      },
    };

    window.KQAssistant = Object.assign(window.KQAssistant || {}, api);
    return api;
  }

  // Expose init
  window.KQAssistant = window.KQAssistant || {};
  window.KQAssistant.init = init;
})();

