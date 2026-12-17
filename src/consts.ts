// Textos y datos del sitio. Casi todo lo editable vive aquí.

export const SITE = {
  name: 'ResguardaIT',
  domain: 'resguardait.lat',
  url: 'https://resguardait.lat',
  title: 'Sitios web para empresas en León y el Bajío',
  description:
    'Diseño, desarrollo y cuidado de sitios web para empresas de León y el Bajío. Precio cerrado por escrito y dominio a tu nombre. También respaldos y seguridad para tu oficina.',
  email: 'contacto@resguardait.lat',
  phone: '+524775780124',
  phoneLabel: '477 578 0124',
  lang: 'es-MX',
};

/** Enlace a WhatsApp con el mensaje ya escrito. */
export const whatsapp = (message: string) =>
  `https://wa.me/${SITE.phone.slice(1)}?text=${encodeURIComponent(message)}`;

export const NAV = [
  { label: 'Precios', href: '/precios/' },
  { label: 'Servicios', href: '/servicios/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contacto', href: '/contacto/' },
];

/**
 * Datos del responsable para el aviso de privacidad. Mientras falte alguno, el aviso solo
 * se ve en desarrollo (npm run dev) y no sale en el sitio publicado.
 */
export const LEGAL = {
  name: '', // nombre completo
  address: '', // domicilio: calle, número, colonia, código postal, ciudad
  updated: '17 de diciembre de 2026',
};
export const SHOW_PRIVACY = import.meta.env.DEV || Boolean(LEGAL.name && LEGAL.address);

/**
 * Caso FOBIXER. Cambiar a true cuando el cliente autorice por escrito mostrarlo;
 * mientras tanto solo se ve en desarrollo.
 */
const CASE_APPROVED = false;
export const SHOW_CASE = import.meta.env.DEV || CASE_APPROVED;

/** Frases que el cliente reconoce y lo que hacemos con cada una. */
export const WORRIES = [
  {
    quote: 'Nos piden la página y no tenemos qué mandar',
    answer:
      'Antes de pedirte una cotización, un comprador te busca en internet. Le damos un sitio que explica qué haces, para quién y cómo contactarte.',
  },
  {
    quote: 'La página es de hace años y nadie sabe cambiarla',
    answer:
      'La rehacemos ordenada y documentada, y te enseñamos a actualizar lo que cambia seguido. Lo demás lo movemos nosotros cuando lo pidas.',
  },
  {
    quote: 'El dominio lo tiene un proveedor que ya no contesta',
    answer:
      'Revisamos a nombre de quién está y te ayudamos a recuperarlo. Con nosotros, dominio y cuentas quedan siempre a nombre de tu empresa.',
  },
  {
    quote: 'El formulario ahí está, pero no llega nada',
    answer:
      'Configuramos el correo y los formularios para que los mensajes lleguen a tu bandeja, y lo probamos contigo antes de publicar.',
  },
];

// ---------------------------------------------------------------- paquetes web

export type Plan = {
  name: string;
  price: string;
  from?: boolean;
  scope: string;
  summary: string;
  audience: string;
};

export const PLANS: Plan[] = [
  {
    name: 'Esencial',
    price: '$9,000',
    scope: 'Una página con secciones',
    summary: 'Qué haces, para quién y cómo contactarte, en un sitio claro y rápido.',
    audience: 'Para empezar con presencia seria o promover un solo servicio.',
  },
  {
    name: 'Empresa',
    price: '$18,000',
    scope: 'Hasta 6 páginas',
    summary: 'Servicios, empresa, contacto y blog, con espacio para explicar lo que vendes.',
    audience: 'Para empresas que reciben solicitudes de cotización.',
  },
  {
    name: 'A la medida',
    price: '$32,000',
    from: true,
    scope: 'Hasta 10 páginas, en español e inglés',
    summary: 'Formularios con archivos, base de datos, descargas a Excel o lo que pida tu operación.',
    audience: 'Para empresas con clientes extranjeros o procesos propios.',
  },
];

