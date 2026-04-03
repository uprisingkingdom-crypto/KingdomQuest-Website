(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Year
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Password toggles
  $$("[data-toggle-password]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-toggle-password");
      if (!targetId) return;
      const input = document.getElementById(targetId);
      if (!(input instanceof HTMLInputElement)) return;
      input.type = input.type === "password" ? "text" : "password";
      btn.setAttribute("aria-label", input.type === "password" ? "Show password" : "Hide password");
      const icon = btn.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-eye");
        icon.classList.toggle("fa-eye-slash");
      }
    });
  });

  // Rotator (simple)
  const rotatorText = $("#rotatorText");
  const rotatorDots = $("#rotatorDots");
  const rotatorMessages = [
    "Secure login, faster bookings, and saved favorites.",
    "One account for stays, tours, and transport.",
    "Keep receipts, confirmations, and wishlists in one place.",
  ];

  let rotatorIdx = 0;
  function renderDots() {
    if (!rotatorDots) return;
    rotatorDots.innerHTML = "";
    rotatorMessages.forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "dot" + (i === rotatorIdx ? " is-active" : "");
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === rotatorIdx ? "true" : "false");
      b.setAttribute("aria-label", `Message ${i + 1}`);
      b.addEventListener("click", () => {
        rotatorIdx = i;
        renderRotator();
      });
      rotatorDots.appendChild(b);
    });
  }

  function renderRotator() {
    if (rotatorText) rotatorText.textContent = rotatorMessages[rotatorIdx] ?? rotatorMessages[0];
    renderDots();
  }

  if (rotatorText && rotatorDots) {
    renderRotator();
    window.setInterval(() => {
      rotatorIdx = (rotatorIdx + 1) % rotatorMessages.length;
      renderRotator();
    }, 6500);
  }

  // Tabs
  const tabs = $$(".tab");
  const panels = $$(".formPanel");
  function setMode(mode) {
    tabs.forEach((t) => {
      const active = t.getAttribute("data-mode") === mode;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    panels.forEach((p) => {
      const active = p.getAttribute("data-mode") === mode;
      p.classList.toggle("is-active", active);
      p.hidden = !active;
    });
  }
  tabs.forEach((t) => t.addEventListener("click", () => setMode(t.getAttribute("data-mode") || "login")));

  // i18n (minimal: covers the keys currently in HTML + headline elements)
  const i18n = {
    en: {
      "label.identifier": "Email or username",
      "label.password": "Password",
      "label.remember": "Remember me",
      "link.forgot": "Forgot password?",
      "btn.login": "Sign in",
      "label.fullName": "Full name",
      "label.email": "Email",
      "hint.password": "Use 8+ characters with a number.",
      "label.country": "Country",
      "label.language": "Language",
      "placeholder.choose": "Choose…",
      "option.other": "Other",
      "label.dob": "Date of birth",
      "label.gender": "Gender",
      "option.female": "Female",
      "option.male": "Male",
      "option.nonbinary": "Non-binary",
      "option.preferNot": "Prefer not to say",
      "label.phone": "Phone",
      "btn.signup": "Create account",
      mediaKicker: "Welcome back",
      mediaHeadline: "Your next stay is one step away.",
      trustLine: "Privacy-first. No spam. Ever.",
      authTitle: "Sign in",
      authSubtitle: "Access your trips, bookings, and host tools.",
      tabLogin: "Login",
      tabSignup: "Sign Up",
      tabProperty: "Register Property",
    },
    st: {
      mediaKicker: "Rea u amohela hape",
      mediaHeadline: "Bolulo ba hao bo latelang bo haufi.",
      trustLine: "Boits'ireletso pele. Ha ho spam.",
      authTitle: "Kena",
      authSubtitle: "Fumana maeto, lipehelo le lisebelisoa tsa ho amohela.",
      tabLogin: "Kena",
      tabSignup: "Ngolisa",
      tabProperty: "Ngolisa Thepa",
    },
    zh: {
      "label.identifier": "邮箱或用户名",
      "label.password": "密码",
      "label.remember": "记住我",
      "link.forgot": "忘记密码？",
      "btn.login": "登录",
      "label.fullName": "姓名",
      "label.email": "邮箱",
      "hint.password": "至少 8 位字符，并包含数字。",
      "label.country": "国家/地区",
      "label.language": "语言",
      "placeholder.choose": "请选择…",
      "option.other": "其他",
      "label.dob": "出生日期",
      "label.gender": "性别",
      "option.female": "女",
      "option.male": "男",
      "option.nonbinary": "非二元",
      "option.preferNot": "不便透露",
      "label.phone": "电话",
      "btn.signup": "创建账号",
      mediaKicker: "欢迎回来",
      mediaHeadline: "下一次入住，只差一步。",
      trustLine: "隐私优先。绝不骚扰。",
      authTitle: "登录",
      authSubtitle: "查看行程、预订与房东工具。",
      tabLogin: "登录",
      tabSignup: "注册",
      tabProperty: "登记房源",
    },
    es: {
      "label.identifier": "Correo o usuario",
      "label.password": "Contraseña",
      "label.remember": "Recordarme",
      "link.forgot": "¿Olvidaste tu contraseña?",
      "btn.login": "Iniciar sesión",
      "label.fullName": "Nombre completo",
      "label.email": "Correo",
      "hint.password": "Usa 8+ caracteres con un número.",
      "label.country": "País",
      "label.language": "Idioma",
      "placeholder.choose": "Elegir…",
      "option.other": "Otro",
      "label.dob": "Fecha de nacimiento",
      "label.gender": "Género",
      "option.female": "Mujer",
      "option.male": "Hombre",
      "option.nonbinary": "No binario",
      "option.preferNot": "Prefiero no decirlo",
      "label.phone": "Teléfono",
      "btn.signup": "Crear cuenta",
      mediaKicker: "Bienvenido de vuelta",
      mediaHeadline: "Tu próxima estancia está a un paso.",
      trustLine: "Privacidad primero. Nada de spam.",
      authTitle: "Iniciar sesión",
      authSubtitle: "Accede a viajes, reservas y herramientas de anfitrión.",
      tabLogin: "Login",
      tabSignup: "Registrarse",
      tabProperty: "Registrar propiedad",
    },
    fr: {
      "label.identifier": "E-mail ou nom d'utilisateur",
      "label.password": "Mot de passe",
      "label.remember": "Se souvenir de moi",
      "link.forgot": "Mot de passe oublié ?",
      "btn.login": "Se connecter",
      "label.fullName": "Nom complet",
      "label.email": "E-mail",
      "hint.password": "8+ caractères avec un chiffre.",
      "label.country": "Pays",
      "label.language": "Langue",
      "placeholder.choose": "Choisir…",
      "option.other": "Autre",
      "label.dob": "Date de naissance",
      "label.gender": "Genre",
      "option.female": "Femme",
      "option.male": "Homme",
      "option.nonbinary": "Non binaire",
      "option.preferNot": "Je préfère ne pas répondre",
      "label.phone": "Téléphone",
      "btn.signup": "Créer un compte",
      mediaKicker: "Heureux de vous revoir",
      mediaHeadline: "Votre prochain séjour n'est qu'à une étape.",
      trustLine: "Confidentialité d'abord. Zéro spam.",
      authTitle: "Se connecter",
      authSubtitle: "Accédez à vos voyages, réservations et outils hôte.",
      tabLogin: "Connexion",
      tabSignup: "Inscription",
      tabProperty: "Enregistrer un bien",
    },
    ar: {
      "label.identifier": "البريد الإلكتروني أو اسم المستخدم",
      "label.password": "كلمة المرور",
      "label.remember": "تذكرني",
      "link.forgot": "نسيت كلمة المرور؟",
      "btn.login": "تسجيل الدخول",
      "label.fullName": "الاسم الكامل",
      "label.email": "البريد الإلكتروني",
      "hint.password": "استخدم 8+ أحرف مع رقم.",
      "label.country": "البلد",
      "label.language": "اللغة",
      "placeholder.choose": "اختر…",
      "option.other": "أخرى",
      "label.dob": "تاريخ الميلاد",
      "label.gender": "النوع",
      "option.female": "أنثى",
      "option.male": "ذكر",
      "option.nonbinary": "غير ثنائي",
      "option.preferNot": "أفضل عدم الإجابة",
      "label.phone": "الهاتف",
      "btn.signup": "إنشاء حساب",
      mediaKicker: "مرحبًا بعودتك",
      mediaHeadline: "إقامتك القادمة على بُعد خطوة.",
      trustLine: "الخصوصية أولاً. بلا رسائل مزعجة.",
      authTitle: "تسجيل الدخول",
      authSubtitle: "الوصول إلى الرحلات والحجوزات وأدوات المضيف.",
      tabLogin: "دخول",
      tabSignup: "تسجيل",
      tabProperty: "تسجيل عقار",
    },
    sw: {
      "label.identifier": "Barua pepe au jina la mtumiaji",
      "label.password": "Nenosiri",
      "label.remember": "Nikumbuke",
      "link.forgot": "Umesahau nenosiri?",
      "btn.login": "Ingia",
      "label.fullName": "Jina kamili",
      "label.email": "Barua pepe",
      "hint.password": "Tumia herufi 8+ na namba.",
      "label.country": "Nchi",
      "label.language": "Lugha",
      "placeholder.choose": "Chagua…",
      "option.other": "Nyingine",
      "label.dob": "Tarehe ya kuzaliwa",
      "label.gender": "Jinsia",
      "option.female": "Mwanamke",
      "option.male": "Mwanaume",
      "option.nonbinary": "Isiyo-bainifu",
      "option.preferNot": "Sipendi kusema",
      "label.phone": "Simu",
      "btn.signup": "Fungua akaunti",
      mediaKicker: "Karibu tena",
      mediaHeadline: "Makazi yako yajayo yako hatua moja tu.",
      trustLine: "Faragha kwanza. Hakuna spam.",
      authTitle: "Ingia",
      authSubtitle: "Fikia safari, miadi na zana za mwenyeji.",
      tabLogin: "Ingia",
      tabSignup: "Jisajili",
      tabProperty: "Sajili mali",
    },
  };

  function applyI18n(lang) {
    const dict = i18n[lang] || i18n.en;

    // data-i18n nodes
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const next = dict[key] ?? i18n.en[key];
      if (typeof next === "string") el.textContent = next;
    });

    // id-based headline text
    const setTextById = (id, key) => {
      const el = document.getElementById(id);
      const next = dict[key] ?? i18n.en[key];
      if (el && typeof next === "string") el.textContent = next;
    };
    setTextById("mediaKicker", "mediaKicker");
    setTextById("mediaHeadline", "mediaHeadline");
    setTextById("trustLine", "trustLine");
    setTextById("authTitle", "authTitle");
    setTextById("authSubtitle", "authSubtitle");
    setTextById("tab-login", "tabLogin");
    setTextById("tab-signup", "tabSignup");
    setTextById("tab-property", "tabProperty");

    // Set document language & direction
    document.documentElement.lang = lang === "zh" ? "zh" : lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }

  // Language selector (top)
  const langToggle = /** @type {HTMLSelectElement|null} */ ($("#langToggle"));
  const languageSelect = /** @type {HTMLSelectElement|null} */ ($("#language"));
  const stored = window.localStorage.getItem("kq.lang");
  const initial = stored || (langToggle ? langToggle.value : "en");

  function setLang(lang) {
    if (langToggle) langToggle.value = lang;
    if (languageSelect) languageSelect.value = lang;
    window.localStorage.setItem("kq.lang", lang);
    applyI18n(lang);
  }

  if (langToggle) {
    langToggle.addEventListener("change", () => setLang(langToggle.value));
  }
  if (languageSelect) {
    languageSelect.addEventListener("change", () => setLang(languageSelect.value));
  }

  setLang(initial);
})();

