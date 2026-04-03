  (function(){
      const footer = document.getElementById('kq-footer');
      if(!footer) return;

      const root = document.documentElement;
      const surface = document.getElementById('kqSurface');

      const THEME_KEY = 'kqTheme'; // 'day' | 'night' | 'auto'
      const LANG_KEY  = 'kqLang';  // 'en' | 'st' | 'fr'

      // --- Fade-in on view
      const io = new IntersectionObserver((entries)=>{
        for(const e of entries){
          if(e.isIntersecting) surface?.classList.add('is-visible');
        }
      }, { threshold: 0.18 });
      if(surface) io.observe(surface);

      // --- Active nav highlighting
      function setActiveRoute(path){
        const nav = footer.querySelector('#kqNav');
        if(!nav) return;
        const links = nav.querySelectorAll('a[data-route]');
        links.forEach(a => a.removeAttribute('aria-current'));
        const best = Array.from(links).find(a => a.getAttribute('data-route') === path)
          || Array.from(links).find(a => path.startsWith(a.getAttribute('data-route')) && a.getAttribute('data-route') !== '/');
        if(best) best.setAttribute('aria-current', 'page');
      }
      setActiveRoute(location.pathname || '/');

      // --- Theme (auto by time + user pref)
      function autoThemeByTime(){
        const h = new Date().getHours();
        return (h >= 6 && h < 19) ? 'day' : 'night';
      }
      function getStoredTheme(){ return localStorage.getItem(THEME_KEY) || 'auto'; }
      function applyTheme(mode){
        const finalTheme = (mode === 'auto') ? autoThemeByTime() : mode;
        root.setAttribute('data-kq-theme', finalTheme);
        const btn = document.getElementById('kqThemeToggle');
        if(btn){
          btn.setAttribute('aria-pressed', mode !== 'auto' ? 'true' : 'false');
          btn.dataset.mode = mode;
          btn.title = (mode === 'auto') ? 'Theme: Auto (based on time)' : ('Theme: ' + mode);
        }
      }
      function cycleTheme(){
        const cur = getStoredTheme(); // auto -> night -> day -> auto
        const next = (cur === 'auto') ? 'night' : (cur === 'night') ? 'day' : 'auto';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      }
      applyTheme(getStoredTheme());
      document.getElementById('kqThemeToggle')?.addEventListener('click', cycleTheme);
      setInterval(()=>{ if(getStoredTheme() === 'auto') applyTheme('auto'); }, 60_000);

      // =========================
      // Apple-like parallax engine
      // =========================
      const scene = document.getElementById('kqScene');
      const layers = Array.from(footer.querySelectorAll('.kq-layer[data-depth]'));

      let rafId = 0;

      // pointer
      let mx = 0, my = 0, tmx = 0, tmy = 0;

      // scroll progress (smoothed)
      let sp = 0, tsp = 0;

      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));

      function getScrollProgress(){
        const r = footer.getBoundingClientRect();
        const vh = Math.max(1, window.innerHeight || 1);

        // 0..1 while footer passes; tuned for strong cinematic feel
        const start = vh * 0.95;
        const end   = -r.height * 0.65;
        const p = (start - r.top) / (start - end);
        return clamp(p, 0, 1);
      }

      function schedule(){
        if(rafId) return;
        rafId = requestAnimationFrame(tick);
      }

      function tick(){
        rafId = 0;

        // smooth pointer + scroll
        mx += (tmx - mx) * 0.10;
        my += (tmy - my) * 0.10;
        tsp = getScrollProgress();
        sp += (tsp - sp) * 0.08;

        // scene-level motion
        const travelY = (sp - 0.5) * -220;   // px
        const travelZ = sp * 0.06;           // scale curve

        if(scene && !reduceMotion){
          scene.style.transform =
            `translate3d(${(mx*14).toFixed(2)}px, ${(travelY + my*10).toFixed(2)}px, 0) scale(${(1 + travelZ).toFixed(4)})`;
        }

        // per-layer depth
        for(const el of layers){
          const d = parseFloat(el.dataset.depth || '0.12');

          const y = (sp - 0.5) * (-520 * d);
          const x = mx * (90 * d);
          const s = 1 + (d * 0.08) + (sp * d * 0.06);

          const o = clamp(0.18 + (1 - d) * 0.95, 0.12, 1);

          el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
          el.style.opacity = o.toFixed(3);

          if(el.classList.contains('kq-layer--clouds')){
            el.style.filter = `blur(${(2.4 + sp*1.2).toFixed(2)}px)`;
          }
          if(el.classList.contains('kq-layer--orbs')){
            el.style.filter = `blur(${(2.0 + (1-sp)*1.1).toFixed(2)}px)`;
          }
        }

        // sync CSS vars used by small UI micro-parallax
        footer.style.setProperty('--kq-parallaxX', (mx * 10).toFixed(2) + 'px');
        footer.style.setProperty('--kq-parallaxY', ((sp - 0.5) * 60 + my * 8).toFixed(2));
      }

      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });

      footer.addEventListener('pointermove', (e)=>{
        const r = footer.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
        const ny = ((e.clientY - r.top)  / Math.max(1, r.height)) * 2 - 1;
        tmx = clamp(nx, -1, 1);
        tmy = clamp(ny, -1, 1);
        schedule();
      }, { passive: true });

      footer.addEventListener('pointerleave', ()=>{
        tmx = 0; tmy = 0;
        schedule();
      }, { passive: true });

      // --- Particles (paused when offscreen)
      const canvas = document.getElementById('kqParticles');
      const ctx = canvas?.getContext('2d', { alpha: true });
      let pRunning = false;
      let pRaf = 0;
      let particles = [];
      let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

      function resizeCanvas(){
        if(!canvas) return;
        const r = footer.getBoundingClientRect();
        const w = Math.max(1, Math.floor(r.width));
        const h = Math.max(1, Math.floor(r.height));
        dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        if(ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function seedParticles(){
        if(!canvas) return;
        const w = canvas.clientWidth || 1;
        const h = canvas.clientHeight || 1;
        const count = Math.round(Math.min(90, Math.max(38, w / 18)));
        particles = new Array(count).fill(0).map(()=>({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.8 + Math.random() * 1.8,
          vx: (-0.12 + Math.random() * 0.24),
          vy: (-0.18 + Math.random() * 0.20),
          a: 0.14 + Math.random() * 0.26,
          hue: Math.random() < 0.70 ? 'purple' : 'mint'
        }));
      }

      function particleColor(p){
        const t = root.getAttribute('data-kq-theme') || 'night';
        if(p.hue === 'mint'){
          return t === 'day' ? `rgba(25,195,125,${p.a})` : `rgba(102,247,210,${p.a})`;
        }
        return t === 'day' ? `rgba(90,59,255,${p.a})` : `rgba(167,123,255,${p.a})`;
      }

      function stepParticles(){
        if(!canvas || !ctx) return;
        const w = canvas.clientWidth || 1;
        const h = canvas.clientHeight || 1;

        ctx.clearRect(0,0,w,h);

        // gentle glow wash
        ctx.save();
        const g1 = ctx.createRadialGradient(w*0.18, h*0.92, 10, w*0.18, h*0.92, Math.max(w,h)*0.60);
        g1.addColorStop(0, 'rgba(167,123,255,0.10)');
        g1.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g1;
        ctx.fillRect(0,0,w,h);
        ctx.restore();

        const yInfluence = ((sp - 0.5) * 0.20);

        for(const p of particles){
          p.x += p.vx + mx * 0.08;
          p.y += p.vy + yInfluence;

          if(p.x < -10) p.x = w + 10;
          if(p.x > w + 10) p.x = -10;
          if(p.y < -10) p.y = h + 10;
          if(p.y > h + 10) p.y = -10;

          ctx.beginPath();
          ctx.fillStyle = particleColor(p);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
          ctx.fill();
        }

        pRaf = requestAnimationFrame(stepParticles);
      }

      const pIO = new IntersectionObserver((entries)=>{
        const visible = entries.some(e => e.isIntersecting);
        const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if(!canvas || !ctx) return;

        if(visible && !rm){
          if(!pRunning){
            pRunning = true;
            resizeCanvas();
            seedParticles();
            cancelAnimationFrame(pRaf);
            pRaf = requestAnimationFrame(stepParticles);
          }
        } else {
          pRunning = false;
          cancelAnimationFrame(pRaf);
          const w = canvas.clientWidth || 1;
          const h = canvas.clientHeight || 1;
          ctx.clearRect(0,0,w,h);
        }
      }, { threshold: 0.10 });

      if(canvas) pIO.observe(footer);
      window.addEventListener('resize', ()=>{ resizeCanvas(); seedParticles(); }, { passive:true });

      // --- Newsletter (demo handler)
      document.getElementById('kqNewsletter')?.addEventListener('submit', (e)=>{
        e.preventDefault();
        const email = document.getElementById('kqEmail')?.value?.trim();
        if(!email) return;
        alert('Subscribed: ' + email);
        e.target.reset();
      });

      // --- Back to top
      document.getElementById('kqScrollTop')?.addEventListener('click', ()=>{
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // --- i18n
      const i18n = {
        en: {
          tagline: "Explore Lesotho with divinity, poetry, and excellence. Every journey tells a story.",
          themeToggle: "Night/Day",
          newsletter: "KingdomQuest Newsletter",
          newsletterCopy: "Receive poetic routes, mountain-born offers, and cultural highlights—crafted with meaning.",
          emailLabel: "Email",
          subscribe: "Subscribe",
          newsletterHint: "Multilingual-ready, accessible, and optimized—no heavy third-party scripts.",
          explore: "Explore",
          home: "Home",
          destinations: "Destinations",
          cuisine: "Cuisine",
          accommodation: "Accommodation",
          events: "Events",
          transport: "Transport",
          aboutLesotho: "About Lesotho",
          information: "Information",
          faqs: "FAQs",
          safety: "Travel Safety",
          sustainability: "Sustainability",
          legal: "Legal",
          privacy: "Privacy",
          terms: "Terms",
          contact: "Contact",
          support: "Support",
          hq: "Head office",
          companyLine: "Company: KQ-LES-2026 · Highlands Division",
          addressLine: "Maseru · Lesotho Highlands",
          follow: "Follow",
          beginJourney: "Begin the Journey",
          backToTop: "Back to top",
          trusted: "Trusted journeys",
          secure: "Secure payments",
          support24: "24/7 support",
          experienceCopy: "Sacred landscapes. Cultural poetry. Royal heritage. Intelligent journeys designed with meaning.",
          copyright: "© 2026 KingdomQuest. Bringing the magic of Lesotho to every journey."
        },
        st: {
          tagline: "Hlahloba Lesotho ka bomolimo, thothokiso le bokhabane. Leeto le leng le le leng le phetela pale.",
          themeToggle: "Bosiu/Motshehare",
          newsletter: "Lengolo la KingdomQuest",
          newsletterCopy: "Amohela ditsela tsa thothokiso, ditheolelo tsa dithaba, le dipale tsa setso—ka moelelo.",
          emailLabel: "Imeile",
          subscribe: "Ngodisa",
          newsletterHint: "E loketse dipuo tse ngata, e fumaneha, e potlakile—ha ho scripts tse boima.",
          explore: "Hlahloba",
          home: "Lehae",
          destinations: "Libaka",
          cuisine: "Lijo",
          accommodation: "Bolulo",
          events: "Liketsahalo",
          transport: "Dipalangwang",
          aboutLesotho: "Ka Lesotho",
          information: "Tlhahisoleseding",
          faqs: "Dipotso",
          safety: "Polokeho ya Maeto",
          sustainability: "Tshehetso ya Tlhaho",
          legal: "Molao",
          privacy: "Boikunutu",
          terms: "Melao",
          contact: "Iteanye",
          support: "Tshehetso",
          hq: "Ofisi e Kgolo",
          companyLine: "Khampani: KQ-LES-2026 · Karolo ya Highlands",
          addressLine: "Maseru · Dithaba tsa Lesotho",
          follow: "Latela",
          beginJourney: "Qala Leeto",
          backToTop: "Kgutlela hodimo",
          trusted: "Maeto a tshepehang",
          secure: "Tefo e sireletsehileng",
          support24: "Tshehetso 24/7",
          experienceCopy: "Mafika a halalelang. Thothokiso ya setso. Lefa la borena. Maeto a bohlale a nang le moelelo.",
          copyright: "© 2026 KingdomQuest. Re tlisa boloi ba Lesotho leetong le leng le le leng."
        },
        fr: {
          tagline: "Explorez le Lesotho avec divinité, poésie et excellence. Chaque voyage raconte une histoire.",
          themeToggle: "Nuit/Jour",
          newsletter: "Newsletter KingdomQuest",
          newsletterCopy: "Recevez des itinéraires poétiques, des offres nées des montagnes et des instants culturels—pleins de sens.",
          emailLabel: "E-mail",
          subscribe: "S’abonner",
          newsletterHint: "Prêt pour le multilingue, accessible et performant—sans scripts tiers lourds.",
          explore: "Explorer",
          home: "Accueil",
          destinations: "Destinations",
          cuisine: "Cuisine",
          accommodation: "Hébergement",
          events: "Événements",
          transport: "Transport",
          aboutLesotho: "À propos du Lesotho",
          information: "Informations",
          faqs: "FAQ",
          safety: "Sécurité",
          sustainability: "Durabilité",
          legal: "Mentions légales",
          privacy: "Confidentialité",
          terms: "Conditions",
          contact: "Contact",
          support: "Support",
          hq: "Siège",
          companyLine: "Société : KQ-LES-2026 · Highlands Division",
          addressLine: "Maseru · Hautes terres du Lesotho",
          follow: "Suivre",
          beginJourney: "Commencer le voyage",
          backToTop: "Haut de page",
          trusted: "Voyages de confiance",
          secure: "Paiements sécurisés",
          support24: "Support 24/7",
          experienceCopy: "Paysages sacrés. Poésie culturelle. Héritage royal. Des voyages intelligents, porteurs de sens.",
          copyright: "© 2026 KingdomQuest. La magie du Lesotho, à chaque voyage."
        }
      };

      function applyLang(lang){
        const dict = i18n[lang] || i18n.en;
        footer.querySelectorAll('[data-i18n]').forEach(el=>{
          const key = el.getAttribute('data-i18n');
          if(dict[key]) el.textContent = dict[key];
        });
      }

      const langSel = document.getElementById('kqLang');
      const storedLang = localStorage.getItem(LANG_KEY) || 'en';
      if(langSel){
        langSel.value = storedLang;
        langSel.addEventListener('change', ()=>{
          localStorage.setItem(LANG_KEY, langSel.value);
          applyLang(langSel.value);
        });
      }
      applyLang(storedLang);

      // Public hooks (SPA)
      window.KQFooter = {
        setActive: setActiveRoute,
        setTheme: (mode)=>{ localStorage.setItem(THEME_KEY, mode); applyTheme(mode); },
        setLang:  (lang)=>{ localStorage.setItem(LANG_KEY, lang); applyLang(lang); if(langSel) langSel.value = lang; }
      };

      // kick off
      resizeCanvas();
      schedule();
    })();