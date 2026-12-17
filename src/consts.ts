// Textos y datos del sitio. Casi todo lo editable vive aquí.

export const SITE = {
  name: 'ResguardaIT',
  domain: 'resguardait.lat',
  url: 'https://resguardait.lat',
  title: 'Soporte TI, respaldos y ciberseguridad para PyMEs en León, Gto.',
  description:
    'Tu área de sistemas externa en León, Guanajuato: respaldos automáticos, soporte continuo, seguridad, sitio web y correo para tu empresa. Precio mensual fijo y sin plazos forzosos.',
  email: 'contacto@resguardait.lat',
  phone: '+524775780124',
  phoneLabel: '477 578 0124',
  lang: 'es-MX',
};

/** Enlace a WhatsApp con el mensaje ya escrito. */
export const whatsapp = (message: string) =>
  `https://wa.me/${SITE.phone.slice(1)}?text=${encodeURIComponent(message)}`;

export const NAV = [
  { label: 'Pólizas y precios', href: '/precios/' },
  { label: 'Servicios', href: '/servicios/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contacto', href: '/contacto/' },
];

/** Frases que el cliente reconoce y lo que hacemos con cada una. */
export const WORRIES = [
  {
    quote: 'Toda mi facturación está en una sola compu',
    answer:
      'Un disco dañado, un robo o un virus, y años de información desaparecen. Respaldamos cada equipo todos los días y comprobamos que la copia sirva.',
  },
  {
    quote: 'Le hablamos al sobrino que sabe de compus',
    answer:
      'Cuando algo truena, cada quien arregla como puede. Con nosotros tienes a quién llamar y una persona que ya conoce tus equipos.',
  },
  {
    quote: 'Las contraseñas las tenemos en un Excel',
    answer:
      'Quien sale de la empresa se lleva acceso al banco, al SAT y a los correos. Las pasamos a un gestor de contraseñas para tu equipo.',
  },
  {
    quote: '¿Y si nos hackean?',
    answer:
      'La mayoría no sabe qué tan expuesta está hasta que ya es tarde. Revisamos tu red, equipos y accesos, y te decimos qué atender primero.',
  },
];

// ---------------------------------------------------------------- pólizas

export type Plan = {
  name: string;
  price: string;
  audience: string;
  devices: string;
  summary: string;
};

export const PLANS: Plan[] = [
  {
    name: 'Esencial',
    price: '$1,500',
    devices: 'Hasta 5 equipos',
    audience: 'Para negocios chicos que quieren dejar de vivir con el riesgo de perderlo todo.',
    summary: 'Respaldos diarios, soporte remoto, antivirus y reporte mensual.',
  },
  {
    name: 'Crecimiento',
    price: '$2,800',
    devices: 'Hasta 10 equipos',
    audience: 'Para negocios que dependen de sus sistemas todos los días y no pueden detenerse.',
    summary: 'Todo lo de Esencial, más nube privada, gestor de contraseñas y una visita al mes.',
  },
  {
    name: 'Blindado',
    price: '$4,200',
    devices: 'Hasta 15 equipos',
    audience: 'Para quien maneja información delicada: despachos, consultorios, administración.',
    summary: 'Todo lo de Crecimiento, más revisiones de seguridad, alertas y atención prioritaria.',
  },
];

/** Filas de la comparativa, en el orden de PLANS. true = incluido, false = no incluido. */
export const COMPARISON: { label: string; values: (string | boolean)[] }[] = [
  { label: 'Equipos cubiertos', values: ['Hasta 5', 'Hasta 10', 'Hasta 15'] },
  { label: 'Respaldos automáticos diarios', values: [true, true, true] },
  { label: 'Soporte remoto ilimitado, en horario hábil', values: [true, true, true] },
  { label: 'Antivirus y actualizaciones al día', values: [true, true, true] },
  { label: 'Reporte mensual en español claro', values: [true, true, true] },
  { label: 'Visitas en sitio al mes', values: ['Por evento', '1 incluida', '2 incluidas'] },
  { label: 'Nube privada', values: [false, true, true] },
  { label: 'Gestor de contraseñas', values: [false, true, true] },
  { label: 'Mantenimiento preventivo mensual', values: [false, true, true] },
  { label: 'Revisión de seguridad cada 6 meses', values: [false, false, true] },
  { label: 'Atención prioritaria ante incidentes', values: [false, false, true] },
  { label: 'Monitoreo de accesos y alertas', values: [false, false, true] },
];

export const PLAN_NOTE =
  'Toda póliza requiere una instalación inicial, desde $3,900 según equipos y servicios, que se cotiza por escrito en el diagnóstico gratuito.';

export const PROJECTS = [
  {
    title: 'Revisión de seguridad',
    price: '$4,900',
    note: 'Pago único',
    text: 'Analizamos tu red, equipos y accesos. Recibes un reporte en español claro con un plan de acción ordenado por riesgo.',
  },
  {
    title: 'Instalación de respaldos',
    price: '$3,900',
    note: 'Más equipo, si se requiere',
    text: 'Configuramos el respaldo automático de todas tus computadoras y probamos que se pueda recuperar. Sin mensualidad, si así lo prefieres.',
  },
  {
    title: 'Nube privada',
    price: '$5,500',
    note: 'Más equipo, si se requiere',
    text: 'Tus archivos accesibles desde casa o el celular, cifrados y bajo tu control, sin rentas en dólares.',
  },
];

// -------------------------------------------------------------- servicios