/** Filas de la comparativa, en el orden de PLANS. true = incluido, false = no incluido. */
export const COMPARISON: { label: string; values: (string | boolean)[] }[] = [
  { label: 'Páginas', values: ['1', 'Hasta 6', 'Hasta 10'] },
  { label: 'Rondas de cambios', values: ['1', '2', '3'] },
  { label: 'Diseño para celular', values: [true, true, true] },
  { label: 'SEO técnico', values: [true, true, true] },
  { label: 'Certificado SSL y cabeceras de seguridad', values: [true, true, true] },
  { label: 'Conexión de tu dominio', values: [true, true, true] },
  { label: 'Formulario de contacto', values: [true, true, true] },
  { label: 'Blog', values: [false, true, true] },
  { label: 'Español e inglés', values: [false, false, true] },
  { label: 'Formularios con archivos o base de datos', values: [false, false, true] },
];

export const PLAN_NOTE =
  'El precio exacto va por escrito antes de empezar, con lo que incluye y lo que no. El dominio y los servicios de terceros se pagan aparte, a nombre de tu empresa.';

export const CARE = {
  price: '$1,200',
  text: 'Actualizaciones, respaldo, revisión de que el sitio y los formularios funcionen, y hasta 2 horas de cambios al mes. Es opcional y sin plazo forzoso.',
};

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
    text: 'Configuramos el respaldo automático de tus computadoras y probamos que la información se pueda recuperar.',
  },
  {
    title: 'Nube privada',
    price: '$5,500',
    note: 'Más equipo, si se requiere',
    text: 'Tus archivos accesibles desde casa o el celular, cifrados y bajo tu control, sin rentas en dólares.',
  },
  {
    title: 'Póliza de soporte',
    price: '$1,500',
    note: 'Al mes, hasta 5 equipos',
    text: 'Respaldos, actualizaciones y soporte remoto en horario hábil, con las horas incluidas definidas por escrito.',
  },
];

// -------------------------------------------------------------- servicios

export type Service = { slug: string; title: string; summary: string; features: string[] };
export type ServiceGroup = { id: string; title: string; text: string; services: Service[] };

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'internet',
    title: 'Tu sitio web',
    text: 'Lo que tus clientes ven antes de escribirte, con su dominio, hosting y correo. Precio cerrado por escrito.',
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
  {
    id: 'oficina',
    title: 'Tu oficina',
    text: 'También cuidamos tus computadoras y tus archivos, como proyecto único o con una póliza mensual.',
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
        summary: 'Copias automáticas de tus computadoras, con la recuperación comprobada.',
        features: [
          'Sin que nadie tenga que acordarse',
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
];

// ----------------------------------------------------------- cómo trabajamos

export const STEPS = [
  { title: 'Platicamos', text: 'Nos cuentas qué vendes, a quién y qué debe lograr el sitio. Sin costo.' },
  { title: 'Propuesta por escrito', text: 'Opciones con precio cerrado, fechas, qué incluye y qué no.' },
  { title: 'Diseño y construcción', text: 'Apruebas el diseño antes de que lo programemos y ves los avances en línea.' },
  { title: 'Publicación y entrega', text: 'Publicamos, le enseñamos a tu equipo a usarlo y entregamos los accesos.' },
];

export const FAQS = [
  {
    q: '¿El dominio y el sitio quedan a mi nombre?',
    a: 'Siempre. El dominio y las cuentas se registran a nombre de tu empresa; nosotros solo los administramos. Si algún día quieres irte, te entregamos los accesos completos.',
  },
  {
    q: '¿Cuánto tarda?',
    a: 'Depende del alcance y de qué tan pronto tengamos textos y fotos. La propuesta incluye una fecha de entrega para cada opción.',
  },
  {
    q: '¿Qué necesitan de mí?',
    a: 'Una persona que apruebe los avances, los textos y fotos de tu empresa, tu logotipo y el acceso al dominio, si ya tienes uno.',
  },
  {
    q: '¿Qué pasa si quiero agregar algo a medio proyecto?',
    a: 'Se puede. Te decimos por escrito cuánto cuesta y cuántos días suma, y lo hacemos solo si lo autorizas.',
  },
  {
    q: '¿Tengo que pagar cada mes?',
    a: 'No. El cuidado mensual es opcional y lo cancelas cuando quieras. Si no lo contratas, los cambios se cotizan cuando los necesites.',
  },
  {
    q: '¿Pueden mover mi página sin que se caiga el correo?',
    a: 'Es lo primero que cuidamos. Copiamos la configuración de tu dominio antes de cambiar nada y verificamos página y correo al terminar.',
  },
  {
    q: '¿Atienden fuera de León?',
    a: 'Sí. Los sitios web se trabajan a distancia. En sitio atendemos León, Silao, Guanajuato capital, San Francisco e Irapuato.',
  },
];
