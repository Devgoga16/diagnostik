(() => {
  const WA_NUMBER = '51932484844';
  document.documentElement.classList.add('js');

  // ---------- Header con sombra al hacer scroll + barra móvil ----------
  const header = document.getElementById('header');
  const mobileBar = document.querySelector('.mobile-bar');
  const hero = document.getElementById('inicio');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // La barra inferior aparece cuando el hero (con sus CTAs) sale de pantalla
  new IntersectionObserver(([entry]) => {
    mobileBar.classList.toggle('is-visible', !entry.isIntersecting);
  }, { threshold: 0.15 }).observe(hero);

  // ---------- Menú móvil ----------
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menuBtn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // ---------- Enlace activo en el menú ----------
  const links = [...nav.querySelectorAll('a:not(.btn)')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => sectionObserver.observe(s));

  // ---------- Aparición al hacer scroll (una sola vez) ----------
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      obs.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // ---------- Filtro de Diagnostika Informa ----------
  const tabs = document.querySelectorAll('.tab');
  const posts = document.querySelectorAll('.post');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
      const f = tab.dataset.filter;
      posts.forEach((p) => {
        const show = f === 'all' || p.dataset.type === f;
        p.classList.toggle('is-hidden', !show);
        if (show) p.classList.add('is-in');
      });
    });
  });

  // ---------- Botones de servicio preseleccionan el formulario ----------
  const serviceSelect = document.getElementById('serviceSelect');
  document.querySelectorAll('[data-service]').forEach((el) => {
    el.addEventListener('click', () => {
      const value = el.dataset.service;
      const option = [...serviceSelect.options].find((o) => o.text === value);
      if (option) serviceSelect.value = option.text;
    });
  });

  // ---------- Formulario → WhatsApp ----------
  const form = document.getElementById('bookingForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalid = null;
    form.querySelectorAll('[required]').forEach((field) => {
      const ok = field.value.trim() !== '';
      field.classList.toggle('is-invalid', !ok);
      if (!ok && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    const d = Object.fromEntries(new FormData(form));
    const nombre = [d.nombre, d.apellido].filter(Boolean).join(' ').trim();
    const lines = [
      `Hola Diagnostika, soy ${nombre}.`,
      `Quisiera agendar una cita para: ${d.servicio}.`,
      `Mi celular: ${d.celular}`,
      d.correo ? `Correo: ${d.correo}` : '',
      d.mensaje ? `\n${d.mensaje}` : '',
    ].filter(Boolean);
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
  form.addEventListener('input', (e) => {
    if (e.target.classList.contains('is-invalid') && e.target.value.trim()) e.target.classList.remove('is-invalid');
  });
})();
