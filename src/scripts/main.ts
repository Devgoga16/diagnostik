// Interacciones de la web. Cada bloque comprueba que sus elementos existan,
// porque el mismo script corre en la landing y en las páginas de artículos.

// ---------- Header con sombra al hacer scroll ----------
const header = document.getElementById('header');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ---------- Barra inferior móvil: aparece cuando el hero sale de pantalla ----------
const mobileBar = document.querySelector('.mobile-bar');
const hero = document.getElementById('inicio');
if (mobileBar) {
  if (hero) {
    new IntersectionObserver(([entry]) => {
      mobileBar.classList.toggle('is-visible', !entry.isIntersecting);
    }, { threshold: 0.15 }).observe(hero);
  } else {
    mobileBar.classList.add('is-visible');
  }
}

// ---------- Menú móvil ----------
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  const setMenu = (open: boolean) => {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menuBtn.querySelector('use')?.setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // ---------- Enlace activo según la sección visible ----------
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a:not(.btn)')];
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-current', a.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((a) => {
    const section = a.hash && a.pathname === location.pathname ? document.getElementById(a.hash.slice(1)) : null;
    if (section) sectionObserver.observe(section);
  });
}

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
const tabs = document.querySelectorAll<HTMLButtonElement>('.tab');
const posts = document.querySelectorAll<HTMLElement>('#posts .post');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      t.classList.toggle('is-active', t === tab);
      t.setAttribute('aria-selected', String(t === tab));
    });
    const filter = tab.dataset.filter;
    posts.forEach((p) => {
      const show = filter === 'all' || p.dataset.type === filter;
      p.classList.toggle('is-hidden', !show);
      if (show) p.classList.add('is-in');
    });
  });
});

// ---------- Botones de servicio preseleccionan el formulario ----------
const serviceSelect = document.getElementById('serviceSelect') as HTMLSelectElement | null;
if (serviceSelect) {
  document.querySelectorAll<HTMLElement>('[data-service]').forEach((el) => {
    el.addEventListener('click', () => {
      const option = [...serviceSelect.options].find((o) => o.text === el.dataset.service);
      if (option) serviceSelect.value = option.text;
    });
  });
}

// ---------- Formulario → WhatsApp ----------
const form = document.getElementById('bookingForm') as HTMLFormElement | null;
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalid: HTMLInputElement | null = null;
    form.querySelectorAll<HTMLInputElement>('[required]').forEach((field) => {
      const ok = field.value.trim() !== '';
      field.classList.toggle('is-invalid', !ok);
      if (!ok && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) { (firstInvalid as HTMLInputElement).focus(); return; }

    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const nombre = [d.nombre, d.apellido].filter(Boolean).join(' ').trim();
    const lines = [
      `Hola Diagnostika, soy ${nombre}.`,
      `Quisiera agendar una cita para: ${d.servicio}.`,
      `Mi celular: ${d.celular}`,
      d.correo ? `Correo: ${d.correo}` : '',
      d.mensaje ? `\n${d.mensaje}` : '',
    ].filter(Boolean);
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
  form.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.classList.contains('is-invalid') && t.value.trim()) t.classList.remove('is-invalid');
  });
}