// ========== AJAX AUTHENTICATION HANDLING ==========

(() => {
  // Helper to show status messages
  function showStatus(el, message, type = "error") {
    if (!el) return;
    el.textContent = message;
    el.style.color = type === "success" ? "green" : "red";
  }

  // LOGIN
  const loginForm = document.getElementById("loginForm");
  const loginStatus = document.getElementById("loginStatus");

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const identifier = loginForm.identifier.value.trim();
      const password = loginForm.password.value;

      showStatus(loginStatus, "Signing in...", "success");

      try {
        // Use API_CLIENT from api-client.js
        const result = await API_CLIENT.auth.login(identifier, password);

        if (result.success) {
          showStatus(loginStatus, result.message || "Logged in successfully!", "success");
          // Redirect after a short delay
          setTimeout(() => {
            window.location.href = "dashboard.html";
          }, 1000);
        } else {
          showStatus(loginStatus, result.message || "Login failed. Please try again.", "error");
        }
      } catch (err) {
        showStatus(loginStatus, "An error occurred. Try again.", "error");
        console.error(err);
      }
    });
  }

  // SIGN-UP
  const signupForm = document.getElementById("signupForm");
  const signupStatus = document.getElementById("signupStatus");

  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const payload = {
        fullName: signupForm.fullName.value.trim(),
        email: signupForm.email.value.trim(),
        password: signupForm.password.value,
        country: signupForm.country.value,
        language: signupForm.language.value,
        dob: signupForm.dob.value,
        gender: signupForm.gender.value,
        phone: signupForm.phone.value.trim(),
      };

      showStatus(signupStatus, "Creating account...", "success");

      try {
        // Use API_CLIENT from api-client.js
        const result = await API_CLIENT.auth.signup(payload);

        if (result.success) {
          showStatus(signupStatus, result.message || "Account created successfully!", "success");
          // Switch to login tab after signup
          setTimeout(() => {
            document.getElementById("tab-login")?.click();
            signupForm.reset();
          }, 1500);
        } else {
          showStatus(signupStatus, result.message || "Signup failed. Please try again.", "error");
        }
      } catch (err) {
        showStatus(signupStatus, "An error occurred. Try again.", "error");
        console.error(err);
      }
    });
  }
})();