export type Service = { slug: string; title: string; summary: string; features: string[] };
export type ServiceGroup = { id: string; title: string; text: string; services: Service[] };

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'oficina',
    title: 'En tu oficina',
    text: 'Tus computadoras, tus archivos y la gente que los usa. Se contrata como póliza mensual o como proyecto único.',
    services: [
      {
        slug: 'soporte',
        title: 'Soporte y mantenimiento',
        summary: 'Un solo contacto para todo lo técnico, con mantenimiento antes de que algo falle.',
        features: [
          'Soporte remoto y visitas en sitio',
          'Antivirus y actualizaciones al día',
          'Mantenimiento preventivo',
          'Reporte mensual de lo realizado',
        ],
      },
      {
        slug: 'respaldos',
        title: 'Respaldos automáticos',
        summary: 'Copias diarias de tus computadoras, vigiladas y con recuperación comprobada.',
        features: [
          'Respaldo diario sin que nadie tenga que acordarse',
          'Avisos si una copia falla',
          'Pruebas de recuperación',
        ],
      },
      {
        slug: 'nube-privada',
        title: 'Nube privada',
        summary: 'Los archivos de tu empresa desde donde estés, en un equipo que es tuyo.',
        features: [
          'Acceso desde casa y el celular',
          'Información cifrada y bajo tu control',
          'Sin rentas en dólares',
        ],
      },
      {
        slug: 'ciberseguridad',
        title: 'Ciberseguridad',
        summary: 'Encontramos por dónde podrían entrar y lo cerramos, empezando por lo más riesgoso.',
        features: [
          'Revisión de red, equipos y accesos',
          'Análisis de vulnerabilidades',
          'Configuración segura de servidores',
          'Gestor de contraseñas para tu equipo',
        ],
      },
    ],
  },
  {
    id: 'internet',
    title: 'En internet',
    text: 'Lo que tus clientes ven y usan para encontrarte. Se cotiza por proyecto, con precio cerrado por escrito.',
    services: [
      {
        slug: 'desarrollo-web',
        title: 'Páginas web',
        summary: 'Sitios rápidos, claros en el celular y preparados para aparecer en Google.',
        features: [
          'Sitios corporativos y páginas de campaña',
          'SEO técnico y buen rendimiento',
          'Blog y formularios de contacto',
        ],
      },
      {
        slug: 'dominios',
        title: 'Dominios',
        summary: 'Registro, renovación y transferencia, siempre a nombre de tu empresa.',
        features: [
          'Registro de dominios nuevos',
          'Transferencias planeadas para no cortar el servicio',
          'Control de vencimientos y renovaciones',
        ],
      },
      {
        slug: 'hosting-administrado',
        title: 'Hosting administrado',
        summary: 'Nos encargamos del servidor, las actualizaciones y los respaldos del sitio.',
        features: [
          'Certificado SSL y protección contra ataques',
          'Parches de seguridad y respaldos',
          'Monitoreo de disponibilidad',
        ],
      },
      {
        slug: 'correo-corporativo',
        title: 'Correo corporativo',
        summary: 'Correo con tu propio dominio, configurado para llegar a la bandeja y no al spam.',
        features: [
          'Cuentas @tuempresa.com',
          'Protección contra suplantación (SPF, DKIM y DMARC)',
          'Migración de tus correos actuales',
        ],
      },
    ],
  },
];

// ----------------------------------------------------------- cómo trabajamos

export const STEPS = [
  { title: 'Platicamos', text: 'Nos escribes y hacemos un diagnóstico gratis de tu situación, sin compromiso.' },
  { title: 'Te cotizamos claro', text: 'Precio fijo por escrito: qué incluye, qué no y cuánto cuesta, antes de decidir.' },
  { title: 'Instalamos y capacitamos', text: 'Dejamos todo funcionando y le enseñamos a tu equipo a usarlo.' },
  { title: 'Nos encargamos', text: 'Monitoreo continuo, soporte cuando lo necesites y un reporte mensual de lo realizado.' },
];

export const FAQS = [
  {
    q: '¿Qué es exactamente una póliza?',
    a: 'Es tu área de sistemas externa por una renta mensual fija. En lugar de pagarle a alguien cada vez que algo truena, la póliza cubre prevención, soporte y respaldo de forma continua.',
  },
  {
    q: '¿Por qué la instalación se cobra aparte?',
    a: 'Porque cada negocio arranca en condiciones distintas: no es lo mismo configurar 3 equipos sanos que rescatar 10 con años sin mantenimiento. Se cotiza una sola vez, por escrito, y la mensualidad queda fija de ahí en adelante.',
  },
  {
    q: '¿Tengo que comprar equipo?',
    a: 'Depende del servicio. Para respaldos y nube privada normalmente se instala un equipo pequeño en tu oficina. Se cotiza por separado, o puede usarse equipo que ya tengas.',
  },
  {
    q: '¿Hay plazo forzoso?',
    a: 'No. Las pólizas son mes a mes: si no ves el valor, cancelas.',
  },
  {
    q: '¿Atienden fuera de León?',
    a: 'En sitio atendemos León y alrededores: Silao, Guanajuato capital, San Francisco e Irapuato. Buena parte del soporte se hace de forma remota, así que la distancia rara vez es problema.',
  },
  {
    q: '¿El dominio de mi página queda a mi nombre?',
    a: 'Siempre. El dominio y las cuentas se registran a nombre de tu empresa; nosotros solo los administramos. Si algún día quieres irte, te entregamos los accesos completos.',
  },
];
