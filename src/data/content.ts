// Contenido de las secciones de la landing.
const unsplash = (id: string, w = 700) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;

export const services = [
  {
    icon: 'heart',
    title: 'Terapia de pareja',
    text: 'Fortalece tu relación y mejora la comunicación. Los ayudamos a resolver conflictos y a crecer juntos.',
    points: ['Problemas de comunicación', 'Crisis, celos o infidelidad', 'Decisiones importantes en pareja'],
    image: unsplash('1494774157365-9e04c6720e47'),
    alt: 'Pareja tomada de la mano al atardecer',
    cta: 'Agendar terapia de pareja',
    option: 'Terapia de pareja',
  },
  {
    icon: 'user',
    title: 'Terapia para adultos',
    text: 'Encuentra apoyo y herramientas para enfrentar los retos de la vida, cuidando tu bienestar emocional y tu crecimiento personal.',
    points: ['Ansiedad, estrés y depresión', 'Duelo y pérdidas', 'Autoestima y crecimiento personal'],
    image: unsplash('1543269865-cbf427effbad'),
    alt: 'Dos personas conversando con calma en una mesa',
    cta: 'Agendar terapia individual',
    option: 'Terapia para adultos',
    featured: true,
  },
  {
    icon: 'sprout',
    title: 'Niños y adolescentes',
    text: 'Ayudamos a desarrollar habilidades emocionales y resiliencia en un ambiente seguro, trabajando de la mano con la familia.',
    points: ['Conducta y manejo de emociones', 'Dificultades escolares', 'Bullying y relaciones sociales'],
    image: unsplash('1544776193-352d25ca82cd'),
    alt: 'Niña leyendo acompañada de una adulta',
    cta: 'Agendar para mi hijo(a)',
    option: 'Terapia para niños y adolescentes',
  },
];

export const serviceOptions = [
  'Terapia de pareja',
  'Terapia para adultos',
  'Terapia para niños y adolescentes',
  'Consulta clínica psicológica',
  'Consultoría para empresas',
  'Aún no lo sé, necesito orientación',
];

export const trust = [
  { icon: 'lock', title: '100% confidencial', text: 'Tu historia queda entre tú y tu psicólogo.' },
  { icon: 'brain', title: 'Basado en evidencia', text: 'Enfoques terapéuticos con respaldo científico.' },
  { icon: 'pin', title: 'En el corazón de Miraflores', text: 'Ubicación céntrica y de fácil acceso.' },
  { icon: 'clock', title: 'Horario extendido', text: 'Hasta las 10:00 p. m., también sábados.' },
];

export const motives = [
  'Ansiedad o preocupación constante',
  'Tristeza que no se va',
  'Estrés laboral',
  'Duelo o pérdida',
  'Discusiones en pareja',
  'Baja autoestima',
  'Problemas para dormir',
  'Cambios de conducta en mi hijo',
  'Bajo rendimiento escolar',
  'Ataques de pánico',
  'Separación o divorcio',
  'Me siento abrumado(a)',
];

export const steps = [
  { title: 'Escríbenos', text: 'Contáctanos por WhatsApp, teléfono o el formulario. Te respondemos a la brevedad y resolvemos tus dudas.' },
  { title: 'Primera sesión', text: 'Conversamos sobre lo que te trae a consulta y evaluamos tu situación con calma y sin juicios.' },
  { title: 'Tu plan de terapia', text: 'Definimos juntos objetivos y frecuencia de sesiones, y te acompañamos en cada avance.' },
];

export const values = ['Empatía', 'Profesionalismo', 'Compromiso', 'Innovación', 'Respeto', 'Confidencialidad', 'Inclusión'];

// TODO: reemplazar por el equipo real (nombre, especialidad, C.Ps.P. y foto en /public/equipo/).
export const team = [
  { name: 'Ps. Nombre Apellido', role: 'Terapia de pareja y familia', cpsp: '00000', photo: unsplash('1573497019236-17f8177b81e8', 500) + '&crop=faces' },
  { name: 'Ps. Nombre Apellido', role: 'Terapia para adultos', cpsp: '00000', photo: unsplash('1500648767791-00dcc994a43e', 500) + '&crop=faces' },
  { name: 'Ps. Nombre Apellido', role: 'Niños y adolescentes', cpsp: '00000', photo: unsplash('1508214751196-bcfd4ca60f91', 500) + '&crop=faces' },
  { name: 'Ps. Nombre Apellido', role: 'Psicología organizacional', cpsp: '00000', photo: unsplash('1507003211169-0a1dd7228f2d', 500) + '&crop=faces' },
];
export const teamIsPlaceholder = true;

export const faq = [
  { q: '¿Cuánto dura una sesión?', a: 'Por lo general, una sesión individual dura alrededor de 50 minutos. En terapia de pareja o con niños la duración puede variar; te lo confirmamos al agendar.' },
  { q: '¿Lo que hable en terapia es confidencial?', a: 'Sí. La confidencialidad es uno de nuestros valores y un deber ético de todo psicólogo colegiado. Lo que compartas en sesión se queda en sesión.' },
  { q: '¿Cómo sé qué tipo de terapia necesito?', a: 'No necesitas saberlo de antemano. Escríbenos contándonos brevemente tu situación y te orientamos hacia el profesional y la terapia más adecuados.' },
  { q: '¿Cómo preparo a mi hijo para su primera consulta?', a: 'Explícale con palabras sencillas que irá a conversar y jugar con alguien que ayuda a las personas a sentirse mejor. La primera parte de la consulta suele ser con los padres.' },
  { q: '¿Atienden de forma virtual?', a: 'Escríbenos por WhatsApp y te informamos sobre la disponibilidad de sesiones virtuales según el servicio que necesites.' },
  { q: '¿Dónde están ubicados?', a: 'Estamos en Jr. Bajada Balta 131, oficina 205, Miraflores, Lima. Una zona céntrica y de fácil acceso.' },
];

export const informaFilters = [
  { id: 'all', label: 'Todo' },
  { id: 'articulo', label: 'Artículos' },
  { id: 'campana', label: 'Campañas' },
  { id: 'taller', label: 'Talleres y eventos' },
];

export const typeLabel: Record<string, string> = {
  articulo: 'Artículo',
  campana: 'Campaña',
  taller: 'Taller',
  evento: 'Evento',
};
