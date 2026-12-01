// Calendario de Calendly incrustado (/contacto y /demo).
// - Ajusta la altura del calendario a su contenido para que no quede cortado.
// - Cuando la persona completa la reserva, Calendly avisa a la página y se envía «Lead» a Meta y TikTok
//   (respetando el consentimiento de cookies). Una sola vez por reserva.
import { track, utm, once } from './track';

const fromCalendly = (o: string) => /^https:\/\/([a-z0-9-]+\.)*calendly\.com$/.test(o);

window.addEventListener('message', (e) => {
  if (!fromCalendly(e.origin) || typeof e.data?.event !== 'string') return;
  if (e.data.event === 'calendly.page_height') {
    const h = parseInt(e.data.payload?.height, 10);
    document.querySelectorAll<HTMLIFrameElement>('.calbox iframe').forEach((f) => { if (h > 300) f.style.height = `${h + 10}px`; });
  } else if (e.data.event === 'calendly.event_scheduled') {
    // Identificador de la reserva (sin datos personales): última parte de la dirección del invitado en Calendly.
    const uri = String(e.data.payload?.invitee?.uri || e.data.payload?.event?.uri || '');
    const id = uri.split('/').filter(Boolean).pop() || `${Date.now()}`;
    if (!once(`cal-${id}`, true)) return;
    track('LeadCalendly', { content_name: 'demo', page: location.pathname, ...utm() }, `demo-${id}`);
  }
});
