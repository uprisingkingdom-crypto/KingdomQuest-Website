/* KingdomQuest | Discover Lesotho — Premium Glass Calendar (vanilla JS)
   Drop-in usage:
     new KingdomQuestCalendar({ mount: el, selectionMode: "range", locale: "en", theme: "auto" })
*/

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const pad2 = (n) => String(n).padStart(2, "0");
const toISODate = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const fromISODate = (iso) => {
  const [y, m, day] = iso.split("-").map(Number);
  return new Date(y, m - 1, day, 12, 0, 0, 0);
};
const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const startOfMonth = (d) => new Date(d.getFullYear(), d.getMonth(), 1, 12, 0, 0, 0);
const addMonths = (d, delta) => new Date(d.getFullYear(), d.getMonth() + delta, 1, 12, 0, 0, 0);
const addYears = (d, delta) => new Date(d.getFullYear() + delta, d.getMonth(), 1, 12, 0, 0, 0);
const betweenInclusive = (t, a, b) => {
  const tt = t.getTime();
  const lo = Math.min(a.getTime(), b.getTime());
  const hi = Math.max(a.getTime(), b.getTime());
  return tt >= lo && tt <= hi;
};
const uniqISO = (list) => Array.from(new Set(list)).sort();

const I18N = {
  en: {
    months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    dows: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    chipToday: "Today",
    chipMode: (m) => (m === "single" ? "Single select" : m === "multi" ? "Multi select" : "Range select"),
    tooltipEmpty: "No planned activities yet. (AI-ready)",
    tooltipHas: (n) => `${n} planned item${n === 1 ? "" : "s"}.`,
    ariaPrevMonth: "Previous month",
    ariaNextMonth: "Next month",
    ariaPrevYear: "Previous year",
    ariaNextYear: "Next year",
    ariaPrevYears: (n) => `Back ${n} years`,
    ariaNextYears: (n) => `Forward ${n} years`,
    ariaTodayJump: "Jump to today",
    ariaCalendar: "KingdomQuest calendar",
  },
  fr: {
    months: ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"],
    dows: ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"],
    chipToday: "Aujourd’hui",
    chipMode: (m) => (m === "single" ? "Sélection unique" : m === "multi" ? "Sélection multiple" : "Sélection de plage"),
    tooltipEmpty: "Aucune activité prévue. (IA prête)",
    tooltipHas: (n) => `${n} élément${n === 1 ? "" : "s"} prévu${n === 1 ? "" : "s"}.`,
    ariaPrevMonth: "Mois précédent",
    ariaNextMonth: "Mois suivant",
    ariaPrevYear: "Année précédente",
    ariaNextYear: "Année suivante",
    ariaPrevYears: (n) => `Reculer de ${n} ans`,
    ariaNextYears: (n) => `Avancer de ${n} ans`,
    ariaTodayJump: "Aller à aujourd’hui",
    ariaCalendar: "Calendrier KingdomQuest",
  },
  // Sesotho placeholders; tailor to your preferred poetic labels.
  st: {
    months: ["Pherekhong","Hlakola","Hlakubele","Mmesa","Mots’eanong","Phuptjane","Phupu","Phato","Loetse","Mphalane","Pulungoana","Tšitoe"],
    dows: ["Mo","Tu","We","Th","Fr","Sa","Su"],
    chipToday: "Kajeno",
    chipMode: (m) => (m === "single" ? "Khetha hang" : m === "multi" ? "Khetha tse ngata" : "Khetha sebaka"),
    tooltipEmpty: "Ha ho letho le reriloeng. (AI e loketse)",
    tooltipHas: (n) => `Ho na le ntho tse ${n} tse reriloeng.`,
    ariaPrevMonth: "Khoeli e fetileng",
    ariaNextMonth: "Khoeli e latelang",
    ariaPrevYear: "Selemo se fetileng",
    ariaNextYear: "Selemo se latelang",
    ariaPrevYears: (n) => `Kgutlela morao lilemo tse ${n}`,
    ariaNextYears: (n) => `Tsamaya pele lilemo tse ${n}`,
    ariaTodayJump: "E-ea kajeno",
    ariaCalendar: "Khalendara ea KingdomQuest",
  },
};

