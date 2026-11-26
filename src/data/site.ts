// Datos del centro. Cambia aquí y se actualiza en toda la web.
export const site = {
  name: 'Diagnostika',
  tagline: 'Centro Psicológico',
  url: 'https://diagnostika.com.pe',
  phone: '932 484 844',
  phoneE164: '+51932484844',
  whatsapp: '51932484844',
  email: 'consulta@diagnostika.com.pe', // TODO: confirmar con el centro (.com o .com.pe)
  address: 'Jr. Bajada Balta 131, of. 205',
  district: 'Miraflores',
  city: 'Lima',
  hoursShort: 'Lun. a sáb. · 8:00 a. m. – 10:00 p. m.',
  hoursLong: 'Lunes a sábado de 8:00 a. m. a 10:00 p. m.',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61560117796259',
    instagram: 'https://www.instagram.com/diagnostikaperu',
    tiktok: 'https://www.tiktok.com/@diagnostikaperu',
  },
} as const;

export const waLink = (text = 'Hola Diagnostika, quisiera agendar una cita.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/#equipo', label: 'Equipo' },
  { href: '/#informa', label: 'Diagnostika Informa' },
  { href: '/#faq', label: 'Preguntas' },
  { href: '/#contacto', label: 'Contacto' },
];
