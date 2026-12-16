import type { LandingCopy } from "./types";

export const es: LandingCopy = {
  meta: {
    title: "Lendara Ramp · Rampa de moneda local a USDC sobre Stellar",
    description:
      "El riel de colones, pesos argentinos y pesos chilenos a USDC que tu app no tiene que construir desde cero. Sandbox en Stellar testnet.",
  },
  nav: { docs: "Docs", dashboard: "Dashboard", demo: "Demo" },
  hero: {
    eyebrow: "Lendara Ramp · Testnet de Stellar",
    title: "El riel de moneda local a USDC que tu app no tiene que construir desde cero",
    lead: "Tus usuarios pagan en colones, pesos argentinos o pesos chilenos y reciben USDC en su wallet de Stellar.",
    primary: "Crear un proyecto de prueba",
    secondary: "Leer los docs",
    tertiary: "Ver la demo",
  },
  transfer: {
    label: "Transferencia",
    states: {
      pending: "Pendiente",
      processing: "Procesando",
      sending: "Enviando en Stellar",
      completed: "Completada",
      expired: "Vencida",
      error: "Error",
    },
    paid: "Pagaste",
    network: "Red",
    destination: "Destino",
    hash: "Hash",
    explorer: "Ver en el explorador",
    caption: "Depósito hecho desde la demo en Stellar testnet. Puedes comprobar el hash.",
    locale: "es-AR", // NUMBER_LOCALE.es in lib/format.ts: "25.000,50"
  },
  verifiable: {
    title: "Lo que recibe tu app",
    items: [
      { title: "Cotización congelada", body: "La tasa que ve tu usuario es la que se aplica al confirmar, no una promesa que cambia." },
      { title: "Cada cambio de estado, en tu app", body: "En el navegador, con los callbacks del widget. En tu servidor, con GET /v1/transactions/{id}." },
      { title: "Confirmación verificable", body: "Al terminar recibes el hash de la transacción en Stellar: cualquiera puede comprobarla en el explorador." },
    ],
    statesTitle: "Los estados que ve tu app",
  },
  integrate: {
    title: "Qué vas a integrar",
    lead: "Tú pones la wallet o la app; Ramp pone el riel.",
    apps: {
      title: "Si tienes una app o dApp",
      body: "Un SDK para tu servidor y un widget para el navegador. Creas una sesión, abres el widget y recibes el resultado.",
    },
    wallets: {
      title: "Si tienes una wallet de Stellar",
      body: "Endpoints estándar de anchor: SEP-1, SEP-10 y depósitos SEP-24. Cualquier wallet compatible funciona sin código extra.",
    },
  },
  how: {
    title: "Cómo funciona",
    steps: [
      { who: "Tu servidor", text: "Crea una sesión para la cuenta de Stellar del usuario." },
      { who: "El widget de Ramp", text: "Se abre en tu app. El usuario elige moneda y monto y ve la cotización." },
      { who: "Tu usuario", text: "Paga con su medio local. En el sandbox, con una tarjeta de prueba." },
      { who: "Ramp", text: "Envía USDC a su wallet. Tu app recibe el estado final con el hash." },
    ],
  },
  cards: {
    title: "Prueba cada resultado antes de integrar",
    lead: "Cada tarjeta de prueba fuerza un final distinto. Así ves cómo responde tu app cuando algo sale mal.",
    outcomes: {
      approved: "El pago se aprueba y los USDC llegan a la wallet.",
      kyc_rejected: "La verificación de identidad falla. No se cobra nada.",
      payment_not_received: "El pago nunca llega y el depósito vence.",
      delayed: "Queda 30 segundos procesando y después se completa.",
    },
    pills: { approved: "Completada", kyc_rejected: "Error", payment_not_received: "Vencida", delayed: "Procesando" },
    more: "Ver las tarjetas de prueba en los docs",
  },
  status: {
    title: "Estado actual",
    doneLabel: "Funciona hoy en testnet",
    done: [
      "Depósitos SEP-24 de CRC, ARS y CLP a USDC.",
      "API para integradores, SDK y widget publicados en npm.",
      "Escenarios de prueba: aprobado, KYC rechazado, pago no recibido y demorado.",
      "Dashboard para crear proyectos y ver transacciones.",
    ],
    nextLabel: "En desarrollo",
    next: ["Retiros de USDC a moneda local.", "SEP-31 para pagos entre anchors.", "Webhooks para integradores."],
    note: "En el sandbox los pagos fiat están simulados y el USDC es un activo de prueba sin valor. Operar con dinero real requiere licencias y rieles bancarios que todavía no están conectados.",
  },
  waitlist: {
    meta: {
      title: "Waitlist · Lendara",
      description: "Déjanos tus datos y te escribimos cuando haya novedades de los productos de Lendara.",
    },
    eyebrow: "Waitlist",
    title: "Entérate primero de lo que viene",
    lead: "Déjanos tus datos y te escribimos cuando haya novedades de los productos de Lendara.",
    fields: { name: "Nombre", email: "Email", company: "Empresa o proyecto (opcional)", interest: "¿Qué te interesa?" },
    interests: {
      anchor: "Lendara Ramp: de moneda local a USDC",
      shield: "Lendara Shield: pagos privados",
      tokenization: "Lendara Tokenization: abre tu negocio a inversores",
      all: "Todos los productos",
    },
    submit: "Unirme a la waitlist",
    privacy: "Solo usamos tus datos para escribirte sobre Lendara.",
    done: {
      title: "¡Listo, ya estás en la lista!",
      body: "Te escribiremos cuando haya novedades.",
      redirecting: "Te llevamos a la página principal…",
    },
    errors: {
      name: "Escribe tu nombre.",
      email: "Escribe un email válido.",
      failed: "No pudimos guardar tus datos. Inténtalo de nuevo en unos segundos.",
      limited: "Recibimos muchos registros desde tu red. Inténtalo de nuevo en un rato.",
    },
  },
  final: {
    eyebrow: "Para developers",
    title: "Pruébalo en cinco minutos",
    body: "Crea un proyecto, copia tu API key y haz tu primer depósito en testnet con una tarjeta de prueba.",
    primary: "Crear un proyecto de prueba",
    secondary: "Leer el inicio rápido",
  },
};