function defaultEventsProvider() {
  return {
    "2026-04-03": [{ title: "Maseru market stroll", kind: "itinerary" }, { title: "Golden hour ridge photos", kind: "note" }],
    "2026-04-12": [{ title: "Maletsunyane Falls day trip", kind: "event" }],
    "2026-08-23": [{ title: "Highlands festival (placeholder)", kind: "event" }],
    "2025-12-24": [{ title: "Village food tasting", kind: "itinerary" }],
    "2024-06-01": [{ title: "Sani Pass border views", kind: "note" }],
  };
}

function kindToDotClass(kind) {
  if (kind === "event") return "kqDay__dot--earth";
  if (kind === "itinerary") return "kqDay__dot--accent";
  return "";
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function normalizeTheme(theme) {
  return theme === "light" || theme === "dark" || theme === "auto" ? theme : "auto";
}

function applyTheme(theme) {
  const t = normalizeTheme(theme);
  if (t === "auto") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", t);
}

function setPressed(buttons, activePredicate) {
  for (const b of buttons) b.setAttribute("aria-pressed", activePredicate(b) ? "true" : "false");
}

export class KingdomQuestCalendar {
  constructor(opts = {}) {
    if (!opts.mount) throw new Error("KingdomQuestCalendar requires { mount: HTMLElement }");
    const now = new Date();
    this.opts = {
      mount: opts.mount,
      selectionMode: opts.selectionMode ?? "single",
      locale: opts.locale ?? "en",
      theme: opts.theme ?? "auto",
      firstDayOfWeek: 1, // Monday
      yearJump: clamp(opts.yearJump ?? 5, 1, 25),
      showOutsideMonth: opts.showOutsideMonth ?? true,
      eventsProvider: opts.eventsProvider ?? (async () => defaultEventsProvider()),
      onAIRequest: opts.onAIRequest ?? (async ({ dateISO }) => this._demoAI(dateISO)),
      onSelectionChange: opts.onSelectionChange ?? (() => {}),
      onItineraryAdd: opts.onItineraryAdd ?? (() => {}),
      onDateClick: opts.onDateClick ?? (() => {}),
    };

    this.state = {
      view: startOfMonth(now),
      today: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0),
      focusedISO: toISODate(now),
      selectionMode: this._normMode(this.opts.selectionMode),
      selection: { type: this._normMode(this.opts.selectionMode), dates: [], startISO: null, endISO: null },
      eventsByISO: {},
      locale: this._normLocale(this.opts.locale),
      theme: normalizeTheme(this.opts.theme),
      animating: false,
    };

    applyTheme(this.state.theme);
    this._tooltip = this._createTooltip();
    document.body.appendChild(this._tooltip.root);

    this._renderFrame();
    this._renderGrid({ animate: false });
    this._loadEventsForView().catch(() => {});
    this._wireDemoControls();
  }

  destroy() {
    this._tooltip.root.remove();
    this.opts.mount.innerHTML = "";
  }

  setSelectionMode(mode) {
    this.state.selectionMode = this._normMode(mode);
    this.state.selection = { type: this.state.selectionMode, dates: [], startISO: null, endISO: null };
    this._emitSelection();
    this._syncChips();
    this._renderGrid({ animate: false, preserveFocus: true });
  }

  setLocale(locale) {
    this.state.locale = this._normLocale(locale);
    this._syncHeader();
    this._syncDows();
    this._syncChips();
    this._renderGrid({ animate: false, preserveFocus: true });
  }

  setTheme(theme) {
    this.state.theme = normalizeTheme(theme);
    applyTheme(this.state.theme);
  }

  goToToday() {
    this._goToMonth(startOfMonth(this.state.today), { direction: 0, animate: true });
    this.state.focusedISO = toISODate(this.state.today);
    this._renderGrid({ animate: false, preserveFocus: true });
  }

  getSelection() {
    return JSON.parse(JSON.stringify(this.state.selection));
  }

  /* ---------- internal ---------- */
  _i() {
    return I18N[this.state.locale] ?? I18N.en;
  }
  _normMode(m) {
    return m === "multi" || m === "range" ? m : "single";
  }
  _normLocale(l) {
    return l === "fr" || l === "st" ? l : "en";
  }

  _createTooltip() {
    const root = el("div", "kqTip");
    const card = el("div", "kqTip__card");
    const title = el("div", "kqTip__title");
    const body = el("div", "kqTip__body");
    card.appendChild(title);
    card.appendChild(body);
    root.appendChild(card);
    return { root, title, body, shown: false };
  }

  _showTip({ x, y, title, body }) {
    this._tooltip.title.textContent = title ?? "";
    this._tooltip.body.textContent = body ?? "";
    const pad = 14;
    const rect = this._tooltip.root.getBoundingClientRect();
    const left = clamp(x + 14, pad, window.innerWidth - rect.width - pad);
    const top = clamp(y + 14, pad, window.innerHeight - rect.height - pad);
    this._tooltip.root.style.left = `${left}px`;
    this._tooltip.root.style.top = `${top}px`;
    if (!this._tooltip.shown) {
      this._tooltip.shown = true;
      this._tooltip.root.classList.add("kqTip--show");
    }
  }

  _hideTip() {
    this._tooltip.shown = false;
    this._tooltip.root.classList.remove("kqTip--show");
  }

  _renderFrame() {
    const i = this._i();
    this.opts.mount.innerHTML = "";
    const cal = el("section", "kqCal glass");
    cal.setAttribute("role", "application");
    cal.setAttribute("aria-label", i.ariaCalendar);

    const top = el("div", "kqCal__top");
    const titleWrap = el("div", "kqCal__title");
    this._monthEl = el("div", "kqCal__month");
    this._yearEl = el("div", "kqCal__year");
    titleWrap.appendChild(this._monthEl);
    titleWrap.appendChild(this._yearEl);

    const controls = el("div", "kqCal__controls");
    const segMonth = el("div", "kqCal__seg");
    const segYear = el("div", "kqCal__seg");

    this._btnPrevMonth = this._iconBtn("‹", i.ariaPrevMonth, () => this._navMonth(-1));
    this._btnNextMonth = this._iconBtn("›", i.ariaNextMonth, () => this._navMonth(1));
    this._btnPrevYear = this._iconBtn("‹", i.ariaPrevYear, () => this._navYear(-1));
    this._btnNextYear = this._iconBtn("›", i.ariaNextYear, () => this._navYear(1));
    this._btnPrevYears = this._iconBtn("«", i.ariaPrevYears(this.opts.yearJump), () => this._navYear(-this.opts.yearJump));
    this._btnNextYears = this._iconBtn("»", i.ariaNextYears(this.opts.yearJump), () => this._navYear(this.opts.yearJump));
    this._btnToday = this._iconBtn("•", i.ariaTodayJump, () => this.goToToday());

    segMonth.appendChild(this._btnPrevMonth);
    segMonth.appendChild(this._btnToday);
    segMonth.appendChild(this._btnNextMonth);

    segYear.appendChild(this._btnPrevYears);
    segYear.appendChild(this._btnPrevYear);
    segYear.appendChild(this._btnNextYear);
    segYear.appendChild(this._btnNextYears);

    controls.appendChild(segMonth);
    controls.appendChild(segYear);

    top.appendChild(titleWrap);
    top.appendChild(controls);

    const toolbar = el("div", "kqCal__toolbar");
    this._chips = el("div", "kqCal__chips");
    this._chipToday = this._chip("kqChip kqChip--today", i.chipToday);
    this._chipMode = this._chip("kqChip kqChip--mode", i.chipMode(this.state.selectionMode));
    this._chips.appendChild(this._chipToday);
    this._chips.appendChild(this._chipMode);
    toolbar.appendChild(this._chips);

    const gridWrap = el("div", "kqCal__gridWrap");
    this._dowRow = el("div", "kqCal__dow");
    this._gridAnim = el("div", "kqCal__gridAnim kqCal__gridAnim--in");
    this._grid = el("div", "kqCal__grid");
    this._gridAnim.appendChild(this._grid);
    gridWrap.appendChild(this._dowRow);
    gridWrap.appendChild(this._gridAnim);

    cal.appendChild(top);
    cal.appendChild(toolbar);
    cal.appendChild(gridWrap);

    this.opts.mount.appendChild(cal);

    this._syncHeader();
    this._syncDows();
    this._syncChips();

    cal.addEventListener("keydown", (e) => this._onKeyDown(e));
    window.addEventListener("resize", () => {
      if (this._tooltip.shown) this._hideTip();
    });
  }

  _iconBtn(symbol, aria, onClick) {
    const b = el("button", "kqCal__btn");
    b.type = "button";
    b.textContent = symbol;
    b.setAttribute("aria-label", aria);
    b.addEventListener("click", onClick);
    return b;
  }

  _chip(className, label) {
    const c = el("div", className);
    const d = el("span", "kqChip__dot");
    const t = el("span", "", label);
    c.appendChild(d);
    c.appendChild(t);
    return c;
  }

  _syncHeader() {
    const i = this._i();
    const d = this.state.view;
    this._monthEl.textContent = i.months[d.getMonth()];
    this._yearEl.textContent = String(d.getFullYear());
  }

  _syncDows() {
    const i = this._i();
    this._dowRow.innerHTML = "";
    for (const lab of i.dows) this._dowRow.appendChild(el("span", "", lab));
  }

  _syncChips() {
    const i = this._i();
    this._chipMode.lastChild.textContent = i.chipMode(this.state.selectionMode);
  }

  async _loadEventsForView() {
    const start = new Date(this.state.view.getFullYear(), this.state.view.getMonth(), 1, 12, 0, 0, 0);
    const end = new Date(this.state.view.getFullYear(), this.state.view.getMonth() + 1, 0, 12, 0, 0, 0);
    const startISO = toISODate(start);
    const endISO = toISODate(end);
    const data = await this.opts.eventsProvider({ startISO, endISO, view: new Date(this.state.view) });
    if (data && typeof data === "object") {
      this.state.eventsByISO = { ...this.state.eventsByISO, ...data };
      this._renderGrid({ animate: false, preserveFocus: true });
    }
  }

  _monthCells() {
    const view = this.state.view;
    const year = view.getFullYear();
    const month = view.getMonth();
    const first = new Date(year, month, 1, 12, 0, 0, 0);
    const last = new Date(year, month + 1, 0, 12, 0, 0, 0);
    const firstDow0Sun = first.getDay(); // 0 Sun..6 Sat
    const firstDowMon1 = (firstDow0Sun + 6) % 7; // 0 Mon..6 Sun
    const lead = (firstDowMon1 - 0 + 7) % 7; // Monday start
    const start = new Date(year, month, 1 - lead, 12, 0, 0, 0);
    const cells = [];
    for (let idx = 0; idx < 42; idx++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + idx, 12, 0, 0, 0);
      const inMonth = d.getMonth() === month;
      cells.push({ date: d, iso: toISODate(d), inMonth });
    }
    return { cells, first, last };
  }

  _selectionFlags(iso) {
    const sel = this.state.selection;
    if (sel.type === "single") return { selected: sel.dates.includes(iso) };
    if (sel.type === "multi") return { selected: sel.dates.includes(iso) };
    if (sel.type === "range") {
      if (!sel.startISO) return { selected: false };
      if (!sel.endISO) return { selected: sel.startISO === iso, rangeStart: sel.startISO === iso };
      const d = fromISODate(iso);
      const a = fromISODate(sel.startISO);
      const b = fromISODate(sel.endISO);
      const range = betweenInclusive(d, a, b);
      return {
        selected: sel.startISO === iso || sel.endISO === iso,
        range,
        rangeStart: sel.startISO === iso,
        rangeEnd: sel.endISO === iso,
      };
    }
    return { selected: false };
  }

  _renderGrid({ animate = true, direction = 0, preserveFocus = false } = {}) {
    this._syncHeader();
    const { cells } = this._monthCells();
    const i = this._i();

    const outgoing =
      animate && direction !== 0 ? (direction > 0 ? "kqCal__gridAnim--outLeft" : "kqCal__gridAnim--outRight") : null;
    if (outgoing) {
      this._gridAnim.classList.remove("kqCal__gridAnim--in", "kqCal__gridAnim--outLeft", "kqCal__gridAnim--outRight");
      this._gridAnim.classList.add(outgoing);
    }

    const doPaint = () => {
      this._grid.innerHTML = "";
      const today = this.state.today;

      for (const c of cells) {
        if (!this.opts.showOutsideMonth && !c.inMonth) {
          const spacer = el("div", "kqDay kqDay--muted");
          spacer.setAttribute("aria-disabled", "true");
          spacer.style.visibility = "hidden";
          this._grid.appendChild(spacer);
          continue;
        }

        const btn = el("button", "kqDay");
        btn.type = "button";
        btn.textContent = String(c.date.getDate());
        btn.dataset.iso = c.iso;
        btn.setAttribute("role", "gridcell");
        btn.setAttribute("aria-label", c.iso);
        btn.setAttribute("aria-disabled", "false");

        // Roving tabindex for keyboard navigation.
        const shouldFocus = preserveFocus ? c.iso === this.state.focusedISO : c.iso === this._defaultFocusISO(cells);
        btn.tabIndex = shouldFocus ? 0 : -1;

        if (!c.inMonth) btn.classList.add("kqDay--muted");
        if (isSameDay(c.date, today)) btn.classList.add("kqDay--today");

        const flags = this._selectionFlags(c.iso);
        if (flags.range) btn.classList.add("kqDay--range");
        if (flags.selected) btn.classList.add("kqDay--selected");
        if (flags.rangeStart) btn.classList.add("kqDay--rangeStart");
        if (flags.rangeEnd) btn.classList.add("kqDay--rangeEnd");

        const events = this.state.eventsByISO[c.iso] ?? [];
        if (events.length) {
          const dot = el("span", `kqDay__dot ${kindToDotClass(events[0]?.kind)}`.trim());
          btn.appendChild(dot);
          btn.dataset.hasEvents = "1";
        }

        btn.addEventListener("click", () => this._onDayClick(c.iso));
        btn.addEventListener("pointerenter", (e) => this._onDayHoverEnter(e, c.iso));
        btn.addEventListener("pointermove", (e) => this._onDayHoverMove(e, c.iso));
        btn.addEventListener("pointerleave", () => this._hideTip());

        this._grid.appendChild(btn);
      }

      if (!preserveFocus) {
        const focusEl = this._grid.querySelector('button[tabindex="0"]');
        if (focusEl) focusEl.focus({ preventScroll: true });
      }
    };

    if (outgoing) {
      window.setTimeout(() => {
        doPaint();
        this._gridAnim.classList.remove("kqCal__gridAnim--outLeft", "kqCal__gridAnim--outRight");
        this._gridAnim.classList.add("kqCal__gridAnim--in");
      }, 180);
    } else {
      doPaint();
      this._gridAnim.classList.add("kqCal__gridAnim--in");
    }
  }

  _defaultFocusISO(cells) {
    const todayISO = toISODate(this.state.today);
    const inViewToday = cells.some((c) => c.iso === todayISO);
    this.state.focusedISO = inViewToday ? todayISO : cells.find((c) => c.inMonth)?.iso ?? cells[0]?.iso ?? todayISO;
    return this.state.focusedISO;
  }

  _goToMonth(nextMonthStart, { direction = 0, animate = true } = {}) {
    this.state.view = startOfMonth(nextMonthStart);
    this._renderGrid({ animate, direction, preserveFocus: false });
    this._loadEventsForView().catch(() => {});
  }

  _navMonth(delta) {
    const next = addMonths(this.state.view, delta);
    this._goToMonth(next, { direction: delta, animate: true });
  }

  _navYear(deltaYears) {
    const next = addYears(this.state.view, deltaYears);
    this._goToMonth(next, { direction: deltaYears >= 0 ? 1 : -1, animate: true });
  }

  _onDayHoverEnter(e, iso) {
    const i = this._i();
    const events = this.state.eventsByISO[iso] ?? [];
    const title = iso;
    const body = events.length ? `${i.tooltipHas(events.length)} ${events[0]?.title ?? ""}`.trim() : i.tooltipEmpty;
    this._showTip({ x: e.clientX, y: e.clientY, title, body });
  }

  _onDayHoverMove(e, iso) {
    if (!this._tooltip.shown) return;
    const i = this._i();
    const events = this.state.eventsByISO[iso] ?? [];
    const title = iso;
    const body = events.length ? `${i.tooltipHas(events.length)} ${events[0]?.title ?? ""}`.trim() : i.tooltipEmpty;
    this._showTip({ x: e.clientX, y: e.clientY, title, body });
  }

  async _onDayClick(iso) {
    this.state.focusedISO = iso;
    this.opts.onDateClick({ dateISO: iso });
    this._applySelection(iso);
    this._emitSelection();
    this._renderGrid({ animate: false, preserveFocus: true });
    await this._requestAI(iso);
  }

  _applySelection(iso) {
    const mode = this.state.selectionMode;
    const sel = this.state.selection;

    if (mode === "single") {
      this.state.selection = { type: "single", dates: [iso], startISO: null, endISO: null };
      return;
    }

    if (mode === "multi") {
      const set = new Set(sel.dates);
      if (set.has(iso)) set.delete(iso);
      else set.add(iso);
      this.state.selection = { type: "multi", dates: uniqISO([...set]), startISO: null, endISO: null };
      return;
    }

    if (mode === "range") {
      if (!sel.startISO || (sel.startISO && sel.endISO)) {
        this.state.selection = { type: "range", dates: [], startISO: iso, endISO: null };
        return;
      }
      if (sel.startISO && !sel.endISO) {
        this.state.selection = { type: "range", dates: [], startISO: sel.startISO, endISO: iso };
      }
    }
  }

  _emitSelection() {
    this.opts.onSelectionChange({ selection: this.getSelection() });
  }

  async _requestAI(iso) {
    const aiHost = document.querySelector("#kq-ai");
    if (aiHost) aiHost.innerHTML = `<div class="skeleton"><div class="skeleton__line w-70"></div><div class="skeleton__line w-90"></div><div class="skeleton__line w-80"></div></div>`;
    try {
      const res = await this.opts.onAIRequest({ dateISO: iso, selection: this.getSelection() });
      if (aiHost) aiHost.innerHTML = this._renderAIResult(res, iso);
    } catch {
      if (aiHost) aiHost.innerHTML = `<div class="muted">AI suggestions unavailable (placeholder error). Try again.</div>`;
    }
  }

  _renderAIResult(res, iso) {
    const title = res?.title ?? `Lesotho suggestions for ${iso}`;
    const bullets = Array.isArray(res?.bullets) ? res.bullets : [];
    const weather = res?.weather ?? { icon: "⛅", label: "Weather hook" };
    const map = res?.map ?? { label: "Mini-map hook" };
    const safe = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const lis = bullets.length ? bullets.map((b) => `<li>${safe(b)}</li>`).join("") : `<li>AI-ready placeholder: plug in your model + itinerary context.</li>`;
    return `
      <div style="display:grid;gap:10px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
          <div style="font-weight:900;color:rgba(255,255,255,0.92)">${safe(title)}</div>
          <div style="display:flex;align-items:center;gap:8px;color:rgba(255,255,255,0.72);font-size:12.5px">
            <span aria-hidden="true">${safe(weather.icon ?? "⛅")}</span>
            <span>${safe(weather.label ?? "")}</span>
          </div>
        </div>
        <ul style="margin:0;padding-left:18px;color:rgba(255,255,255,0.76);line-height:1.35;font-size:13px">${lis}</ul>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;color:rgba(255,255,255,0.62);font-size:12.5px">
          <span>${safe(map.label)}</span>
          <span style="border:1px solid rgba(255,255,255,0.16);padding:4px 8px;border-radius:999px;background:rgba(255,255,255,0.06)">AI hook</span>
        </div>
      </div>
    `;
  }

  _demoAI(dateISO) {
    return {
      title: `KingdomQuest picks — ${dateISO}`,
      bullets: [
        "Sunrise viewpoint + warm drink in the highlands.",
        "Craft market + Basotho hat photo moment.",
        "Waterfall trail with a flexible pace (family-friendly option).",
        "Lodge shortlist (placeholder) based on your itinerary style.",
      ],
      weather: { icon: "⛅", label: "Weather hook" },
      map: { label: "Mini-map hook" },
    };
  }

  _onKeyDown(e) {
    const key = e.key;
    const focusISO = this.state.focusedISO;
    const cells = this._monthCells().cells;
    const idx = cells.findIndex((c) => c.iso === focusISO);
    if (idx < 0) return;

    const move = (delta) => {
      const nextIdx = clamp(idx + delta, 0, cells.length - 1);
      const iso = cells[nextIdx].iso;
      this._focusISO(iso);
    };

    if (key === "ArrowLeft") {
      e.preventDefault();
      move(-1);
    } else if (key === "ArrowRight") {
      e.preventDefault();
      move(1);
    } else if (key === "ArrowUp") {
      e.preventDefault();
      move(-7);
    } else if (key === "ArrowDown") {
      e.preventDefault();
      move(7);
    } else if (key === "Home") {
      e.preventDefault();
      this._focusISO(cells[0].iso);
    } else if (key === "End") {
      e.preventDefault();
      this._focusISO(cells[cells.length - 1].iso);
    } else if (key === "PageUp") {
      e.preventDefault();
      if (e.shiftKey) this._navYear(-1);
      else this._navMonth(-1);
    } else if (key === "PageDown") {
      e.preventDefault();
      if (e.shiftKey) this._navYear(1);
      else this._navMonth(1);
    } else if (key === "Enter" || key === " ") {
      e.preventDefault();
      this._onDayClick(focusISO);
    }
  }

  _focusISO(iso) {
    this.state.focusedISO = iso;
    const current = this._grid.querySelector('button[tabindex="0"]');
    if (current) current.tabIndex = -1;
    const next = this._grid.querySelector(`button[data-iso="${iso}"]`);
    if (next) {
      next.tabIndex = 0;
      next.focus({ preventScroll: true });
    }
  }

  _wireDemoControls() {
    const modeButtons = Array.from(document.querySelectorAll('button.pill[data-mode]'));
    if (modeButtons.length) {
      const sync = () => setPressed(modeButtons, (b) => b.dataset.mode === this.state.selectionMode);
      for (const b of modeButtons) {
        b.addEventListener("click", () => {
          this.setSelectionMode(b.dataset.mode);
          sync();
        });
      }
      sync();
    }

    const themeButtons = Array.from(document.querySelectorAll('button.pill[data-theme]'));
    if (themeButtons.length) {
      const sync = () => setPressed(themeButtons, (b) => b.dataset.theme === this.state.theme);
      for (const b of themeButtons) {
        b.addEventListener("click", () => {
          this.setTheme(b.dataset.theme);
          sync();
        });
      }
      sync();
    }

    const langButtons = Array.from(document.querySelectorAll('button.pill[data-lang]'));
    if (langButtons.length) {
      const sync = () => setPressed(langButtons, (b) => b.dataset.lang === this.state.locale);
      for (const b of langButtons) {
        b.addEventListener("click", () => {
          this.setLocale(b.dataset.lang);
          sync();
        });
      }
      sync();
    }

    const itineraryBtn = document.querySelector("#kq-add-itinerary");
    const itineraryHost = document.querySelector("#kq-itinerary");
    if (itineraryBtn && itineraryHost) {
      itineraryBtn.addEventListener("click", () => {
        const selection = this.getSelection();
        const dates =
          selection.type === "range"
            ? selection.startISO && selection.endISO
              ? this._expandRange(selection.startISO, selection.endISO)
              : selection.startISO
                ? [selection.startISO]
                : []
            : selection.dates;

        for (const iso of dates) {
          const card = el("div", "itineraryCard");
          card.setAttribute("role", "listitem");
          card.appendChild(el("div", "itineraryCard__date", iso));
          card.appendChild(el("div", "itineraryCard__note", "Itinerary hook (placeholder): attach activities, lodging, transfers."));
          itineraryHost.prepend(card);
        }
        this.opts.onItineraryAdd({ selection });
      });
    }
  }

  _expandRange(startISO, endISO) {
    const a = fromISODate(startISO);
    const b = fromISODate(endISO);
    const start = a.getTime() <= b.getTime() ? a : b;
    const end = a.getTime() <= b.getTime() ? b : a;
    const out = [];
    const cur = new Date(start.getFullYear(), start.getMonth(), start.getDate(), 12, 0, 0, 0);
    while (cur.getTime() <= end.getTime()) {
      out.push(toISODate(cur));
      cur.setDate(cur.getDate() + 1);
    }
    return out;
  }
}

// Demo auto-mount (safe: only runs if #kq-calendar exists)
const mount = document.querySelector("#kq-calendar");
if (mount) {
  // eslint-disable-next-line no-new
  new KingdomQuestCalendar({
    mount,
    selectionMode: "single",
    locale: "en",
    theme: "auto",
  });
}

