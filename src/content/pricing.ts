// ÚNICA fuente del precio y sus condiciones. No duplicar cifras en las páginas.
export const pricing = {
  amount: '29,90',
  amountNumber: 29.9,
  currency: '€',
  currencyCode: 'EUR',
  tax: '+ IVA',
  taxRate: 0.21, // IVA general en España
  get taxLabel() {
    return `IVA (${Math.round(this.taxRate * 100)} %)`;
  },
  period: 'al mes',
  get full() {
    return `${this.amount} ${this.currency} ${this.tax} ${this.period}`;
  },
  included: [
    'Todas las funcionalidades',
    'Profesionales ilimitados',
    'Sin comisiones de Omyra por reserva',
    'Sin comisiones de Omyra por pagos',
    'Sin coste de implementación',
    'Sin permanencia',
    'Sin paquetes ni sobrecostes de mensajes',
  ],
  // Plan anual. Todavía no existe el cobro anual en Stripe: se pide en la demo (sin botón de pago).
  annual: {
    amount: '299',
    amountNumber: 299,
    period: 'al año',
    monthly: '24,92', // 299 / 12
    saving: '2 meses gratis frente al mensual', // 29,90 × 10 = 299
    badge: '2 meses gratis',
    checkout: null as string | null, // enlace de pago anual cuando exista
  },
  thirdParty:
    'Stripe, Meta (WhatsApp) o tu banco pueden aplicar sus propias condiciones y tarifas, independientes de Omyra.',
};
