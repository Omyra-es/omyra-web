// Datos globales. Cambiar aquí se refleja en toda la web.
export const site = {
  name: 'Omyra',
  url: 'https://omyra.es',
  description:
    'Software de reservas online y gestión de citas para negocios que trabajan con cita previa: agenda, equipo, clientes, pagos, bonos, promociones y facturación.',
  locale: 'es_ES',
  contact: {
    email: 'hola@omyra.es',
    supportEmail: 'servicioclientes@omyra.es', // solo para clientes ya dados de alta
    phone: '+34 624 27 04 77',
    phoneHref: 'tel:+34624270477',
    whatsappHref: 'https://wa.me/34624270477',
    location: 'Madrid, España',
  },
};

export const nav = [
  { label: 'Funcionalidades', href: '/funcionalidades' },
  { label: 'Reservas online', href: '/reservas-online' },
  { label: 'Gestión del negocio', href: '/gestion-del-negocio' },
  { label: 'Precios', href: '/precios' },
  { label: 'Contacto', href: '/contacto' },
];

// Botones de toda la web. Cambiar aquí el texto o la dirección se refleja en todas las páginas.
export const cta = {
  start: { label: 'Empieza ahora', short: 'Empieza', href: '/empieza' },
  buy: { label: 'Contratar Omyra', href: '/empieza' },
  // Botón principal de toda la web: lleva al calendario de Calendly de /contacto (demo de 30 minutos).
  demo: { label: 'Reserva tu demo', short: 'Reserva demo', href: '/contacto#reserva' },
  discover: { label: 'Descubrir Omyra', href: '/funcionalidades' },
};

// Frases que acompañan a los botones. Nunca poner qué oferta es, importes, meses ni descuentos, ni hablar de prueba gratis.
export const offer = {
  welcome: 'Si contratas después de la demo, tienes una oferta de bienvenida.',
  migration: 'Te acompañamos en el alta para que tengas tu enlace de reservas listo y empieces a recibir citas cuanto antes.',
};

export const legal = [
  { label: 'Aviso legal', href: '/aviso-legal' },
  { label: 'Privacidad', href: '/privacidad' },
  { label: 'Cookies', href: '/cookies' },
  { label: 'Condiciones de contratación', href: '/condiciones-de-contratacion' },
  { label: 'Encargo del tratamiento', href: '/encargo-del-tratamiento' },
];

// Formulario de demo. Conexión con HubSpot pendiente de revisar el portal.
// ID del portal y del formulario: datos públicos, no secretos. Envío directo, sin script de seguimiento.
export const hubspot = {
  portalId: '149137748' as string | null, // portal HubSpot de Omyra (centro de datos UE)
  formId: 'a18c31d2-a5aa-46a0-a8ea-9c0f17253cc3' as string | null, // «Solicitud de demo · Web»
  endpoint: 'https://api-eu1.hsforms.com/submissions/v3/integration/submit',
};

// Calendly (plan gratuito): enlace público del evento de demo, por ejemplo 'https://calendly.com/omyra/demo'.
// Mientras sea null, la página de contacto muestra solo el formulario.
export const calendly = {
  url: 'https://calendly.com/reuniones-omyra/30min' as string | null,
};

// Alta online (/empieza). Contrato con la app de Omyra: docs/alta-autonoma/ALTA-ONLINE.md.
// Alta autónoma en producción: la app crea su propia sesión de Checkout y, al pagar, crea el negocio y envía el acceso.
// En el pago, Stripe ofrece pasar al plan anual (upsell del precio mensual). Publicar solo cuando PROD tenga el alta
// activada (SIGNUP_ENABLED=true, precio, tax rate y webhook): si no, el formulario mostrará el aviso de fallo.
export const signup = {
  endpoint: 'https://clientes.omyra.es/api/public/signups' as string | null,
  termsVersion: '2026-12', // 2026-12: plan anual (apartados 6 a 9)
  plan: 'omyra-mensual',
  loginUrl: 'https://clientes.omyra.es' as string | null, // entrada a la app, para «ya existe una cuenta»
  // Solo se usa si endpoint es null. Un Payment Link NO crea la cuenta al pagar (ver ALTA-ONLINE.md), así que queda
  // vacío: los enlaces de pago de Stripe (prueba test_cNi4grgJvgNu6II8Tb2wU00, real aFafZ93WJ54M2ssb1j2wU02) están
  // desactivados y no deben volver a usarse para el alta.
  paymentLink: null as string | null,
  // Después de pagar, Stripe vuelve a omyra.es/gracias?session_id={CHECKOUT_SESSION_ID} y desde ahí se lleva al
  // cliente a su cuenta. Poner aquí la página de bienvenida de la app (p. ej. 'https://app.omyra.es/bienvenida').
  // Obligatorio antes de publicar: sin esta dirección la página de gracias no puede llevar a la cuenta.
  appWelcomeUrl: 'https://clientes.omyra.es' as string | null,
};

// Altas internas (pruebas y demos del equipo): un correo de estos dominios hace el alta en Omyra DEMO, con un pago
// de prueba de Stripe (nunca real), y no se registra en HubSpot. El resto de correos sigue el camino de `signup`.
// DEMO solo admite estos dominios y no puede arrancar con Stripe en modo real. Alias reutilizable: uat@omyra.es.
export const internalSignup = {
  domains: ['omyra.es', 'omyra.pe'],
  endpoint: 'https://demo.omyra.es/api/public/signups' as string | null,
  loginUrl: 'https://demo.omyra.es',
};

// Altas a medias: formulario de HubSpot «Alta iniciada · Web» (campos: email, firstname, lastname,
// phone, company, paso_del_alta y origen_del_alta). Mientras sea null, no se envía.
export const hubspotSignup = {
  formId: '11190f17-b3bb-4dd9-b24f-fee44d58cd8b' as string | null,
};
