/* KingdomQuest — dossier sections, theme, 3D preview, single gallery Swiper */
(function () {
  "use strict";

  const LANG_SELECT_ID = "lang-select";
  const D = {
    featuresGrid: "features-grid",
    valuePoem: "value-poem",
    categoryTrack: "category-track",
    catPrev: "cat-prev",
    catNext: "cat-next",
    visitGrid: "visit-grid",
    explorerMonth: "explorer-month",
    explorerDistrict: "explorer-district",
    cuisineGrid: "cuisine-grid",
    eventsGrid: "events-grid",
    transportGrid: "transport-grid",
    heroSubtitle: "hero-subtitle",
    toggleDark: "toggle-dark",
    btnVRPreview: "btn-vr-preview",
    shareFacebook: "share-facebook",
    shareWhatsapp: "share-whatsapp",
    shareTwitter: "share-twitter",
    shareCopy: "share-copy",
    reviewName: "review-name",
    reviewText: "review-text",
    btnSubmitReview: "btn-submit-review",
    btnClearReviews: "btn-clear-reviews",
    reviewsList: "reviews-list",
  };

  const LS_REVIEWS = "kq_reviews_v1";

  function lang() {
    const sel = document.getElementById(LANG_SELECT_ID);
    return sel?.value || "en";
  }

  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = s == null ? "" : String(s);
    return d.innerHTML;
  }

  function voice() {
    const l = lang();
    if (l === "st") return "st";
    if (l === "fr") return "fr";
    return "en";
  }

  const POETIC = {
    en: {
      heroSubtitle:
        "Mountains cradle the sky; blankets ripple with song; your footsteps become a legend.",
      value:
        "Because Lesotho is not a checklist. It is a living poem—written by weather, music, craft, and the courage to wander. KingdomQuest turns your curiosity into a constellation you can carry.",
      exploreExtra: "Hover the card, then let the map respond.",
      categories: {
        destinations: "Peaks and passes where time slows—follow ridgelines like verses across the sky.",
        lodging: "Frosted windows, warm hearths, and the quiet comfort of highland sleep.",
        transport: "Drive the switchbacks with confidence—measure distance, respect weather, plan buffers.",
        cuisine: "Pap, moroho, grilled maize—taste the highlands in every bite and story.",
        events: "Festivals that glow like lanterns—layer your dates with music, art, and community.",
      },
    },
    st: {
      heroSubtitle:
        "Maralla a tshaba lehodimo; diphaephe di phatsima ka mmino; mehatla ya hao e ba pale.",
      value:
        "Hobane Lesotho ha se lenane feela. Ke thothokiso e phelang—e ngolwang ke boemo ba lehodimo, mmino, mekgwa ya setso le sebete sa ho tsamaya. KingdomQuest e fetola kgopolo ya hao hore e be naledi e tsamayang le wena.",
      exploreExtra: "Kobetsa karete, mme o dumelle mapa a arabe.",
      categories: {
        destinations:
          "Diphahamiso le ditsela tsa thaba moo nako e kgutlelang morao—tsamaea o latela mekgothu jwaloka ditemana.",
        lodging:
          "Ditshetleho tse nang le serame, mollo o mofuthu, le boiketlo bo kgutsitseng ba ho robala maralleng.",
        transport:
          "Tsamaea diphasa ka botshepehi—lekanya sebaka, hlompha boemo ba lehodimo, rera sebaka sa ho kgutla.",
        cuisine:
          "Pap, moroho, poone e besitsweng—ja tatso ya maralla ka setlolo se seng le se seng.",
        events:
          "Diketsahalo tse kganyang jwaloka mabone—kenya matsatsi a hao mmino, bonono le setjhaba.",
      },
    },
    fr: {
      heroSubtitle:
        "Des montagnes bercent le ciel; des couvertures frémissent au son; vos pas deviennent une légende.",
      value:
        "Parce que le Lesotho n'est pas une liste à cocher. C'est un poème vivant—écrit par la météo, les rythmes, l'artisanat et le courage d'aller plus loin. KingdomQuest transforme votre curiosité en une constellation à emporter.",
      exploreExtra: "Survolez la carte, puis laissez la carte répondre.",
      categories: {
        destinations:
          "Des sommets et des cols où le temps ralentit—suivez les crêtes comme des vers dans le ciel.",
        lodging:
          "Fenêtres givrée, foyer chaleureux et le calme apaisant du sommeil en altitude.",
        transport:
          "Prenez les virages en toute confiance—mesurez, respectez la météo et prévoyez des marges.",
        cuisine:
          "Pap, moroho, maïs grillé—goûtez les Hauts-Plateaux à chaque bouchée.",
        events:
          "Des festivals qui brillent comme des lanternes—composez vos dates avec musique, art et communauté.",
      },
    },
  };

  const FEATURE_CARDS = [
    { key: "places", title: { en: "Explore Unique Places", st: "Fumana Libaka tse Ikgethileng", fr: "Explorer des lieux uniques" }, icon: "✦", districts: "maseru,leribe,thabatseka" },
    { key: "cuisine", title: { en: "Explore Local Cuisine", st: "Latsoa Dijo tsa Lehae", fr: "Découvrir la cuisine locale" }, icon: "❖", districts: "maseru,leribe,qachasnek" },
    { key: "culture", title: { en: "Explore Unique Culture", st: "Tseba Setso sa Nnete", fr: "Explorer la culture unique" }, icon: "⌁", districts: "quthing,leribe,maseru" },
  ];

  const CATEGORY_CARDS = [
    { id: "destinations", title: { en: "Destinations", st: "Libaka", fr: "Destinations" }, districts: ["thabatseka", "mokhotlong", "quthing", "qachasnek"], img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80" },
    { id: "lodging", title: { en: "Lodging", st: "Bolulo", fr: "Hébergement" }, districts: ["maseru", "leribe", "berea", "mafeteng"], img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80" },
    { id: "transport", title: { en: "Transport", st: "Dipalangwang", fr: "Transport" }, districts: ["maseru", "mohaleshoek", "mafeteng", "thabatseka"], img: "https://images.unsplash.com/photo-1551524160-4a36e4d077ef?w=900&q=80" },
    { id: "cuisine", title: { en: "Cuisine", st: "Dijo", fr: "Cuisine" }, districts: ["maseru", "leribe", "qachasnek", "mohaleshoek"], img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=80" },
    { id: "events", title: { en: "Events", st: "Diketsahalo", fr: "Événements" }, districts: ["maseru", "berea", "quthing", "thabatseka"], img: "https://images.unsplash.com/photo-1513475382583-d06e58bcb0e0?w=900&q=80" },
  ];

  const PLAN_ITEMS = [
    { id: "entering", title: { en: "Entering Lesotho", st: "Ho Kena Lesotho", fr: "Entrer au Lesotho" }, body: { en: "Start at Maseru's welcoming threshold. Breathe, check your documents, and let the highlands decide your rhythm.", st: "Qala mona Maseru. Phefumoloha, hlahloba ditokomane, mme maralla a tla laola morethetho wa hao.", fr: "Commencez à Maseru. Respirez, vérifiez vos documents, et laissez les Hauts-Plateaux guider votre rythme." }, districts: ["maseru"] },
    { id: "pay", title: { en: "How to Pay", st: "Mokgwa wa ho Lefa", fr: "Comment payer" }, body: { en: "Carry cash for remote stops. Keep receipts. Use card where possible; confirm before you commit.", st: "Tlisa tjhelete bakeng sa ditsi tse hole. Boloka ditlaleho. Sebelisa karete moo ho kgonehang; netefatsa pele o etsa qeto.", fr: "Gardez du cash pour les arrêts éloignés. Conservez les reçus. Carte si possible; confirmez avant." }, districts: ["maseru", "leribe", "berea", "mafeteng", "mohaleshoek", "quthing", "qachasnek", "mokhotlong", "thabatseka", "buthabuthe"] },
    { id: "tools", title: { en: "Helpful Tools", st: "Ditshebediso tse Molemo", fr: "Outils utiles" }, body: { en: "Offline maps, translation cards, and a tiny power bank. Your future self will thank you.", st: "Maps tse sa hlokeng marang-rang, dikarete tsa phetolelo, le power bank e nyane. Ka sebele o tla leboha wena wa ka moso.", fr: "Cartes hors-ligne, cartes de traduction et une petite batterie. Votre futur vous dira merci." }, districts: ["maseru", "thabatseka", "mokhotlong", "quthing"] },
    { id: "calls", title: { en: "Calls & Internet", st: "Mehala & Marangrang", fr: "Appels & internet" }, body: { en: "Coverage shifts with altitude. Download essentials before you climb; test signal at every rest stop.", st: "Kahare ya marang-rang e fetoha ka bophahamo. Dijo tsa bohlokwa di jarolle pele o nyoloha; leka lets'oao sebakeng se seng le se seng.", fr: "La couverture change avec l'altitude. Téléchargez l'essentiel avant de monter; testez le signal à chaque pause." }, districts: ["leribe", "mohaleshoek", "thabatseka", "quthing"] },
    { id: "pack", title: { en: "What to Pack", st: "Seo o Lokelang ho se Pakela", fr: "Que mettre dans sa valise" }, body: { en: "Layers for sudden weather, sun protection for highland glare, and sturdy shoes for stone-songs.", st: "Diaparo ka dikarolo bakeng sa boemo bo fetohang, tshireletso ya letsatsi bakeng sa kganya ya maralla, le dieta tse tiileng bakeng sa maeto a majoe.", fr: "Des couches pour la météo changeante, une protection solaire pour la lumière en altitude et des chaussures solides." }, districts: ["quthing", "mokhotlong", "thabatseka", "qachasnek"] },
    { id: "around", title: { en: "Getting Around", st: "Ho Fihla Hokae", fr: "Se déplacer" }, body: { en: "Shared taxis connect towns; 4x4 earns you the quiet roads. Build extra time for mountain detours.", st: "Diatla tsa batho ba bang di hokahanya metsana; 4x4 e o isa ditseleng tse kgutsitseng. Eketsa nako bakeng sa ditsela tsa thaba.", fr: "Les taxis partagés relient les villes; le 4x4 offre les routes calmes. Prévoyez du temps pour les détours." }, districts: ["maseru", "mohaleshoek", "mafeteng", "thabatseka", "mokhotlong"] },
    { id: "stay", title: { en: "Where to Stay", st: "O ka Lula Hokae", fr: "Où dormir" }, body: { en: "Choose base towns for convenience, or steep hides for true solitude. Confirm heating and water access.", st: "Kgetha metsana e le setsi bakeng sa bonolo, kapa dibaka tse phahameng bakeng sa bolutu. Netefatsa hore ho na le ho futhumala le metsi.", fr: "Choisissez une ville de base pour le confort, ou des retraites en altitude pour la solitude. Vérifiez chauffage et eau." }, districts: ["maseru", "leribe", "berea", "buthabuthe"] },
    { id: "health", title: { en: "Health & Safety", st: "Bophelo & Tshireletso", fr: "Santé & sécurité" }, body: { en: "Respect altitude. Hydrate early. Pack a small first-aid kit, and keep SOS contacts saved offline.", st: "Hlompha bophahamo. Noa metsi pele. Pakela kit ya thuso ya pele, mme boloka dinomoro tsa SOS esale pele ntle le marang-rang.", fr: "Respectez l'altitude. Hydratez-vous tôt. Emportez une trousse de secours et sauvegardez les contacts SOS hors-ligne." }, districts: ["thabatseka", "mokhotlong", "quthing"] },
    { id: "tickets", title: { en: "Attractions Ticketing", st: "Difetiso tsa Dikgahla", fr: "Billets & accès" }, body: { en: "Ask about entry fees and opening windows. Festivals may require advance confirmation.", st: "Botsa ka ditefiso le dibaka tsa ho kena. Diketsahalo di ka hloka netefatso pele.", fr: "Renseignez-vous sur les frais d'entrée et les horaires. Certains festivals demandent confirmation." }, districts: ["maseru", "morija", "berea"] },
    { id: "etiquette", title: { en: "Etiquette & Culture", st: "Boitshwaro & Setso", fr: "Étiquette & culture" }, body: { en: "Greetings are a door. Ask before you photograph. Let local guides set the tempo.", st: "Dumelisana ke tsela. Botsa pele o nka difoto. Etsa hore tataiso e be yona e behang morethetho.", fr: "Les salutations sont une porte. Demandez avant de photographier. Laissez les guides locaux donner le tempo." }, districts: ["maseru", "leribe", "quthing", "qachasnek", "buthabuthe"] },
  ];

  const CUISINE_ITEMS = [
    { id: "pap", title: { en: "Pap-ya-Maize", st: "Pap-ya-Maize", fr: "Pap-ya-Maïs" }, desc: { en: "Warm maize porridge—comfort against cold highland air.", st: "Porridge ya poone e mofuthu—boiketlo kgahlano le moya wa maralla.", fr: "Bouillie de maïs chaude—confort face à l'air froid d'altitude." }, district: "maseru", month: "aug", rating: 4.7, img: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=900&q=80" },
    { id: "moroho", title: { en: "Moroho Greens", st: "Moroho (Moroho)", fr: "Légumes Moroho" }, desc: { en: "Leafy greens cooked with care; bright as mountain sun.", st: "Meroho e phehilweng ka hloko; e kganyang jwaloka letsatsi la thaba.", fr: "Des feuilles mijotées avec soin; vives comme le soleil." }, district: "leribe", month: "may", rating: 4.6, img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900&q=80" },
    { id: "grilled", title: { en: "Roadside Grilled Maize", st: "Poone e Besitsweng", fr: "Maïs grillé au bord de la route" }, desc: { en: "Sweet smoke, roadside warmth, and a story in every bite.", st: "Mosi o monate, mofuthu tseleng, le pale ka nngwe le nngwe.", fr: "Fumée sucrée, chaleur au bord de la route—une histoire à chaque bouchée." }, district: "mohaleshoek", month: "jun", rating: 4.5, img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900&q=80" },
    { id: "stew", title: { en: "Hearty Stew Bowls", st: "Dijana tsa Mofuthu", fr: "Bols de ragoût" }, desc: { en: "Slow-simmered stews—when the wind gets serious.", st: "Dijana tse phehuwang butle—ha moya o qala ho tiea.", fr: "Ragoûts mijotés lentement—quand le vent devient sérieux." }, district: "thabatseka", month: "oct", rating: 4.6, img: "https://images.unsplash.com/photo-1604908554162-2d8f4b7f2c0d?w=900&q=80" },
  ];

  const EVENT_ITEMS = [
    { id: "morija", title: { en: "Morija Arts & Culture Festival", st: "Mokete wa Bonono Morija", fr: "Festival Arts & Culture à Morija" }, desc: { en: "Art, music, and community glow across days of celebration.", st: "Bonono, mmino le kganya ya setjhaba matsatsing a mokete.", fr: "Art, musique et lumière communautaire pendant plusieurs jours." }, district: "maseru", month: "mar", rating: 4.8, img: "https://images.unsplash.com/photo-1513475382583-d06e58bcb0e0?w=900&q=80" },
    { id: "harvest", title: { en: "Harvest Gatherings", st: "Dikopano tsa Kotulo", fr: "Rassemblements de récolte" }, desc: { en: "Late-season fairs—craft stalls, storytelling, and local plates.", st: "Dikopano tsa morao—di-stall tsa bonono, dipale, le dijo tsa lehae.", fr: "Foires de fin de saison—artisanat, histoires et assiettes locales." }, district: "berea", month: "sep", rating: 4.6, img: "https://images.unsplash.com/photo-1515162908340-cd0d5a0b7c9f?w=900&q=80" },
    { id: "blanket", title: { en: "Blanket & Heritage Week", st: "Beke ya Diphaephe le Setso", fr: "Semaine Couvertures & Patrimoine" }, desc: { en: "A cultural rhythm: woven blankets, speeches, and living traditions.", st: "Morethetho wa setso: diphaephe tse lohuweng, dipuo, le meetlo e phelang.", fr: "Un rythme culturel : couvertures tissées, discours et traditions vivantes." }, district: "leribe", month: "nov", rating: 4.7, img: "https://images.unsplash.com/photo-1520975958225-e3e3b52f1a9b?w=900&q=80" },
    { id: "trail-days", title: { en: "Highland Trail Days", st: "Matsatsi a Dipase tsa Maralla", fr: "Journées des sentiers d'altitude" }, desc: { en: "Guided hikes and river walks—follow maps, then let the landscape answer.", st: "Dihike tse etelwang pele le maeto a noka—tsamaea le mapa, naha e tla araba.", fr: "Randonnées guidées et promenades au bord de l'eau—suivez les cartes, puis la nature vous répond." }, district: "quthing", month: "apr", rating: 4.5, img: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f1d?w=900&q=80" },
  ];

  const TRANSPORT_OPTIONS = [
    {
      title: { en: "Shared Taxis", st: "Diatla tsa Batho ba Bang", fr: "Taxis partagés" },
      desc: { en: "Best for town-to-town hops. Negotiate clearly; depart when full.", st: "E molemo bakeng sa maeto a motseng ho ya motseng. Buisana hantle; tsamaya ha ho tletse.", fr: "Idéal pour les trajets ville à ville. Négociez clairement; partez quand c'est complet." },
      time: "30–90 min (varies)",
      safety: { en: "Confirm last departure and agree on fare before boarding.", st: "Netefatsa nako ya ho qetela ya ho tloha; dumellana tefisong pele o palama.", fr: "Confirmez l'heure de dernier départ et le tarif avant de monter." },
    },
    {
      title: { en: "Buses & Minibuses", st: "Libese", fr: "Bus & minibus" },
      desc: { en: "Comfort for longer stretches. Keep snacks and water for stops.", st: "Boiketlo bakeng sa ditsela tse telele. Tlisa dintho tsa ho ja le metsi.", fr: "Confort pour de longs trajets. Gardez de quoi grignoter et de l'eau." },
      time: "2–6 hrs (routes)",
      safety: { en: "Prefer daylight travel between towns when possible.", st: "Eya ka motsheare pakeng tsa metsana ha ho kgonehang.", fr: "Essayez de voyager en journée entre les villes." },
    },
    {
      title: { en: "4x4 Rentals", st: "4x4", fr: "Locations 4x4" },
      desc: { en: "For remote highland roads and flexible detours. Choose experienced drivers.", st: "Bakeng sa ditsela tsa hole tsa maralla le maeto a fapaneng. Kgetha mokganni ya nang le boiphihlelo.", fr: "Pour les routes éloignées et les détours. Choisissez des chauffeurs expérimentés." },
      time: "Half-day to full-day",
      safety: { en: "Road conditions change after rain—plan buffers and carry basics.", st: "Ditsela di fetoha kamora pula—rera sebaka sa nako, mme o be le ditokiso tsa thaere.", fr: "Les conditions changent après la pluie—prévoir des marges et du matériel basique." },
    },
  ];

  let threeDispose = null;

  function renderHeroLanguage() {
    const v = voice();
    const s = POETIC[v]?.heroSubtitle || POETIC.en.heroSubtitle;
    const el = document.getElementById(D.heroSubtitle);
    if (el) el.textContent = s;
  }

  function renderFeatures() {
    const host = safeEl(D.featuresGrid);
    if (!host) return;
    const v = voice();
    const extra = POETIC[v]?.exploreExtra || POETIC.en.exploreExtra;
    const descByKey = {
      places: {
        en: "From basalt cliffs to calm reservoir mirrors—let wonder lead your steps.",
        st: "Ho tloha maralleng a basalt ho ya matsheng a bonang ka bonolo—sebedisa kgahleho ho ebaete maoto a hao.",
        fr: "Des falaises de basalte aux miroirs paisibles du barrage—laissez l'émerveillement guider vos pas.",
      },
      cuisine: {
        en: "Pap-ya-maize, moroho greens, and roadside warmth—taste the kingdom's heartbeat.",
        st: "Pap-ya-maize, moroho, le mofuthu wa tseleng—ja mokgathala wa pelo ya naha.",
        fr: "Pap-ya-maïs, légumes moroho et chaleur au bord de la route—goûtez le cœur du royaume.",
      },
      culture: {
        en: "Blankets, stories, and craft that carry generations—listen like a friend, not a visitor.",
        st: "Diphaephe, dipale, le dihlahiswa tsa matsoho tse pholosang meloko—mamela jwaloka motswalle.",
        fr: "Couvertures, histoires et artisanat qui traversent les générations—écoutez comme un ami.",
      },
    };
    host.innerHTML = FEATURE_CARDS.map((f) => {
      const title = f.title[v] || f.title.en;
      const desc = descByKey[f.key]?.[v] || descByKey[f.key]?.en || "";
      return (
        `<article class="surface-card feature-card district-related" role="listitem" data-districts="${escapeHtml(f.districts)}">` +
        `<div class="feature-card__top"><h3 class="feature-card__title">${escapeHtml(title)}</h3>` +
        `<div class="feature-card__icon" aria-hidden="true">${escapeHtml(f.icon)}</div></div>` +
        `<p class="feature-card__desc">${escapeHtml(desc)}</p>` +
        `<div class="feature-card__extra">${escapeHtml(extra)}</div></article>`
      );
    }).join("");
  }

  function renderValuePoem() {
    const host = safeEl(D.valuePoem);
    if (!host) return;
    const v = voice();
    host.textContent = POETIC[v]?.value || POETIC.en.value;
  }

  function renderCategories() {
    const track = safeEl(D.categoryTrack);
    if (!track) return;
    const v = voice();
    track.innerHTML = CATEGORY_CARDS.map((c) => {
      const title = c.title[v] || c.title.en;
      const desc = POETIC[v]?.categories?.[c.id] || POETIC.en.categories[c.id];
      return (
        `<article class="surface-card category-card district-related" data-category="${escapeHtml(c.id)}" data-districts="${escapeHtml(c.districts.join(","))}">` +
        `<div class="category-card__media">` +
        `<img class="category-card__img" src="${c.img}" alt="${escapeHtml(title)}" loading="lazy" decoding="async"/>` +
        `<div class="category-card__overlay">` +
        `<h3 class="category-card__name">${escapeHtml(title)}</h3>` +
        `<p class="category-card__desc">${escapeHtml(desc)}</p></div></div>` +
        `<div class="category-card__footer">` +
        `<button type="button" class="btn btn-secondary btn-small js-see-more" data-see="${escapeHtml(c.id)}">See more</button></div></article>`
      );
    }).join("");
  }

  function renderPlanVisit() {
    const host = safeEl(D.visitGrid);
    if (!host) return;
    const v = voice();
    host.innerHTML = PLAN_ITEMS.map((it) => {
      const title = it.title[v] || it.title.en;
      const body = it.body[v] || it.body.en;
      return (
        `<article class="surface-card visit-item district-related" data-districts="${escapeHtml(it.districts.join(","))}">` +
        `<button type="button" class="visit-item__toggle" aria-expanded="false">` +
        `<span class="visit-item__title">${escapeHtml(title)}</span><span class="visit-item__chev" aria-hidden="true">⌄</span></button>` +
        `<div class="visit-item__body"><p class="visit-item__text">${escapeHtml(body)}</p></div></article>`
      );
    }).join("");
  }

  function renderTransport() {
    const host = safeEl(D.transportGrid);
    if (!host) return;
    const v = voice();
    host.innerHTML = TRANSPORT_OPTIONS.map((o) => {
      return (
        `<article class="surface-card transport-card">` +
        `<h3 class="transport-card__title">${escapeHtml(o.title[v] || o.title.en)}</h3>` +
        `<p class="transport-card__desc">${escapeHtml(o.desc[v] || o.desc.en)}</p>` +
        `<div class="transport-card__meta">` +
        `<div><strong>Time</strong>: ${escapeHtml(o.time)}</div>` +
        `<div><strong>Safety</strong>: ${escapeHtml(o.safety[v] || o.safety.en)}</div></div></article>`
      );
    }).join("");
  }

  function renderExplorer() {
    const monthSel = safeEl(D.explorerMonth);
    const districtSel = safeEl(D.explorerDistrict);
    const cuisineHost = safeEl(D.cuisineGrid);
    const eventsHost = safeEl(D.eventsGrid);
    if (!monthSel || !districtSel || !cuisineHost || !eventsHost) return;
    const v = voice();
    const month = monthSel.value || "all";
    const district = districtSel.value || "all";

    const cuis = CUISINE_ITEMS.filter(
      (x) => (month === "all" ? true : x.month === month) && (district === "all" ? true : x.district === district)
    );
    const evs = EVENT_ITEMS.filter(
      (x) => (month === "all" ? true : x.month === month) && (district === "all" ? true : x.district === district)
    );

    cuisineHost.innerHTML = cuis
      .map((it) => {
        const title = it.title[v] || it.title.en;
        const desc = it.desc[v] || it.desc.en;
        return (
          `<article class="surface-card explorer-card district-thing" data-district="${escapeHtml(it.district)}">` +
          `<div class="explorer-card__media">` +
          `<img src="${it.img}" alt="${escapeHtml(title)}" loading="lazy" decoding="async"/></div>` +
          `<div class="explorer-card__body">` +
          `<div class="explorer-card__rating"><span class="stars" aria-hidden="true">★★★★★</span>` +
          `<span class="rating-num">${it.rating.toFixed(1)}</span></div>` +
          `<h4 class="explorer-card__title">${escapeHtml(title)}</h4>` +
          `<p class="explorer-card__desc">${escapeHtml(desc)}</p></div></article>`
        );
      })
      .join("");

    eventsHost.innerHTML = evs
      .map((it) => {
        const title = it.title[v] || it.title.en;
        const desc = it.desc[v] || it.desc.en;
        return (
          `<article class="surface-card explorer-card district-thing" data-district="${escapeHtml(it.district)}">` +
          `<div class="explorer-card__media">` +
          `<img src="${it.img}" alt="${escapeHtml(title)}" loading="lazy" decoding="async"/></div>` +
          `<div class="explorer-card__body">` +
          `<div class="explorer-card__rating"><span class="stars" aria-hidden="true">★★★★★</span>` +
          `<span class="rating-num">${it.rating.toFixed(1)}</span></div>` +
          `<h4 class="explorer-card__title">${escapeHtml(title)}</h4>` +
          `<p class="explorer-card__desc">${escapeHtml(desc)}</p></div></article>`
        );
      })
      .join("");
  }

  function renderAll() {
    renderHeroLanguage();
    renderFeatures();
    renderValuePoem();
    renderCategories();
    renderPlanVisit();
    renderTransport();
    initExplorerDistrictOptions();
    renderExplorer();
  }

  function initExplorerDistrictOptions() {
    const districtSel = safeEl(D.explorerDistrict);
    if (!districtSel) return;
    if (districtSel.options.length) return;
    const plannerDistrictSel = document.getElementById("district-dropdown");
    const keys = plannerDistrictSel ? [...plannerDistrictSel.options].map((o) => ({ value: o.value, label: o.textContent })) : [];
    districtSel.innerHTML = `<option value="all">All districts</option>` + keys.map((k) => `<option value="${escapeHtml(k.value)}">${escapeHtml(k.label)}</option>`).join("");
    districtSel.value = plannerDistrictSel?.value || "maseru";
  }

  function setupCategorySlider() {
    const track = safeEl(D.categoryTrack);
    const prevBtn = safeEl(D.catPrev);
    const nextBtn = safeEl(D.catNext);
    if (!track || !prevBtn || !nextBtn) return;

    function scrollCards(dir) {
      const card = track.querySelector(".category-card");
      const w = card ? card.getBoundingClientRect().width + 16 : 320;
      track.scrollBy({ left: dir * w, behavior: "smooth" });
    }

    prevBtn.addEventListener("click", () => scrollCards(-1));
    nextBtn.addEventListener("click", () => scrollCards(1));

    track.addEventListener("click", (e) => {
      const see = e.target.closest(".js-see-more");
      if (!see) return;
      const id = see.dataset.see;
      const map = {
        destinations: "filter-slider",
        lodging: "map",
        transport: "transport-safety",
        cuisine: "cuisine-events",
        events: "cuisine-events",
      };
      const targetId = map[id] || "main-map";
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function setupPlanVisitToggles() {
    const host = safeEl(D.visitGrid);
    if (!host) return;
    host.addEventListener("click", (e) => {
      const btn = e.target.closest(".visit-item__toggle");
      if (!btn) return;
      const card = btn.closest(".visit-item");
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      card.classList.toggle("is-open", !expanded);
    });
  }

  function setupExplorerFilters() {
    const monthSel = safeEl(D.explorerMonth);
    const districtSel = safeEl(D.explorerDistrict);
    if (!monthSel || !districtSel) return;
    monthSel.addEventListener("change", () => renderExplorer());
    districtSel.addEventListener("change", () => renderExplorer());
  }

  function showToast(text) {
    let toast = document.getElementById("kq-toast");
    if (toast) toast.remove();
    toast = document.createElement("div");
    toast.id = "kq-toast";
    toast.className = "kq-toast";
    toast.setAttribute("role", "status");
    toast.textContent = text;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("kq-toast--hide");
      setTimeout(() => toast.remove(), 500);
    }, 3200);
  }

  function setupSocialSharingAndReviews() {
    const shareFacebook = safeEl(D.shareFacebook);
    const shareWhatsapp = safeEl(D.shareWhatsapp);
    const shareTwitter = safeEl(D.shareTwitter);
    const shareCopy = safeEl(D.shareCopy);
    const vrBtn = safeEl(D.btnVRPreview);
    const vrPanel = document.getElementById("vr-panel");
    const vrClose = document.getElementById("btn-vr-close");

    function pageUrl() {
      return window.location.href.split("#")[0];
    }

    function openShare(platform) {
      const u = pageUrl();
      const text = encodeURIComponent("Explore Lesotho with KingdomQuest.");
      if (platform === "facebook") {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}`, "_blank", "noopener");
      } else if (platform === "whatsapp") {
        window.open(`https://wa.me/?text=${text}%20${encodeURIComponent(u)}`, "_blank", "noopener");
      } else if (platform === "twitter") {
        window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(u)}`, "_blank", "noopener");
      }
    }

    shareFacebook?.addEventListener("click", () => openShare("facebook"));
    shareWhatsapp?.addEventListener("click", () => openShare("whatsapp"));
    shareTwitter?.addEventListener("click", () => openShare("twitter"));

    shareCopy?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pageUrl());
        document.getElementById("smart-alerts")?.dispatchEvent(new CustomEvent("kq:copied"));
        showToast("Link copied.");
      } catch {
        alert("Copy not available.");
      }
    });

    function openVr() {
      if (!vrPanel) return;
      vrPanel.hidden = false;
      vrBtn?.setAttribute("aria-expanded", "true");
      initHighlandsThree();
      vrPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function closeVr() {
      if (!vrPanel) return;
      vrPanel.hidden = true;
      vrBtn?.setAttribute("aria-expanded", "false");
      disposeThree();
    }

    vrBtn?.addEventListener("click", () => {
      if (vrPanel?.hidden) openVr();
      else closeVr();
    });
    vrClose?.addEventListener("click", closeVr);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && vrPanel && !vrPanel.hidden) closeVr();
    });

    const nameEl = safeEl(D.reviewName);
    const textEl = safeEl(D.reviewText);
    const submitBtn = safeEl(D.btnSubmitReview);
    const clearBtn = safeEl(D.btnClearReviews);
    const list = safeEl(D.reviewsList);
    if (!submitBtn || !clearBtn || !list) return;

    const loadReviews = () => {
      try {
        return JSON.parse(localStorage.getItem(LS_REVIEWS) || "[]");
      } catch {
        return [];
      }
    };
    const saveReviews = (reviews) => {
      try {
        localStorage.setItem(LS_REVIEWS, JSON.stringify(reviews));
      } catch {
        /* ignore */
      }
    };

    const renderReviews = () => {
      const reviews = loadReviews();
      if (!reviews.length) {
        list.innerHTML = `<p class="muted">No reviews yet.</p>`;
        return;
      }
      list.innerHTML = reviews
        .map((r) => {
          return (
            `<article class="review-item surface-card"><div class="review-item__name">${escapeHtml(r.name || "Traveler")}</div>` +
            `<p class="review-item__text">${escapeHtml(r.text || "")}</p></article>`
          );
        })
        .join("");
    };

    renderReviews();

    submitBtn.addEventListener("click", () => {
      const n = (nameEl?.value || "").trim() || "Traveler";
      const t = (textEl?.value || "").trim();
      if (!t) return;
      const reviews = loadReviews();
      reviews.unshift({ name: n, text: t, at: Date.now() });
      saveReviews(reviews.slice(0, 30));
      if (textEl) textEl.value = "";
      renderReviews();
    });

    clearBtn.addEventListener("click", () => {
      if (!confirm("Clear saved reviews?")) return;
      saveReviews([]);
      renderReviews();
    });
  }

  async function initHighlandsThree() {
    const container = document.getElementById("kq-three-root");
    if (!container || threeDispose) return;

    try {
      const THREE = await import("https://unpkg.com/three@0.160.0/build/three.module.js");
      const { OrbitControls } = await import("https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js");
      const { VRButton } = await import("https://unpkg.com/three@0.160.0/examples/jsm/webxr/VRButton.js");

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x1a1432);
      scene.fog = new THREE.Fog(0x1a1432, 10, 48);

      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
      camera.position.set(2.5, 3.8, 14);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(container.clientWidth, Math.max(280, container.clientHeight));
      renderer.xr.enabled = true;
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.minDistance = 6;
      controls.maxDistance = 28;
      controls.maxPolarAngle = Math.PI / 2 - 0.06;
      controls.target.set(0, 1.4, -2);

      scene.add(new THREE.AmbientLight(0xc4b5fd, 0.5));
      const sun = new THREE.DirectionalLight(0xfff5e6, 1.05);
      sun.position.set(10, 22, 12);
      scene.add(sun);

      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(96, 96),
        new THREE.MeshStandardMaterial({ color: 0x2d4a3e, roughness: 0.92, metalness: 0.05 })
      );
      ground.rotation.x = -Math.PI / 2;
      scene.add(ground);

      const matRock = new THREE.MeshStandardMaterial({ color: 0x5a5368, flatShading: true, roughness: 0.88 });
      const matSnow = new THREE.MeshStandardMaterial({ color: 0xeef3ff, flatShading: true, roughness: 0.7 });

      for (let i = 0; i < 14; i++) {
        const h = 2.2 + Math.random() * 4.2;
        const r = 1.1 + Math.random() * 1.8;
        const geo = new THREE.ConeGeometry(r, h, 7);
        const m = new THREE.Mesh(geo, matRock);
        const x = (Math.random() - 0.5) * 32;
        const z = (Math.random() - 0.5) * 24 - 3;
        m.position.set(x, h / 2, z);
        scene.add(m);
        if (h > 4) {
          const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.45, h * 0.22, 7), matSnow);
          cap.position.set(x, h - h * 0.1, z);
          scene.add(cap);
        }
      }

      const trailPts = [];
      for (let i = 0; i < 48; i++) {
        trailPts.push(new THREE.Vector3(Math.sin(i * 0.28) * 7, 0.12, -10 + i * 0.42));
      }
      const trailGeo = new THREE.BufferGeometry().setFromPoints(trailPts);
      scene.add(new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: 0xfbbf24 })));

      const xrHost = document.getElementById("btn-webxr");
      if (xrHost && navigator.xr) {
        navigator.xr.isSessionSupported("immersive-vr").then((ok) => {
          if (!ok || !xrHost.parentNode) return;
          xrHost.hidden = false;
          const vb = VRButton.createButton(renderer);
          vb.classList.add("kq-vr-button");
          xrHost.replaceWith(vb);
        });
      }

      function onResize() {
        if (!container.isConnected) return;
        const w = container.clientWidth;
        const h = Math.max(260, container.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
      window.addEventListener("resize", onResize);

      renderer.setAnimationLoop(() => {
        controls.update();
        renderer.render(scene, camera);
      });

      const resetBtn = document.getElementById("btn-three-reset");
      resetBtn?.addEventListener("click", () => {
        camera.position.set(2.5, 3.8, 14);
        controls.target.set(0, 1.4, -2);
        controls.update();
      });

      threeDispose = () => {
        window.removeEventListener("resize", onResize);
        renderer.setAnimationLoop(null);
        controls.dispose();
        renderer.dispose();
        container.innerHTML = "";
        threeDispose = null;
      };
    } catch (e) {
      console.error(e);
      container.innerHTML = `<p class="vr-error" role="alert">3D preview could not load. Check your connection and WebGL support.</p>`;
    }
  }

  function disposeThree() {
    if (typeof threeDispose === "function") threeDispose();
  }

  function setupHeroBackgroundSlider() {
    const bg = safeEl("hero-bg");
    const thumbsHost = safeEl("hero-thumbs");
    const kicker = safeEl("hero-kicker");
    const title = safeEl("hero-detail-title");
    const desc = safeEl("hero-detail-desc");
    const explore = safeEl("hero-explore-more");
    const pauseBtn = safeEl("hero-pause");
    if (!bg || !thumbsHost || !kicker || !title || !desc || !explore || !pauseBtn) return;

    const slides = [...bg.querySelectorAll(".hero-bg__slide")];
    if (!slides.length) return;

    const pretty = {
      destinations: "Destinations",
      cuisine: "Cuisine",
      transport: "Transport",
      lodging: "Lodging",
      events: "Events",
    };

    let idx = Math.max(0, slides.findIndex((s) => s.classList.contains("is-active")));
    if (idx < 0) idx = 0;
    let paused = false;
    let timer = null;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    thumbsHost.innerHTML = slides
      .map((s, i) => {
        const img = (s.style.backgroundImage || "").replace(/^url\(["']?/, "").replace(/["']?\)$/, "");
        return `<button type="button" class="hero-thumb ${i === idx ? "is-active" : ""}" role="tab" aria-selected="${i === idx}" aria-label="${escapeHtml(pretty[s.dataset.key] || "Slide")} ${i + 1}" style="background-image:url('${escapeHtml(img)}')"></button>`;
      })
      .join("");

    const thumbs = [...thumbsHost.querySelectorAll(".hero-thumb")];

    function apply(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach((s, si) => s.classList.toggle("is-active", si === idx));
      thumbs.forEach((t, ti) => {
        t.classList.toggle("is-active", ti === idx);
        t.setAttribute("aria-selected", String(ti === idx));
      });

      const s = slides[idx];
      const key = s.dataset.key || "destinations";
      kicker.textContent = pretty[key] || key;
      title.textContent = s.dataset.title || "";
      desc.textContent = s.dataset.desc || "";
      explore.setAttribute("href", s.dataset.target || "#filter-slider");
    }

    thumbs.forEach((t, i) =>
      t.addEventListener("click", () => {
        apply(i);
      })
    );

    function start() {
      if (timer || paused || reduceMotion) return;
      timer = window.setInterval(() => apply(idx + 1), 7000);
    }
    function stop() {
      if (!timer) return;
      window.clearInterval(timer);
      timer = null;
    }

    pauseBtn.addEventListener("click", () => {
      paused = !paused;
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.textContent = paused ? "Play rotation" : "Pause rotation";
      if (paused) stop();
      else start();
    });

    const hero = document.querySelector(".hero-bar");
    hero?.addEventListener("mouseenter", stop);
    hero?.addEventListener("mouseleave", () => start());

    apply(idx);
    if (!reduceMotion) start();
  }

  function setupShowcaseSwiper() {
    const el = safeEl("kq-showcase-swiper");
    if (!el) return;
    const SwiperCtor = window.Swiper;
    if (typeof SwiperCtor !== "function") return;

    // eslint-disable-next-line no-new
    new SwiperCtor(el, {
      slidesPerView: 1,
      spaceBetween: 16,
      loop: true,
      speed: 600,
      autoplay: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? false
        : { delay: 5200, disableOnInteraction: true, pauseOnMouseEnter: true },
      pagination: { el: el.querySelector(".swiper-pagination"), clickable: true },
      navigation: {
        nextEl: el.querySelector(".swiper-button-next"),
        prevEl: el.querySelector(".swiper-button-prev"),
      },
      breakpoints: {
        640: { slidesPerView: 1.15, centeredSlides: true },
        960: { slidesPerView: 1.35, centeredSlides: true },
      },
    });
  }

  function setupRevealAnimations() {
    const nodes = [...document.querySelectorAll(".reveal")];
    if (!nodes.length) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );
    nodes.forEach((n) => io.observe(n));
  }

  function setupDarkMode() {
    const btn = safeEl(D.toggleDark);
    if (!btn) return;
    let saved = "";
    try {
      saved = localStorage.getItem("kq_theme") || "";
    } catch {
      saved = "";
    }
    if (saved) document.body.dataset.theme = saved;

    function apply() {
      const isLight = document.body.dataset.theme === "light";
      btn.setAttribute("aria-pressed", String(isLight));
      btn.textContent = isLight ? "Dark mode" : "Light mode";
    }
    apply();

    btn.addEventListener("click", () => {
      const next = document.body.dataset.theme === "light" ? "dark" : "light";
      document.body.dataset.theme = next === "dark" ? "" : "light";
      try {
        localStorage.setItem("kq_theme", document.body.dataset.theme || "");
      } catch {
        /* ignore */
      }
      apply();
    });
  }

  function setupFontScale() {
    const dec = safeEl("font-dec");
    const inc = safeEl("font-inc");
    if (!dec || !inc) return;

    const root = document.documentElement;
    let scale = 1;
    try {
      scale = parseFloat(localStorage.getItem("kq_font_scale") || "1");
    } catch {
      scale = 1;
    }
    scale = Number.isFinite(scale) ? scale : 1;
    scale = Math.min(1.2, Math.max(0.9, scale));
    root.style.setProperty("--font-scale", String(scale));

    function apply(next) {
      scale = Math.min(1.2, Math.max(0.9, next));
      root.style.setProperty("--font-scale", String(scale));
      try {
        localStorage.setItem("kq_font_scale", String(scale));
      } catch {
        /* ignore */
      }
    }

    dec.addEventListener("click", () => apply(scale - 0.05));
    inc.addEventListener("click", () => apply(scale + 0.05));
  }

  function setupAssistantChat() {
    const thread = document.getElementById("chat-thread");
    const input = document.getElementById("chat-input");
    const send = document.getElementById("btn-send");
    const reset = document.getElementById("btn-reset-chat");
    const voice = document.getElementById("btn-voice");
    if (!thread || !input || !send) return;

    function appendMsg(who, text, tag) {
      const row = document.createElement("div");
      row.className = `msg ${who}`;
      row.innerHTML =
        `<div class="avatar" aria-hidden="true">${who === "user" ? "You" : "AI"}</div>` +
        `<div class="bubble"><div class="meta"><span class="who">${who === "user" ? "You" : "Assistant"}</span>` +
        (tag ? `<span class="tag">${escapeHtml(tag)}</span>` : "") +
        `</div><p>${escapeHtml(text)}</p></div>`;
      thread.appendChild(row);
      thread.scrollTop = thread.scrollHeight;
    }

    function mockReply(q) {
      const low = q.toLowerCase();
      if (/plan|itinerary|day/i.test(low)) return "Try generating an itinerary from the form, then ask me to tighten pacing or swap nature for heritage.";
      if (/food|cuisine|eat/i.test(low)) return "Sample pap-ya-maize with moroho; ask markets in Maseru for seasonal fruit and roasted maize by the road.";
      if (/safe|weather|pass/i.test(low)) return "Build buffer time on mountain passes, carry layers, and avoid night drives on gravel after rain.";
      if (/pack|bag/i.test(low)) return "Pack a warm mid-layer, sun protection, reusable water, and a small first-aid kit—altitude sneaks up on you.";
      return "I'm a demo assistant: connect app.js to your model APIs. Meanwhile, use the planner form and map toggles to shape your trip.";
    }

    function sendMsg() {
      const q = input.value.trim();
      if (!q) return;
      appendMsg("user", q, "");
      input.value = "";
      setTimeout(() => appendMsg("ai", mockReply(q), "Demo"), 380);
    }

    send.addEventListener("click", sendMsg);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendMsg();
      }
    });

    reset?.addEventListener("click", () => {
      thread.innerHTML = "";
      appendMsg("ai", "Chat cleared. Ask anything about Lesotho travel.", "Demo");
    });

    voice?.addEventListener("click", () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        showToast("Voice input not supported in this browser.");
        return;
      }
      const r = new SR();
      r.lang = document.documentElement.lang || "en-US";
      r.onresult = (ev) => {
        input.value = ev.results[0][0].transcript;
      };
      r.start();
    });

    document.getElementById("chip-row")?.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      const prompts = {
        plan: "Help me plan a balanced 4-day trip in Lesotho.",
        food: "What should I eat in the highlands?",
        safety: "What safety tips matter on mountain roads?",
        packing: "What should I pack for variable weather?",
      };
      const key = chip.getAttribute("data-chip");
      input.value = prompts[key] || "";
      input.focus();
    });

    appendMsg("ai", "Welcome. I'm a local demo—ask about routes, food, or pacing.", "Demo");
  }

  function setupTripIO() {
    const share = document.getElementById("btn-share");
    const imp = document.getElementById("btn-import");
    const exp = document.getElementById("btn-export-json");
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json";
    input.className = "sr-only";
    input.setAttribute("aria-hidden", "true");
    document.body.appendChild(input);

    share?.addEventListener("click", async () => {
      try {
        const trip = {
          exportedAt: new Date().toISOString(),
          district: document.getElementById("district-dropdown")?.value,
          days: window.__KQ_TRIP_DAYS || [],
        };
        await navigator.clipboard.writeText(JSON.stringify(trip, null, 2));
        showToast("Trip JSON copied to clipboard.");
      } catch {
        showToast("Could not copy trip.");
      }
    });

    exp?.addEventListener("click", () => {
      const trip = {
        exportedAt: new Date().toISOString(),
        district: document.getElementById("district-dropdown")?.value,
        days: window.__KQ_TRIP_DAYS || [],
      };
      const blob = new Blob([JSON.stringify(trip, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "kingdomquest-trip.json";
      a.click();
      URL.revokeObjectURL(a.href);
    });

    imp?.addEventListener("click", () => input.click());
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          JSON.parse(String(reader.result));
          showToast("Import validated — wire this to app state in app.js for full restore.");
        } catch {
          showToast("Invalid JSON file.");
        }
      };
      reader.readAsText(file);
      input.value = "";
    });
  }

  function safeEl(id) {
    return document.getElementById(id);
  }

  function parseDistrictKeys(el) {
    if (!el) return [];
    if (el.dataset.district) return [el.dataset.district.trim()].filter(Boolean);
    return (el.dataset.districts || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function wireDistrictMapHover() {
    const bridge = () => window.__KQ_MAP_BRIDGE;

    function attach(root) {
      if (!root || root.dataset.kqMapHoverWired) return;
      root.dataset.kqMapHoverWired = "1";
      let active = null;

      root.addEventListener("pointerover", (e) => {
        const card = e.target.closest(".district-related, .district-thing[data-district]");
        if (!card || !root.contains(card)) return;
        const b = bridge();
        if (!b || typeof b.highlightDistrictHover !== "function") return;
        if (active === card) return;
        if (active) b.highlightDistrictHover(parseDistrictKeys(active), false);
        active = card;
        const keys = parseDistrictKeys(card);
        if (!keys.length) return;
        b.highlightDistrictHover(keys, true);
        if (typeof b.focusMapOnDistricts === "function") b.focusMapOnDistricts(keys);
      });

      root.addEventListener("pointerout", (e) => {
        const card = e.target.closest(".district-related, .district-thing[data-district]");
        if (!card || !root.contains(card)) return;
        const next = e.relatedTarget;
        if (next && card.contains(next)) return;
        const b = bridge();
        if (active === card && b && typeof b.highlightDistrictHover === "function") {
          b.highlightDistrictHover(parseDistrictKeys(card), false);
          active = null;
        }
      });

      root.addEventListener("pointerleave", (e) => {
        if (e.relatedTarget && root.contains(e.relatedTarget)) return;
        const b = bridge();
        if (active && b && typeof b.highlightDistrictHover === "function") {
          b.highlightDistrictHover(parseDistrictKeys(active), false);
          active = null;
        }
      });
    }

    ["features-grid", "category-track", "visit-grid", "cuisine-grid", "events-grid"].forEach((id) => {
      attach(document.getElementById(id));
    });
  }

  function boot() {
    renderAll();
    wireDistrictMapHover();
    setupCategorySlider();
    setupPlanVisitToggles();
    setupExplorerFilters();
    setupSocialSharingAndReviews();
    setupRevealAnimations();
    setupDarkMode();
    setupFontScale();
    setupShowcaseSwiper();
    setupHeroBackgroundSlider();
    setupAssistantChat();
    setupTripIO();

    safeEl("btn-why-quest")?.addEventListener("click", () => {
      safeEl("plan-visit")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const sel = safeEl(LANG_SELECT_ID);
    sel?.addEventListener("change", () => renderAll());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();