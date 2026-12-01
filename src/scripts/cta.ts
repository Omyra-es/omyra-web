// Mide qué camino elige cada visita: «Reserva tu demo» (data-cta="demo") o «Empieza ahora» (data-cta="start").
// Como el clic cambia de página, el evento se guarda y se envía al cargar la página siguiente (así no se pierde).
// Eventos propios en Meta y TikTok: ClicReservaDemo y ClicEmpiezaAhora, con `cta_pos` = dónde estaba el botón.
import { track, utm } from './track';

const KEY = 'omyra-cta';
const NAMES: Record<string, string> = { demo: 'ClicReservaDemo', start: 'ClicEmpiezaAhora' };
type Click = { n: string; pos: string; from: string };

const send = (c: Click) => track(c.n, { cta_pos: c.pos, page: c.from, ...utm() });

try {
  const saved = sessionStorage.getItem(KEY);
  if (saved) { sessionStorage.removeItem(KEY); send(JSON.parse(saved)); }
} catch { /* sin almacenamiento */ }

document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-cta]');
  if (!a) return;
  const n = NAMES[a.dataset.cta || ''];
  if (!n) return;
  const c: Click = { n, pos: a.dataset.ctaPos || 'otro', from: location.pathname };
  const samePage = new URL(a.href, location.href).pathname === location.pathname;
  try {
    if (samePage) send(c); else sessionStorage.setItem(KEY, JSON.stringify(c));
  } catch { send(c); }
});
