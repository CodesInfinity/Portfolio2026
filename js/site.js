(() => {
  'use strict';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!reduce) root.classList.add('motion');

  const I18N = {
    es: {
      'doc.home': 'Agustín Rodríguez — Tech Lead Full Stack',
      'doc.about': 'Sobre mí — Agustín Rodríguez',
      'meta.home': 'Agustín Rodríguez Aguilar, Tech Lead Full Stack. Diseño sistemas complejos y los llevo a producción.',
      'meta.about': 'Agustín Rodríguez es Tech Lead Full Stack en Campohelios. Diseña, construye y dirige el software que usa la empresa.',
      skip: 'Saltar al contenido',
      'nav.work': 'Trabajo',
      'nav.about': 'Sobre mí',
      'nav.cv': 'Currículum',
      'nav.sections': 'Secciones',
      'nav.links': 'Enlaces',
      'nav.lang': 'Idioma',
      'theme.dark': 'Cambiar a modo oscuro',
      'theme.light': 'Cambiar a modo claro',
      toast: 'Correo copiado',
      hello: '<span><em>Hola.</em></span><br><span>Soy Agustín,</span><br><span>Tech Lead Full Stack en Campohelios</span>',
      'lede.1': 'Últimamente diseño y dirijo el software de una empresa de energía solar: el sistema que une comercial, ingeniería y operaciones, y el motor que convierte un dimensionado fotovoltaico en una oferta.',
      'lede.2': 'Antes, construí <a href="https://github.com/CodesInfinity/nova-ticketing" target="_blank" rel="noopener noreferrer">Nova</a>, una plataforma de reservas pensada para que, aunque coincidan muchas peticiones, una localidad se venda una sola vez.',
      'to.work': 'Ver el trabajo',
      'erp.kicker': 'Campohelios · En producción',
      'erp.title': 'ERP corporativo',
      'erp.tag': 'La operativa de una empresa, en un solo sistema.',
      'erp.body': 'Procesos comerciales, técnicos y operativos que no se hablaban. Diseñé la arquitectura y el modelo de datos, construí la plataforma y dirijo al equipo que la mantiene. Interfaz y dominio separados; una sola fuente de verdad.',
      'erp.meta': 'Arquitectura · Modelo de datos · Liderazgo',
      'erp.p1': 'Comercial',
      'erp.p2': 'Ingeniería',
      'erp.p3': 'Operaciones',
      'erp.p4': 'Cierre',
      'solar.kicker': 'Campohelios · En producción',
      'solar.title': 'Presupuestación solar',
      'solar.tag': 'De variables de ingeniería a una oferta.',
      'solar.body': 'El dimensionado se hacía a mano, difícil de repetir. Diseñé un motor paramétrico: las reglas viven en el cálculo, no en la pantalla. La misma entrada produce siempre la misma propuesta, lista para el flujo comercial.',
      'solar.meta': 'Motor de cálculo · Validación · Integración',
      'solar.p1': 'Entrada',
      'solar.p2': 'Reglas',
      'solar.p3': 'Cálculo',
      'solar.p4': 'Oferta',
      'nova.kicker': 'Ingeniería · Alta concurrencia',
      'nova.tag': 'Muchas peticiones. Una butaca. Una sola venta.',
      'nova.body': 'Bajo pico, dos lecturas ven la misma localidad libre y ambas la confirman. Un bloqueo de vida corta decide quién entra; solo esa petición abre la transacción. El repositorio está <a href="https://github.com/CodesInfinity/nova-ticketing" target="_blank" rel="noopener noreferrer">abierto</a>.',
      'nova.meta': 'Reservas · Bloqueo · Pruebas de estrés',
      'nova.p1': 'Petición',
      'nova.p2': 'Bloqueo',
      'nova.p3': 'Transacción',
      'nova.p4': 'Butaca',
      'about.title': 'Sobre mí',
      'about.p1': 'Agustín Rodríguez es Tech Lead Full Stack en <em>Campohelios</em>. Diseña, construye y dirige el software que usa la empresa: la arquitectura, el modelo de datos, el desarrollo y cada versión que llega a producción.',
      'about.p2': 'Dirige a un equipo de desarrollo. Planifica el trabajo, revisa cada cambio y mantiene el modelo coherente. Le interesa el problema completo: qué necesita el negocio, cómo estructurar el software sin complejidad artificial y cómo operarlo cuando ya lo usa la empresa.',
      'about.p3': 'Se formó en Ingeniería Informática en la Universidad de Huelva, después de ciclos de desarrollo de aplicaciones web y de sistemas y redes. Vive en Huelva y trabaja en remoto.',
      'about.p4': 'Escríbeme a <a href="mailto:agusmatic21@gmail.com">agusmatic21@gmail.com</a> o en <a href="https://www.linkedin.com/in/agustin-rodriguez-aguilar/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.',
      'about.photo': 'Retrato de Agustín Rodríguez',
      'about.place': 'Huelva, España',
      'edu.1t': 'Ingeniería Informática',
      'edu.1p': 'ETSI, Universidad de Huelva',
      'edu.2': 'Desarrollo de Aplicaciones Web',
      'edu.3': 'Sistemas Microinformáticos y Redes',
      'rec.title': 'Reconocimientos',
      'rec.scien.title': '1.er Premio — ScienCity 2024',
      'rec.scien.place': 'Innovación en Smart Cities, Universidad de Huelva',
      'rec.scien.body': 'Sistema inteligente de optimización de rutas, predicción de congestión y análisis del impacto del tráfico en la seguridad y calidad de vida urbana.',
      'conf.title': 'Conferencias visitadas',
      'conf.malaga': 'Málaga, España',
      'conf.huelva': 'Huelva, España',
      'conf.cyber.title': 'Congreso de Ciberseguridad de Andalucía 2022'
    },
    en: {
      'doc.home': 'Agustín Rodríguez — Tech Lead Full Stack',
      'doc.about': 'About — Agustín Rodríguez',
      'meta.home': 'Agustín Rodríguez Aguilar, Tech Lead Full Stack. I design complex systems and take them to production.',
      'meta.about': 'Agustín Rodríguez is Tech Lead Full Stack at Campohelios. He designs, builds, and leads the software the company runs on.',
      skip: 'Skip to content',
      'nav.work': 'Work',
      'nav.about': 'About',
      'nav.cv': 'CV',
      'nav.sections': 'Sections',
      'nav.links': 'Links',
      'nav.lang': 'Language',
      'theme.dark': 'Switch to dark mode',
      'theme.light': 'Switch to light mode',
      toast: 'Email copied',
      hello: '<span><em>Hello.</em></span><br><span>I\'m Agustín,</span><br><span>Tech Lead Full Stack at Campohelios</span>',
      'lede.1': 'Lately I design and lead the software of a solar energy company: the system that joins sales, engineering, and operations, and the engine that turns a photovoltaic layout into an offer.',
      'lede.2': 'Before that I built <a href="https://github.com/CodesInfinity/nova-ticketing" target="_blank" rel="noopener noreferrer">Nova</a>, a ticketing platform designed so that, even when many requests arrive at once, a seat is sold only once.',
      'to.work': 'See the work',
      'erp.kicker': 'Campohelios · In production',
      'erp.title': 'Corporate ERP',
      'erp.tag': 'A company’s operations, in one system.',
      'erp.body': 'Sales, technical, and operational processes that did not talk to each other. I designed the architecture and the data model, built the platform, and lead the team that maintains it. Interface and domain kept apart; a single source of truth.',
      'erp.meta': 'Architecture · Data model · Leadership',
      'erp.p1': 'Sales',
      'erp.p2': 'Engineering',
      'erp.p3': 'Operations',
      'erp.p4': 'Close',
      'solar.kicker': 'Campohelios · In production',
      'solar.title': 'Solar quoting',
      'solar.tag': 'From engineering variables to an offer.',
      'solar.body': 'Sizing was done by hand, hard to repeat. I designed a parametric engine: the rules live in the calculation, not on the screen. The same input always yields the same proposal, ready for the sales flow.',
      'solar.meta': 'Calculation engine · Validation · Integration',
      'solar.p1': 'Input',
      'solar.p2': 'Rules',
      'solar.p3': 'Calculation',
      'solar.p4': 'Offer',
      'nova.kicker': 'Engineering · High concurrency',
      'nova.tag': 'Many requests. One seat. One sale.',
      'nova.body': 'Under load, two reads see the same seat free and both confirm it. A short-lived lock decides who enters; only that request opens the transaction. The repository is <a href="https://github.com/CodesInfinity/nova-ticketing" target="_blank" rel="noopener noreferrer">open</a>.',
      'nova.meta': 'Booking · Locking · Stress tests',
      'nova.p1': 'Request',
      'nova.p2': 'Lock',
      'nova.p3': 'Transaction',
      'nova.p4': 'Seat',
      'about.title': 'About',
      'about.p1': 'Agustín Rodríguez is Tech Lead Full Stack at <em>Campohelios</em>. He designs, builds, and leads the software the company runs on: the architecture, the data model, the development, and every release that reaches production.',
      'about.p2': 'He leads a development team. He plans the work, reviews every change, and keeps the model coherent. He is interested in the whole problem: what the business needs, how to structure the software without fake complexity, and how to operate it once the company depends on it.',
      'about.p3': 'He studied Computer Engineering at the University of Huelva, after vocational programmes in web application development and in systems and networks. He lives in Huelva and works remotely.',
      'about.p4': 'Write to <a href="mailto:agusmatic21@gmail.com">agusmatic21@gmail.com</a> or on <a href="https://www.linkedin.com/in/agustin-rodriguez-aguilar/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.',
      'about.photo': 'Portrait of Agustín Rodríguez',
      'about.place': 'Huelva, Spain',
      'edu.1t': 'Computer Engineering',
      'edu.1p': 'ETSI, University of Huelva',
      'edu.2': 'Web Application Development',
      'edu.3': 'Microcomputer Systems and Networks',
      'rec.title': 'Recognitions',
      'rec.scien.title': '1st Prize — ScienCity 2024',
      'rec.scien.place': 'Innovation in Smart Cities, University of Huelva',
      'rec.scien.body': 'An intelligent system for route optimisation, congestion prediction, and analysis of traffic’s impact on urban safety and quality of life.',
      'conf.title': 'Conferences attended',
      'conf.malaga': 'Málaga, Spain',
      'conf.huelva': 'Huelva, Spain',
      'conf.cyber.title': 'Andalusia Cybersecurity Congress 2022'
    }
  };

  const themeMeta = document.querySelector('[data-theme-color]');
  const themeBtn = document.querySelector('[data-theme-toggle]');
  const dict = () => I18N[root.lang === 'en' ? 'en' : 'es'];

  const applyLang = (lang, persist) => {
    const next = lang === 'en' ? 'en' : 'es';
    root.lang = next;
    if (persist) try { localStorage.setItem('lang', next); } catch (e) {}
    const t = I18N[next];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key] != null) el.textContent = t[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (t[key] != null) el.innerHTML = t[key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (t[key] != null) el.setAttribute('aria-label', t[key]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (t[key] != null) el.setAttribute('alt', t[key]);
    });
    document.querySelectorAll('[data-i18n-meta]').forEach((el) => {
      const key = el.getAttribute('data-i18n-meta');
      if (t[key] != null) el.setAttribute('content', t[key]);
    });
    const about = location.pathname.includes('/about');
    document.title = about ? t['doc.about'] : t['doc.home'];
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === next ? 'true' : 'false');
    });
    syncThemeLabel();
  };

  const syncThemeLabel = () => {
    const dark = root.dataset.theme === 'dark';
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#0c0c0d' : '#fafafa');
    if (themeBtn) themeBtn.setAttribute('aria-label', dict()[dark ? 'theme.light' : 'theme.dark']);
  };
  const applyTheme = (theme, persist) => {
    root.dataset.theme = theme;
    if (persist) try { localStorage.setItem('theme', theme); } catch (e) {}
    syncThemeLabel();
  };

  applyLang(root.lang === 'en' ? 'en' : 'es', false);

  if (themeBtn) {
    themeBtn.addEventListener('click', (e) => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      if (reduce || !document.startViewTransition) { applyTheme(next, true); return; }
      const r = themeBtn.getBoundingClientRect();
      const x = e.clientX || r.left + r.width / 2;
      const y = e.clientY || r.top + r.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const vt = document.startViewTransition(() => applyTheme(next, true));
      vt.ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
    });
  }

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang'), true));
  });

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const toast = document.querySelector('[data-toast]');
  const mail = document.querySelector('[data-copy]');
  if (mail) {
    mail.addEventListener('click', async (e) => {
      if (!navigator.clipboard) return;
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(mail.dataset.copy);
        if (toast) {
          toast.textContent = dict().toast;
          toast.classList.add('is-on');
          setTimeout(() => toast.classList.remove('is-on'), 1600);
        }
      } catch (err) {
        location.href = mail.href;
      }
    });
  }

  if (fine && !reduce && themeBtn) {
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = themeBtn.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = Math.max(-8, Math.min(8, (e.clientX - cx) * 0.04));
      const dy = Math.max(-8, Math.min(8, (e.clientY - cy) * 0.04));
      themeBtn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    addEventListener('pointerleave', () => { themeBtn.style.transform = ''; });
  }
})();
