        // ============================================
        // I18N (5 languages incl. Mandarin)
        // ============================================
        const I18N = {
            en: {
                meta: { name: "English", dir: "ltr", htmlLang: "en" },
                ui: {
                    appBrand: "🌍 TourGuide Deluxe",
                    langLabel: "🌐 Language",
                    navWelcome: "👤 Welcome:",
                    navPoints: "Points:",
                    navLevel: "Level:",
                    heroTitle: "🌟 Discover the World",
                    heroSubtitle: "Your Ultimate Interactive Tour Experience",
                    welcomeTitle: "Start Your Adventure",
                    statLocations: "📍 Locations",
                    statRewards: "🎁 Rewards",
                    statAIGuide: "🎙️ AI Guide",
                    statFeatures: "⭐ Features",
                    welcomeExplorer: "Welcome, Explorer!",
                    nameLabel: "Your Name",
                    namePlaceholder: "Enter your name...",
                    selectDestinationBtn: "🗺️ Select Destination",
                    chooseDestinationTitle: "🗺️ Choose Your Destination",
                    beginTourBtn: "🚀 Begin Tour",
                    backBtn: "⬅️ Back",
                    tourInProgress: "🎬 Tour in Progress",
                    tourProgressLabel: "Tour Progress",
                    start: "▶️ Start",
                    pause: "⏸️ Pause",
                    resume: "▶️ Resume",
                    repeat: "🔄 Repeat",
                    save: "💾 Save",
                    end: "❌ End",
                    liveBroadcastingTitle: "📺 Live Broadcasting",
                    livestreamPlaceholder: "Placeholder Stream",
                    loginFacebook: "📱 Login Facebook",
                    loginTiktok: "🎵 Login TikTok",
                    loginYoutube: "🔑 Login YouTube",
                    shareYourTour: "📤 Share your tour:",
                    shareBtn: "Share on Social Media",
                    healthTitle: "❤️ Live Health Monitoring",
                    connectDevice: "🔌 Connect Device",
                    disconnectDevice: "🔌 Disconnect Device",
                    heartRateTitle: "❤️ Heart Rate",
                    oxygenTitle: "💨 Oxygen Level",
                    stepsTitle: "👟 Steps",
                    stepsUnit: "steps",
                    todayActivityTitle: "📊 Today's Activity",
                    heartAvgLabel: "Heart Rate Average",
                    oxygenAvgLabel: "Oxygen Level",
                    stepsProgressLabel: "Steps Progress",
                    disconnected: "Disconnected",
                    connected: "Connected",
                    levelNovice: "Novice",
                    levelIntermediate: "Intermediate",
                    levelAdvanced: "Advanced",
                    levelLegendary: "Legendary Explorer"
                },
                toasts: {
                    enterName: "Please enter your name!",
                    niceToMeetYou: (name) => `Nice to meet you, ${name}!`,
                    selectLocationFirst: "Please select a location first!",
                    locationSelected: (name) => `📍 ${name} selected!`,
                    tourBegins: (name) => `🚀 Tour of ${name} begins!`,
                    tourStarted: "🚀 Tour started! Enjoy the narration...",
                    tourPaused: "⏸️ Tour paused",
                    tourResumed: "▶️ Tour resumed!",
                    tourReset: "🔄 Tour reset! Ready to explore again.",
                    tourSaved: "💾 Tour saved successfully!",
                    copied: "📤 Copied to clipboard!",
                    endTourConfirm: "End the tour?",
                    tourEnded: "Tour ended! Thank you for visiting! 👋",
                    switchedTo: (platformLabel) => `📺 Switched to ${platformLabel}`,
                    loggingIn: (platformLabel) => `📱 Logging into ${platformLabel}... Connected! ✅`,
                    pointsEarned: (pts) => `✨ +${pts} points earned!`,
                    deviceConnected: "🔌 Device connected! Monitoring started.",
                    deviceDisconnected: "🔌 Device disconnected",
                    heartElevated: "⚠️ Heart rate elevated!",
                    oxygenLow: "⚠️ Oxygen level low!",
                    welcome: "👋 Welcome to TourGuide Deluxe! Enter your name to begin.",
                    tourComplete: "🎉 Tour Complete! Amazing journey!"
                },
                platforms: { facebook: "Facebook", tiktok: "TikTok", youtube: "YouTube" },
                locations: [
                    {
                        name: "Ancient Temple",
                        shortDesc: "Discover magnificent ancient architecture",
                        narration: "Welcome to the Ancient Temple—an enduring masterpiece of devotion and design. Notice the intricate carvings and the timeless patterns of light across stone. Every step echoes centuries of stories, wisdom, and wonder."
                    },
                    {
                        name: "Mountain Peak",
                        shortDesc: "Reach breathtaking panoramic views",
                        narration: "You’ve reached the Mountain Peak. Breathe in crisp air and take in vast horizons, layered ridgelines, and drifting clouds. This is the feeling of elevation—both in view and in spirit."
                    },
                    {
                        name: "Tropical Beach",
                        shortDesc: "Relax on pristine crystal-clear waters",
                        narration: "Welcome to the Tropical Beach. Soft sand, turquoise water, and a gentle wave rhythm set the pace. Let the breeze and sunlight slow time as you reset and recharge."
                    },
                    {
                        name: "Dense Forest",
                        shortDesc: "Explore magical exotic wildlife",
                        narration: "You’ve entered the Dense Forest—alive with birdsong, hidden trails, and dappled light. Watch for subtle movement in the undergrowth and listen to nature’s layered chorus."
                    },
                    {
                        name: "Hidden Waterfall",
                        shortDesc: "Discover cascading crystal pools",
                        narration: "You’ve discovered the Hidden Waterfall. Mist cools the air as water thunders into clear pools below. Stand still—rainbows often appear when sunlight meets spray."
                    },
                    {
                        name: "Ancient Ruins",
                        shortDesc: "Uncover mysteries of lost civilization",
                        narration: "Welcome to the Ancient Ruins. Weathered stone and creeping ivy hint at grandeur long past. Each corridor invites questions: who lived here, what they believed, and why they vanished."
                    }
                ],
                narratorSegments: [
                    "The journey begins with wonder and anticipation...",
                    "As you venture deeper, mysteries unfold before you...",
                    "The landscape reveals its hidden treasures...",
                    "Every step brings new discoveries and revelations...",
                    "The essence of this place becomes clearer now...",
                    "Time seems to slow as you absorb the majesty...",
                    "Connection with the ancient energy intensifies...",
                    "The final chapters of this incredible experience...",
                    "A moment of profound understanding arrives...",
                    "Your journey reaches its triumphant conclusion!"
                ]
            },

            es: {
                meta: { name: "Español", dir: "ltr", htmlLang: "es" },
                ui: {
                    appBrand: "🌍 TourGuide Deluxe",
                    langLabel: "🌐 Idioma",
                    navWelcome: "👤 Bienvenido:",
                    navPoints: "Puntos:",
                    navLevel: "Nivel:",
                    heroTitle: "🌟 Descubre el mundo",
                    heroSubtitle: "Tu experiencia de tour interactiva definitiva",
                    welcomeTitle: "Comienza tu aventura",
                    statLocations: "📍 Lugares",
                    statRewards: "🎁 Recompensas",
                    statAIGuide: "🎙️ Guía IA",
                    statFeatures: "⭐ Funciones",
                    welcomeExplorer: "¡Bienvenido, explorador!",
                    nameLabel: "Tu nombre",
                    namePlaceholder: "Escribe tu nombre...",
                    selectDestinationBtn: "🗺️ Elegir destino",
                    chooseDestinationTitle: "🗺️ Elige tu destino",
                    beginTourBtn: "🚀 Iniciar tour",
                    backBtn: "⬅️ Atrás",
                    tourInProgress: "🎬 Tour en curso",
                    tourProgressLabel: "Progreso del tour",
                    start: "▶️ Iniciar",
                    pause: "⏸️ Pausar",
                    resume: "▶️ Reanudar",
                    repeat: "🔄 Repetir",
                    save: "💾 Guardar",
                    end: "❌ Terminar",
                    liveBroadcastingTitle: "📺 Transmisión en vivo",
                    livestreamPlaceholder: "Transmisión de ejemplo",
                    loginFacebook: "📱 Iniciar Facebook",
                    loginTiktok: "🎵 Iniciar TikTok",
                    loginYoutube: "🔑 Iniciar YouTube",
                    shareYourTour: "📤 Comparte tu tour:",
                    shareBtn: "Compartir en redes",
                    healthTitle: "❤️ Monitoreo de salud en vivo",
                    connectDevice: "🔌 Conectar dispositivo",
                    disconnectDevice: "🔌 Desconectar dispositivo",
                    heartRateTitle: "❤️ Frecuencia cardíaca",
                    oxygenTitle: "💨 Nivel de oxígeno",
                    stepsTitle: "👟 Pasos",
                    stepsUnit: "pasos",
                    todayActivityTitle: "📊 Actividad de hoy",
                    heartAvgLabel: "Promedio cardíaco",
                    oxygenAvgLabel: "Nivel de oxígeno",
                    stepsProgressLabel: "Progreso de pasos",
                    disconnected: "Desconectado",
                    connected: "Conectado",
                    levelNovice: "Novato",
                    levelIntermediate: "Intermedio",
                    levelAdvanced: "Avanzado",
                    levelLegendary: "Explorador legendario"
                },
                toasts: {
                    enterName: "¡Por favor escribe tu nombre!",
                    niceToMeetYou: (name) => `¡Encantado, ${name}!`,
                    selectLocationFirst: "¡Primero selecciona un lugar!",
                    locationSelected: (name) => `📍 ¡${name} seleccionado!`,
                    tourBegins: (name) => `🚀 ¡Empieza el tour de ${name}!`,
                    tourStarted: "🚀 ¡Tour iniciado! Disfruta la narración...",
                    tourPaused: "⏸️ Tour en pausa",
                    tourResumed: "▶️ ¡Tour reanudado!",
                    tourReset: "🔄 Tour reiniciado. Listo para explorar.",
                    tourSaved: "💾 ¡Tour guardado con éxito!",
                    copied: "📤 ¡Copiado al portapapeles!",
                    endTourConfirm: "¿Terminar el tour?",
                    tourEnded: "Tour terminado. ¡Gracias por visitar! 👋",
                    switchedTo: (platformLabel) => `📺 Cambiado a ${platformLabel}`,
                    loggingIn: (platformLabel) => `📱 Iniciando sesión en ${platformLabel}... ¡Conectado! ✅`,
                    pointsEarned: (pts) => `✨ +${pts} puntos`,
                    deviceConnected: "🔌 Dispositivo conectado. Monitoreo iniciado.",
                    deviceDisconnected: "🔌 Dispositivo desconectado",
                    heartElevated: "⚠️ ¡Frecuencia cardíaca alta!",
                    oxygenLow: "⚠️ ¡Oxígeno bajo!",
                    welcome: "👋 ¡Bienvenido a TourGuide Deluxe! Escribe tu nombre para comenzar.",
                    tourComplete: "🎉 ¡Tour completo! ¡Gran viaje!"
                },
                platforms: { facebook: "Facebook", tiktok: "TikTok", youtube: "YouTube" },
                locations: [
                    { name: "Templo antiguo", shortDesc: "Descubre arquitectura antigua magnífica", narration: "Bienvenido al Templo antiguo. Observa los grabados y la luz sobre la piedra: cada paso guarda siglos de historias y asombro." },
                    { name: "Cima de la montaña", shortDesc: "Alcanza vistas panorámicas increíbles", narration: "Has llegado a la cima. Respira aire fresco y contempla horizontes infinitos, cordilleras y nubes danzantes." },
                    { name: "Playa tropical", shortDesc: "Relájate en aguas cristalinas", narration: "Arena suave, agua turquesa y brisa cálida. Deja que el ritmo de las olas marque tu descanso." },
                    { name: "Bosque denso", shortDesc: "Explora vida silvestre exótica", narration: "Entra al bosque: senderos ocultos, luz filtrada y un coro de la naturaleza. Mira con atención: siempre hay algo moviéndose." },
                    { name: "Cascada oculta", shortDesc: "Descubre piscinas cristalinas", narration: "Una cascada secreta cae entre verde intenso. La niebla refresca el aire y a veces aparecen arcoíris en el rocío." },
                    { name: "Ruinas antiguas", shortDesc: "Revela misterios de una civilización perdida", narration: "Piedra erosionada e hiedra revelan un pasado grandioso. Cada pasillo invita a imaginar quién vivió aquí y por qué desapareció." }
                ],
                narratorSegments: [
                    "La aventura empieza con ilusión...",
                    "A medida que avanzas, surgen misterios...",
                    "El paisaje revela tesoros ocultos...",
                    "Cada paso trae nuevos descubrimientos...",
                    "La esencia del lugar se vuelve clara...",
                    "El tiempo parece detenerse...",
                    "La conexión se intensifica...",
                    "Llegan los capítulos finales...",
                    "Un momento de comprensión profunda...",
                    "¡Tu viaje culmina con éxito!"
                ]
            },

            fr: {
                meta: { name: "Français", dir: "ltr", htmlLang: "fr" },
                ui: {
                    appBrand: "🌍 TourGuide Deluxe",
                    langLabel: "🌐 Langue",
                    navWelcome: "👤 Bienvenue :",
                    navPoints: "Points :",
                    navLevel: "Niveau :",
                    heroTitle: "🌟 Découvrez le monde",
                    heroSubtitle: "Votre expérience de visite interactive ultime",
                    welcomeTitle: "Commencez votre aventure",
                    statLocations: "📍 Lieux",
                    statRewards: "🎁 Récompenses",
                    statAIGuide: "🎙️ Guide IA",
                    statFeatures: "⭐ Fonctionnalités",
                    welcomeExplorer: "Bienvenue, explorateur !",
                    nameLabel: "Votre nom",
                    namePlaceholder: "Entrez votre nom...",
                    selectDestinationBtn: "🗺️ Choisir une destination",
                    chooseDestinationTitle: "🗺️ Choisissez votre destination",
                    beginTourBtn: "🚀 Démarrer la visite",
                    backBtn: "⬅️ Retour",
                    tourInProgress: "🎬 Visite en cours",
                    tourProgressLabel: "Progression",
                    start: "▶️ Démarrer",
                    pause: "⏸️ Pause",
                    resume: "▶️ Reprendre",
                    repeat: "🔄 Rejouer",
                    save: "💾 Sauvegarder",
                    end: "❌ Terminer",
                    liveBroadcastingTitle: "📺 Diffusion en direct",
                    livestreamPlaceholder: "Flux de démonstration",
                    loginFacebook: "📱 Connexion Facebook",
                    loginTiktok: "🎵 Connexion TikTok",
                    loginYoutube: "🔑 Connexion YouTube",
                    shareYourTour: "📤 Partagez votre visite :",
                    shareBtn: "Partager sur les réseaux",
                    healthTitle: "❤️ Suivi santé en direct",
                    connectDevice: "🔌 Connecter l’appareil",
                    disconnectDevice: "🔌 Déconnecter l’appareil",
                    heartRateTitle: "❤️ Rythme cardiaque",
                    oxygenTitle: "💨 Taux d’oxygène",
                    stepsTitle: "👟 Pas",
                    stepsUnit: "pas",
                    todayActivityTitle: "📊 Activité du jour",
                    heartAvgLabel: "Moyenne cardiaque",
                    oxygenAvgLabel: "Taux d’oxygène",
                    stepsProgressLabel: "Progression des pas",
                    disconnected: "Déconnecté",
                    connected: "Connecté",
                    levelNovice: "Débutant",
                    levelIntermediate: "Intermédiaire",
                    levelAdvanced: "Avancé",
                    levelLegendary: "Explorateur légendaire"
                },
                toasts: {
                    enterName: "Veuillez entrer votre nom !",
                    niceToMeetYou: (name) => `Ravi de vous rencontrer, ${name} !`,
                    selectLocationFirst: "Veuillez d’abord choisir un lieu !",
                    locationSelected: (name) => `📍 ${name} sélectionné !`,
                    tourBegins: (name) => `🚀 La visite de ${name} commence !`,
                    tourStarted: "🚀 Visite démarrée ! Profitez de la narration...",
                    tourPaused: "⏸️ Visite en pause",
                    tourResumed: "▶️ Visite reprise !",
                    tourReset: "🔄 Visite réinitialisée. Prêt à repartir.",
                    tourSaved: "💾 Visite sauvegardée !",
                    copied: "📤 Copié dans le presse-papiers !",
                    endTourConfirm: "Terminer la visite ?",
                    tourEnded: "Visite terminée. Merci de votre visite ! 👋",
                    switchedTo: (platformLabel) => `📺 Basculé vers ${platformLabel}`,
                    loggingIn: (platformLabel) => `📱 Connexion à ${platformLabel}... Connecté ! ✅`,
                    pointsEarned: (pts) => `✨ +${pts} points`,
                    deviceConnected: "🔌 Appareil connecté. Suivi démarré.",
                    deviceDisconnected: "🔌 Appareil déconnecté",
                    heartElevated: "⚠️ Rythme cardiaque élevé !",
                    oxygenLow: "⚠️ Taux d’oxygène bas !",
                    welcome: "👋 Bienvenue sur TourGuide Deluxe ! Entrez votre nom pour commencer.",
                    tourComplete: "🎉 Visite terminée ! Super aventure !"
                },
                platforms: { facebook: "Facebook", tiktok: "TikTok", youtube: "YouTube" },
                locations: [
                    { name: "Temple ancien", shortDesc: "Découvrez une architecture ancienne majestueuse", narration: "Bienvenue au Temple ancien. Observez les sculptures et la lumière sur la pierre : chaque pas porte des siècles d’histoires." },
                    { name: "Sommet", shortDesc: "Admirez des panoramas à couper le souffle", narration: "Vous êtes au sommet. Air vif, horizons lointains et montagnes en couches : un instant de grandeur pure." },
                    { name: "Plage tropicale", shortDesc: "Détendez-vous sur des eaux cristallines", narration: "Sable doux, eau turquoise, brise chaude : laissez les vagues ralentir le temps et apaiser l’esprit." },
                    { name: "Forêt dense", shortDesc: "Explorez une faune exotique", narration: "Entrez dans la forêt : sentiers secrets, lumière tachetée, et un chœur vivant. Restez attentif au moindre mouvement." },
                    { name: "Cascade cachée", shortDesc: "Découvrez des bassins limpides", narration: "Une cascade secrète, une brume fraîche, des bassins clairs. Avec le soleil, des arcs-en-ciel apparaissent dans les gouttelettes." },
                    { name: "Ruines antiques", shortDesc: "Percez les mystères d’une civilisation perdue", narration: "Pierre usée et lierre racontent un passé grandiose. Chaque couloir invite à imaginer ce qui fut — et ce qui s’est éteint." }
                ],
                narratorSegments: [
                    "Le voyage commence avec émerveillement...",
                    "Plus loin, les mystères se dévoilent...",
                    "Le paysage révèle ses trésors cachés...",
                    "Chaque pas apporte une découverte...",
                    "L’essence du lieu devient plus claire...",
                    "Le temps semble ralentir...",
                    "Le lien avec l’énergie du lieu grandit...",
                    "Les derniers chapitres approchent...",
                    "Un moment de compréhension profonde...",
                    "Votre aventure s’achève en beauté !"
                ]
            },

            de: {
                meta: { name: "Deutsch", dir: "ltr", htmlLang: "de" },
                ui: {
                    appBrand: "🌍 TourGuide Deluxe",
                    langLabel: "🌐 Sprache",
                    navWelcome: "👤 Willkommen:",
                    navPoints: "Punkte:",
                    navLevel: "Level:",
                    heroTitle: "🌟 Entdecke die Welt",
                    heroSubtitle: "Dein ultimatives interaktives Tour-Erlebnis",
                    welcomeTitle: "Starte dein Abenteuer",
                    statLocations: "📍 Orte",
                    statRewards: "🎁 Belohnungen",
                    statAIGuide: "🎙️ KI-Guide",
                    statFeatures: "⭐ Features",
                    welcomeExplorer: "Willkommen, Entdecker!",
                    nameLabel: "Dein Name",
                    namePlaceholder: "Gib deinen Namen ein...",
                    selectDestinationBtn: "🗺️ Ziel wählen",
                    chooseDestinationTitle: "🗺️ Wähle dein Ziel",
                    beginTourBtn: "🚀 Tour starten",
                    backBtn: "⬅️ Zurück",
                    tourInProgress: "🎬 Tour läuft",
                    tourProgressLabel: "Tour-Fortschritt",
                    start: "▶️ Start",
                    pause: "⏸️ Pause",
                    resume: "▶️ Weiter",
                    repeat: "🔄 Wiederholen",
                    save: "💾 Speichern",
                    end: "❌ Beenden",
                    liveBroadcastingTitle: "📺 Live-Übertragung",
                    livestreamPlaceholder: "Beispiel-Stream",
                    loginFacebook: "📱 Facebook-Login",
                    loginTiktok: "🎵 TikTok-Login",
                    loginYoutube: "🔑 YouTube-Login",
                    shareYourTour: "📤 Teile deine Tour:",
                    shareBtn: "In Social Media teilen",
                    healthTitle: "❤️ Live-Gesundheitsmonitoring",
                    connectDevice: "🔌 Gerät verbinden",
                    disconnectDevice: "🔌 Gerät trennen",
                    heartRateTitle: "❤️ Herzfrequenz",
                    oxygenTitle: "💨 Sauerstoff",
                    stepsTitle: "👟 Schritte",
                    stepsUnit: "Schritte",
                    todayActivityTitle: "📊 Heutige Aktivität",
                    heartAvgLabel: "Ø Herzfrequenz",
                    oxygenAvgLabel: "Sauerstoff",
                    stepsProgressLabel: "Schrittfortschritt",
                    disconnected: "Getrennt",
                    connected: "Verbunden",
                    levelNovice: "Anfänger",
                    levelIntermediate: "Fortgeschritten",
                    levelAdvanced: "Profi",
                    levelLegendary: "Legendärer Entdecker"
                },
                toasts: {
                    enterName: "Bitte gib deinen Namen ein!",
                    niceToMeetYou: (name) => `Freut mich, ${name}!`,
                    selectLocationFirst: "Bitte zuerst einen Ort auswählen!",
                    locationSelected: (name) => `📍 ${name} ausgewählt!`,
                    tourBegins: (name) => `🚀 Tour durch ${name} startet!`,
                    tourStarted: "🚀 Tour gestartet! Viel Spaß mit der Erzählung...",
                    tourPaused: "⏸️ Tour pausiert",
                    tourResumed: "▶️ Tour fortgesetzt!",
                    tourReset: "🔄 Tour zurückgesetzt. Bereit zum erneuten Erkunden.",
                    tourSaved: "💾 Tour erfolgreich gespeichert!",
                    copied: "📤 In die Zwischenablage kopiert!",
                    endTourConfirm: "Tour beenden?",
                    tourEnded: "Tour beendet! Danke fürs Vorbeischauen! 👋",
                    switchedTo: (platformLabel) => `📺 Gewechselt zu ${platformLabel}`,
                    loggingIn: (platformLabel) => `📱 Anmeldung bei ${platformLabel}... Verbunden! ✅`,
                    pointsEarned: (pts) => `✨ +${pts} Punkte`,
                    deviceConnected: "🔌 Gerät verbunden! Monitoring gestartet.",
                    deviceDisconnected: "🔌 Gerät getrennt",
                    heartElevated: "⚠️ Herzfrequenz erhöht!",
                    oxygenLow: "⚠️ Sauerstoff niedrig!",
                    welcome: "👋 Willkommen bei TourGuide Deluxe! Gib deinen Namen ein, um zu starten.",
                    tourComplete: "🎉 Tour abgeschlossen! Großartige Reise!"
                },
                platforms: { facebook: "Facebook", tiktok: "TikTok", youtube: "YouTube" },
                locations: [
                    { name: "Alter Tempel", shortDesc: "Entdecke beeindruckende alte Architektur", narration: "Willkommen im Alten Tempel. Achte auf die Schnitzereien und das Licht auf dem Stein — jeder Schritt trägt Geschichte und Staunen." },
                    { name: "Berggipfel", shortDesc: "Erlebe atemberaubende Panoramen", narration: "Du stehst auf dem Gipfel. Klare Luft, weite Horizonte und Schichten von Bergen — ein Moment reiner Größe." },
                    { name: "Tropenstrand", shortDesc: "Entspanne an kristallklarem Wasser", narration: "Weicher Sand, türkisfarbenes Wasser, warme Brise. Lass die Wellen den Takt bestimmen und komm zur Ruhe." },
                    { name: "Dichter Wald", shortDesc: "Erkunde exotische Tierwelt", narration: "Du betrittst den Wald: gefiltertes Licht, verborgene Pfade und ein lebendiger Naturchor. Schau genau hin." },
                    { name: "Versteckter Wasserfall", shortDesc: "Entdecke klare Kaskadenbecken", narration: "Ein geheimer Wasserfall, kühle Gischt und klare Becken. Mit Sonne entstehen manchmal Regenbögen im Sprühnebel." },
                    { name: "Antike Ruinen", shortDesc: "Lüfte Geheimnisse einer verlorenen Zivilisation", narration: "Verwitterter Stein und Efeu erzählen von vergangener Größe. Jeder Gang weckt Fragen: Wer war hier — und warum endete es?" }
                ],
                narratorSegments: [
                    "Die Reise beginnt mit Vorfreude...",
                    "Je weiter du gehst, desto mehr Geheimnisse zeigen sich...",
                    "Die Landschaft offenbart versteckte Schätze...",
                    "Jeder Schritt bringt neue Entdeckungen...",
                    "Das Wesen dieses Ortes wird klarer...",
                    "Die Zeit scheint langsamer zu werden...",
                    "Die Verbindung zur Energie des Ortes wächst...",
                    "Die letzten Kapitel dieser Erfahrung...",
                    "Ein Moment tiefer Erkenntnis...",
                    "Deine Reise endet triumphal!"
                ]
            },

            "zh-Hans": {
                meta: { name: "中文（普通话）", dir: "ltr", htmlLang: "zh-Hans" },
                ui: {
                    appBrand: "🌍 TourGuide Deluxe",
                    langLabel: "🌐 语言",
                    navWelcome: "👤 欢迎：",
                    navPoints: "积分：",
                    navLevel: "等级：",
                    heroTitle: "🌟 探索世界",
                    heroSubtitle: "沉浸式互动导览体验",
                    welcomeTitle: "开启你的冒险",
                    statLocations: "📍 景点",
                    statRewards: "🎁 奖励",
                    statAIGuide: "🎙️ AI 导游",
                    statFeatures: "⭐ 功能",
                    welcomeExplorer: "欢迎你，探险家！",
                    nameLabel: "你的名字",
                    namePlaceholder: "请输入你的名字…",
                    selectDestinationBtn: "🗺️ 选择目的地",
                    chooseDestinationTitle: "🗺️ 选择你的目的地",
                    beginTourBtn: "🚀 开始导览",
                    backBtn: "⬅️ 返回",
                    tourInProgress: "🎬 导览进行中",
                    tourProgressLabel: "导览进度",
                    start: "▶️ 开始",
                    pause: "⏸️ 暂停",
                    resume: "▶️ 继续",
                    repeat: "🔄 重来",
                    save: "💾 保存",
                    end: "❌ 结束",
                    liveBroadcastingTitle: "📺 直播",
                    livestreamPlaceholder: "示例直播画面",
                    loginFacebook: "📱 登录 Facebook",
                    loginTiktok: "🎵 登录 TikTok",
                    loginYoutube: "🔑 登录 YouTube",
                    shareYourTour: "📤 分享你的导览：",
                    shareBtn: "分享到社交媒体",
                    healthTitle: "❤️ 实时健康监测",
                    connectDevice: "🔌 连接设备",
                    disconnectDevice: "🔌 断开设备",
                    heartRateTitle: "❤️ 心率",
                    oxygenTitle: "💨 血氧",
                    stepsTitle: "👟 步数",
                    stepsUnit: "步",
                    todayActivityTitle: "📊 今日活动",
                    heartAvgLabel: "平均心率",
                    oxygenAvgLabel: "血氧水平",
                    stepsProgressLabel: "步数进度",
                    disconnected: "未连接",
                    connected: "已连接",
                    levelNovice: "新手",
                    levelIntermediate: "进阶",
                    levelAdvanced: "高级",
                    levelLegendary: "传奇探险家"
                },
                toasts: {
                    enterName: "请输入你的名字！",
                    niceToMeetYou: (name) => `很高兴认识你，${name}！`,
                    selectLocationFirst: "请先选择一个景点！",
                    locationSelected: (name) => `📍 已选择：${name}！`,
                    tourBegins: (name) => `🚀 ${name} 导览开始！`,
                    tourStarted: "🚀 导览已开始，享受讲解吧…",
                    tourPaused: "⏸️ 已暂停",
                    tourResumed: "▶️ 已继续！",
                    tourReset: "🔄 已重置，准备再次探索。",
                    tourSaved: "💾 已成功保存！",
                    copied: "📤 已复制到剪贴板！",
                    endTourConfirm: "确定结束导览吗？",
                    tourEnded: "导览已结束，感谢你的到访！👋",
                    switchedTo: (platformLabel) => `📺 已切换到：${platformLabel}`,
                    loggingIn: (platformLabel) => `📱 正在登录 ${platformLabel}…已连接！✅`,
                    pointsEarned: (pts) => `✨ 获得 +${pts} 积分`,
                    deviceConnected: "🔌 设备已连接，开始监测。",
                    deviceDisconnected: "🔌 设备已断开",
                    heartElevated: "⚠️ 心率偏高！",
                    oxygenLow: "⚠️ 血氧偏低！",
                    welcome: "👋 欢迎使用 TourGuide Deluxe！输入名字即可开始。",
                    tourComplete: "🎉 导览完成！精彩旅程！"
                },
                platforms: { facebook: "Facebook", tiktok: "TikTok", youtube: "YouTube" },
                locations: [
                    { name: "古老神庙", shortDesc: "欣赏宏伟的古代建筑", narration: "欢迎来到古老神庙。请留意石柱上的雕刻与光影，它们诉说着岁月与信仰的故事。" },
                    { name: "群山之巅", shortDesc: "俯瞰震撼的全景视野", narration: "你已抵达山巅。呼吸清冽空气，远眺层叠山脉与流动云海，成就感油然而生。" },
                    { name: "热带海滩", shortDesc: "在清澈海水边放松身心", narration: "细软沙滩与碧蓝海水就在眼前。让海浪的节奏放慢时间，给自己一次真正的休息。" },
                    { name: "茂密森林", shortDesc: "探索神秘而多样的野生世界", narration: "你走进了森林。斑驳光影、隐秘小径与鸟鸣虫唱交织在一起，处处都有惊喜。" },
                    { name: "隐秘瀑布", shortDesc: "发现层层飞瀑与清澈水潭", narration: "你找到了隐秘瀑布。水雾带来清凉，阳光照进水汽时，常会出现彩虹。" },
                    { name: "远古遗迹", shortDesc: "揭开失落文明的谜团", narration: "欢迎来到远古遗迹。风化的石墙与藤蔓暗示昔日辉煌，每一步都在追问：这里发生过什么？" }
                ],
                narratorSegments: [
                    "旅程从期待与好奇开始…",
                    "越深入，越多谜团浮现…",
                    "风景逐渐揭示隐藏的宝藏…",
                    "每一步都是新的发现…",
                    "这片土地的气息愈发清晰…",
                    "时间仿佛慢了下来…",
                    "与古老能量的连接更强烈…",
                    "精彩体验进入尾声…",
                    "一个豁然开朗的瞬间到来…",
                    "你的旅程迎来圆满收官！"
                ]
            }
        };

        // ============================================
        // GLOBAL STATE & DATA
        // ============================================
        const state = {
            userName: '',
            selectedLocation: null,
            points: 0,
            tourStarted: false,
            tourPaused: false,
            tourProgress: 0,
            healthConnected: false,
            currentLivestream: 'facebook',
            heartRate: 72,
            oxygen: 98,
            steps: 3500,
            lang: 'en'
        };

        function getLocale() {
            return I18N[state.lang] ? state.lang : 'en';
        }

        function t(path, ...args) {
            const locale = getLocale();
            const parts = path.split('.');
            let cur = I18N[locale];
            for (const p of parts) cur = cur?.[p];
            return typeof cur === 'function' ? cur(...args) : (cur ?? path);
        }

        function getLocations() {
            return I18N[getLocale()].locations;
        }

        function getNarratorSegments() {
            return I18N[getLocale()].narratorSegments;
        }

        function applyLanguage(lang) {
            if (!I18N[lang]) lang = 'en';
            state.lang = lang;

            const meta = I18N[lang].meta;
            document.documentElement.lang = meta.htmlLang || lang;
            document.documentElement.dir = meta.dir || 'ltr';

            // UI labels
            document.getElementById('appBrand').textContent = t('ui.appBrand');
            document.getElementById('langLabel').textContent = t('ui.langLabel');
            document.getElementById('navWelcomeLabel').textContent = t('ui.navWelcome');
            document.getElementById('navPointsLabel').textContent = t('ui.navPoints');
            document.getElementById('navLevelLabel').textContent = t('ui.navLevel');

            document.getElementById('heroTitle').textContent = t('ui.heroTitle');
            document.getElementById('heroSubtitle').textContent = t('ui.heroSubtitle');

            document.getElementById('welcomeTitle').textContent = t('ui.welcomeTitle');
            document.getElementById('statLocations').textContent = t('ui.statLocations');
            document.getElementById('statRewards').textContent = t('ui.statRewards');
            document.getElementById('statAIGuide').textContent = t('ui.statAIGuide');
            document.getElementById('statFeatures').textContent = t('ui.statFeatures');

            document.getElementById('welcomeExplorer').textContent = t('ui.welcomeExplorer');
            document.getElementById('nameLabel').textContent = t('ui.nameLabel');
            document.getElementById('nameInput').placeholder = t('ui.namePlaceholder');
            document.getElementById('selectDestinationBtn').textContent = t('ui.selectDestinationBtn');

            document.getElementById('chooseDestinationTitle').textContent = t('ui.chooseDestinationTitle');
            document.getElementById('beginTourBtn').textContent = t('ui.beginTourBtn');
            document.getElementById('backBtn').textContent = t('ui.backBtn');

            document.getElementById('tourProgressLabel').textContent = t('ui.tourProgressLabel');
            document.getElementById('startBtn').textContent = t('ui.start');
            document.getElementById('pauseBtn').textContent = t('ui.pause');
            document.getElementById('resumeBtn').textContent = t('ui.resume');
            document.getElementById('repeatBtn').textContent = t('ui.repeat');
            document.getElementById('saveBtn').textContent = t('ui.save');
            document.getElementById('endBtn').textContent = t('ui.end');

            document.getElementById('liveBroadcastingTitle').textContent = t('ui.liveBroadcastingTitle');
            document.getElementById('livestreamPlaceholder').textContent = t('ui.livestreamPlaceholder');
            document.getElementById('loginFacebookBtn').textContent = t('ui.loginFacebook');
            document.getElementById('loginTiktokBtn').textContent = t('ui.loginTiktok');
            document.getElementById('loginYoutubeBtn').textContent = t('ui.loginYoutube');
            document.getElementById('shareYourTourLabel').textContent = t('ui.shareYourTour');
            document.getElementById('shareBtn').textContent = t('ui.shareBtn');

            document.getElementById('healthTitle').textContent = t('ui.healthTitle');
            document.getElementById('heartRateTitle').textContent = t('ui.heartRateTitle');
            document.getElementById('oxygenTitle').textContent = t('ui.oxygenTitle');
            document.getElementById('stepsTitle').textContent = t('ui.stepsTitle');
            document.getElementById('stepsUnit').textContent = t('ui.stepsUnit');
            document.getElementById('todayActivityTitle').textContent = t('ui.todayActivityTitle');
            document.getElementById('heartAvgLabel').textContent = t('ui.heartAvgLabel');
            document.getElementById('oxygenAvgLabel').textContent = t('ui.oxygenAvgLabel');
            document.getElementById('stepsProgressLabel').textContent = t('ui.stepsProgressLabel');

            // Device button text depends on state
            document.getElementById('deviceToggle').textContent = state.healthConnected ? t('ui.disconnectDevice') : t('ui.connectDevice');

            // Status text depends on state
            const statusText = state.healthConnected ? t('ui.connected') : t('ui.disconnected');
            document.querySelectorAll('[id*="Status"]').forEach(el => { el.textContent = statusText; });

            // Keep username badge
            document.getElementById('userName').textContent = state.userName || (lang === 'zh-Hans' ? '探险家' : 'Explorer');

            // Update level label
            updateLevel();

            // Re-render locations if visible
            if (document.getElementById('locationSelection').classList.contains('active')) {
                loadLocations();
            }

            // Update tour title/name/narration if in tour
            if (document.getElementById('tourSection').style.display !== 'none' && state.selectedLocation !== null) {
                const loc = getLocations()[state.selectedLocation];
                document.getElementById('tourTitle').textContent = `🎬 ${loc.name} ${lang === 'zh-Hans' ? '导览' : 'Tour'}`;
                document.getElementById('locationNameDisplay').textContent = loc.name;

                // If currently showing full narration, refresh it (and segment if progressed)
                const segs = getNarratorSegments();
                const segmentIndex = Math.floor((state.tourProgress / 100) * segs.length);
                const segmentText = segs[Math.min(segmentIndex, segs.length - 1)] || '';
                const base = loc.narration;

                if (state.tourProgress > 0 && segmentText) {
                    document.getElementById('narratorText').textContent = `${base}\n\n✨ ${segmentText}`;
                } else {
                    document.getElementById('narratorText').textContent = base;
                }
            }
        }

        // ============================================
        // TOAST NOTIFICATIONS
        // ============================================
        function showToast(message, type = 'info') {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;
            toast.textContent = message;
            container.appendChild(toast);

            setTimeout(() => {
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }

        // ============================================
        // NAVIGATION & FLOW
        // ============================================
        function proceedToLocationSelection() {
            const name = document.getElementById('nameInput').value.trim();
            if (!name) {
                showToast(t('toasts.enterName'), 'warning');
                return;
            }

            state.userName = name;
            document.getElementById('userName').textContent = name;

            document.getElementById('welcomeSection').style.display = 'none';
            document.getElementById('locationSelection').classList.add('active');

            loadLocations();

            document.getElementById('locationSelection').scrollIntoView({ behavior: 'smooth' });
            showToast(t('toasts.niceToMeetYou', name), 'success');
        }

        function backToWelcome() {
            document.getElementById('locationSelection').classList.remove('active');
            document.getElementById('welcomeSection').style.display = 'flex';
            document.getElementById('welcomeSection').scrollIntoView({ behavior: 'smooth' });
        }

        function loadLocations() {
            const grid = document.getElementById('locationsGrid');
            const locations = getLocations();
            grid.innerHTML = locations.map((loc, i) => `
                <div class="location-card" onclick="selectLocation(${i})">
                    <div class="location-emoji">${['🏛️','⛰️','🏖️','🌲','💧','🗿'][i] ?? '📍'}</div>
                    <div class="location-name">${loc.name}</div>
                    <div class="location-desc">${loc.shortDesc}</div>
                </div>
            `).join('');
        }

        function selectLocation(index) {
            state.selectedLocation = index;

            document.querySelectorAll('.location-card').forEach(card => card.classList.remove('selected'));
            document.querySelectorAll('.location-card')[index].classList.add('selected');

            showToast(t('toasts.locationSelected', getLocations()[index].name), 'success');
        }

        function startTourWithLocation() {
            if (state.selectedLocation === null) {
                showToast(t('toasts.selectLocationFirst'), 'warning');
                return;
            }

            state.tourStarted = true;
            const location = getLocations()[state.selectedLocation];

            document.getElementById('locationSelection').classList.remove('active');
            document.getElementById('tourSection').style.display = 'flex';
            document.getElementById('healthSection').classList.add('active');

            // Title
            const lang = getLocale();
            document.getElementById('tourTitle').textContent = `🎬 ${location.name} ${lang === 'zh-Hans' ? '导览' : 'Tour'}`;
            document.getElementById('locationNameDisplay').textContent = location.name;
            document.getElementById('narratorText').textContent = '🎙️ ...';

            setTimeout(() => {
                document.getElementById('narratorText').textContent = location.narration;
            }, 300);

            document.getElementById('tourSection').scrollIntoView({ behavior: 'smooth' });
            showToast(t('toasts.tourBegins', location.name), 'success');
        }

        // ============================================
        // TOUR CONTROLS
        // ============================================
        let progressInterval = null;
        let narratorSegmentIndex = 0;

        function startTourControl() {
            if (!progressInterval) {
                state.tourPaused = false;
                document.getElementById('startBtn').disabled = true;
                document.getElementById('pauseBtn').disabled = false;

                progressInterval = setInterval(() => {
                    if (!state.tourPaused && state.tourProgress < 100) {
                        state.tourProgress += Math.random() * 4 + 2;
                        if (state.tourProgress > 100) state.tourProgress = 100;

                        updateProgress();

                        // Update narrator text periodically
                        const segs = getNarratorSegments();
                        const segmentIndex = Math.floor((state.tourProgress / 100) * segs.length);
                        if (segmentIndex < segs.length && segmentIndex !== narratorSegmentIndex) {
                            narratorSegmentIndex = segmentIndex;
                            const location = getLocations()[state.selectedLocation];
                            const mainNarration = location.narration;
                            const segmentText = segs[segmentIndex];
                            document.getElementById('narratorText').textContent = `${mainNarration}\n\n✨ ${segmentText}`;
                        }

                        // Random points
                        if (Math.random() > 0.8) {
                            addPoints(Math.floor(Math.random() * 40) + 20);
                        }

                        // Complete tour
                        if (state.tourProgress >= 100) {
                            clearInterval(progressInterval);
                            progressInterval = null;
                            showToast(t('toasts.tourComplete'), 'success');
                            document.getElementById('startBtn').disabled = false;
                            document.getElementById('pauseBtn').disabled = true;
                        }
                    }
                }, 1200);

                showToast(t('toasts.tourStarted'), 'success');
            }
        }

        function pauseTour() {
            state.tourPaused = true;
            document.getElementById('pauseBtn').disabled = true;
            document.getElementById('resumeBtn').disabled = false;
            showToast(t('toasts.tourPaused'), 'info');
        }

        function resumeTour() {
            state.tourPaused = false;
            document.getElementById('pauseBtn').disabled = false;
            document.getElementById('resumeBtn').disabled = true;
            showToast(t('toasts.tourResumed'), 'success');
        }

        function repeatTour() {
            state.tourProgress = 0;
            narratorSegmentIndex = 0;
            updateProgress();
            const location = getLocations()[state.selectedLocation];
            document.getElementById('narratorText').textContent = location.narration;
            showToast(t('toasts.tourReset'), 'info');
        }

        function saveTour() {
            localStorage.setItem('tourData', JSON.stringify({
                location: state.selectedLocation,
                progress: state.tourProgress,
                points: state.points,
                timestamp: new Date().toISOString(),
                lang: state.lang
            }));
            showToast(t('toasts.tourSaved'), 'success');
        }

        function shareTour() {
            const location = getLocations()[state.selectedLocation];
            const text = (getLocale() === 'zh-Hans')
                ? `我正在使用 TourGuide Deluxe 探索「${location.name}」！获得积分：${state.points} 🌍✨`
                : `I'm exploring the ${location.name} on TourGuide Deluxe! Points earned: ${state.points} 🌍✨`;

            if (navigator.share) {
                navigator.share({ title: 'TourGuide Deluxe', text });
            } else {
                navigator.clipboard.writeText(text);
                showToast(t('toasts.copied'), 'success');
            }
        }

        function endTour() {
            if (confirm(t('toasts.endTourConfirm'))) {
                clearInterval(progressInterval);
                progressInterval = null;
                state.tourStarted = false;
                state.tourProgress = 0;

                document.getElementById('tourSection').style.display = 'none';
                document.getElementById('healthSection').classList.remove('active');
                document.getElementById('locationSelection').classList.add('active');
                document.getElementById('locationSelection').scrollIntoView({ behavior: 'smooth' });
                showToast(t('toasts.tourEnded'), 'info');

                // Reset buttons
                document.getElementById('startBtn').disabled = false;
                document.getElementById('pauseBtn').disabled = true;
                document.getElementById('resumeBtn').disabled = true;
            }
        }

        function updateProgress() {
            document.getElementById('mainProgressBar').style.width = state.tourProgress + '%';
            document.getElementById('progressPercent').textContent = Math.round(state.tourProgress) + '%';
        }

        // ============================================
        // GAMIFICATION
        // ============================================
        function addPoints(pts) {
            state.points += pts;
            document.getElementById('navPoints').textContent = state.points;
            updateLevel();
            showToast(t('toasts.pointsEarned', pts), 'success');
        }

        function updateLevel() {
            let levelKey = 'ui.levelNovice';
            if (state.points >= 250) levelKey = 'ui.levelIntermediate';
            if (state.points >= 500) levelKey = 'ui.levelAdvanced';
            if (state.points >= 1000) levelKey = 'ui.levelLegendary';
            document.getElementById('navLevel').textContent = t(levelKey);
        }

        // ============================================
        // LIVESTREAM & SOCIAL
        // ============================================
        function switchLivestream(platform, ev) {
            state.currentLivestream = platform;

            document.querySelectorAll('.platform-tab').forEach(tab => tab.classList.remove('active'));
            if (ev?.target) ev.target.classList.add('active');

            const titles = {
                facebook: '🎥 Facebook Live',
                tiktok: '🎬 TikTok Live',
                youtube: '📹 YouTube Live'
            };

            document.getElementById('livestreamTitle').textContent = titles[platform] || titles.facebook;
            const label = t(`platforms.${platform}`);
            showToast(t('toasts.switchedTo', label), 'info');
        }

        function loginToPlatform(platform) {
            const label = t(`platforms.${platform}`);
            showToast(t('toasts.loggingIn', label), 'success');
            addPoints(50);
        }

        // ============================================
        // HEALTH MONITORING
        // ============================================
        let healthInterval = null;

        function toggleHealthDevice() {
            state.healthConnected = !state.healthConnected;
            const btn = document.getElementById('deviceToggle');

            if (state.healthConnected) {
                btn.textContent = t('ui.disconnectDevice');
                showToast(t('toasts.deviceConnected'), 'success');

                document.querySelectorAll('.status-dot').forEach(dot => dot.classList.add('active'));
                document.querySelectorAll('[id*="Status"]').forEach(el => { el.textContent = t('ui.connected'); });

                if (!healthInterval) healthInterval = setInterval(updateHealthMetrics, 1000);
            } else {
                btn.textContent = t('ui.connectDevice');
                showToast(t('toasts.deviceDisconnected'), 'info');

                document.querySelectorAll('.status-dot').forEach(dot => dot.classList.remove('active'));
                document.querySelectorAll('[id*="Status"]').forEach(el => { el.textContent = t('ui.disconnected'); });

                clearInterval(healthInterval);
                healthInterval = null;
            }
        }

        function updateHealthMetrics() {
            // Simulate metrics
            state.heartRate += (Math.random() - 0.5) * 3;
            state.heartRate = Math.max(60, Math.min(120, state.heartRate));

            state.oxygen += (Math.random() - 0.5) * 0.3;
            state.oxygen = Math.max(95, Math.min(100, state.oxygen));

            state.steps += Math.floor(Math.random() * 12);
            state.steps = Math.min(10000, state.steps);

            // Update displays
            document.getElementById('heartValue').textContent = Math.round(state.heartRate);
            document.getElementById('oxygenValue').textContent = Math.round(state.oxygen);
            document.getElementById('stepsValue').textContent = (state.steps / 1000).toFixed(1) + 'k';

            // Update charts
            const heartPercent = (Math.round(state.heartRate) / 120) * 100;
            const oxygenPercent = (Math.round(state.oxygen) / 100) * 100;
            const stepsPercent = (state.steps / 10000) * 100;

            document.getElementById('heartChart').style.width = heartPercent + '%';
            document.getElementById('oxygenChart').style.width = oxygenPercent + '%';
            document.getElementById('stepsChart').style.width = stepsPercent + '%';

            document.getElementById('heartAvg').textContent = Math.round(state.heartRate) + ' bpm';
            document.getElementById('oxygenAvg').textContent = Math.round(state.oxygen) + '%';
            document.getElementById('stepsPercent').textContent = Math.round(stepsPercent) + '%';

            // Check for alerts
            const heartCard = document.getElementById('heartCard');
            const oxygenCard = document.getElementById('oxygenCard');

            if (state.heartRate > 110) {
                heartCard.classList.add('alert');
                if (Math.random() > 0.9) showToast(t('toasts.heartElevated'), 'warning');
            } else {
                heartCard.classList.remove('alert');
            }

            if (state.oxygen < 96) {
                oxygenCard.classList.add('alert');
                if (Math.random() > 0.9) showToast(t('toasts.oxygenLow'), 'warning');
            } else {
                oxygenCard.classList.remove('alert');
            }
        }

        // ============================================
        // INITIALIZATION
        // ============================================
        document.addEventListener('DOMContentLoaded', () => {
            // Language init (stored preference -> browser -> default)
            const storedLang = localStorage.getItem('tourLang');
            const browserLang = (navigator.language || 'en').toLowerCase();
            const guess = storedLang || (browserLang.startsWith('zh') ? 'zh-Hans'
                : browserLang.startsWith('es') ? 'es'
                : browserLang.startsWith('fr') ? 'fr'
                : browserLang.startsWith('de') ? 'de'
                : 'en');

            const langSelect = document.getElementById('langSelect');
            langSelect.value = I18N[guess] ? guess : 'en';
            applyLanguage(langSelect.value);

            langSelect.addEventListener('change', (e) => {
                const v = e.target.value;
                localStorage.setItem('tourLang', v);
                applyLanguage(v);
                showToast(t('toasts.welcome'), 'info');
            });

            document.getElementById('nameInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') proceedToLocationSelection();
            });

            showToast(t('toasts.welcome'), 'info');
        });