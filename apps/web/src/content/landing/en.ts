import type { LandingCopy } from "./types";

export const en: LandingCopy = {
  meta: {
    title: "Lendara Ramp · Local currency to USDC on-ramp on Stellar",
    description:
      "The Costa Rican colón, Argentine peso and Chilean peso to USDC rail your app doesn't have to build from scratch. Sandbox on Stellar testnet.",
  },
  nav: { docs: "Docs", dashboard: "Dashboard", demo: "Demo" },
  hero: {
    eyebrow: "Lendara Ramp · Stellar testnet",
    title: "The local currency to USDC rail your app doesn't have to build from scratch",
    lead: "Your users pay in Costa Rican colones, Argentine pesos or Chilean pesos and receive USDC in their Stellar wallet.",
    primary: "Create a test project",
    secondary: "Read the docs",
    tertiary: "See the demo",
  },
  transfer: {
    label: "Transfer",
    states: {
      pending: "Pending",
      processing: "Processing",
      sending: "Sending on Stellar",
      completed: "Completed",
      expired: "Expired",
      error: "Error",
    },
    paid: "You paid",
    network: "Network",
    destination: "Destination",
    hash: "Hash",
    explorer: "View on explorer",
    caption: "A deposit made from the demo on Stellar testnet. You can check the hash.",
    locale: "en-US",
  },
  verifiable: {
    title: "What your app receives",
    items: [
      { title: "Frozen quote", body: "The rate your user sees is the rate applied on confirmation, not a promise that changes." },
      { title: "Every status change, in your app", body: "In the browser through the widget callbacks. On your server through GET /v1/transactions/{id}." },
      { title: "Verifiable confirmation", body: "At the end you get the Stellar transaction hash: anyone can check it on the explorer." },
    ],
    statesTitle: "The statuses your app sees",
  },
  integrate: {
    title: "What you integrate",
    lead: "You bring the wallet or the app; Ramp brings the rail.",
    apps: {
      title: "If you have an app or dApp",
      body: "An SDK for your server and a widget for the browser. Create a session, open the widget and get the result.",
    },
    wallets: {
      title: "If you have a Stellar wallet",
      body: "Standard anchor endpoints: SEP-1, SEP-10 and SEP-24 deposits. Any compatible wallet works with no extra code.",
    },
  },
  how: {
    title: "How it works",
    steps: [
      { who: "Your server", text: "Creates a session for the user's Stellar account." },
      { who: "The Ramp widget", text: "Opens in your app. The user picks currency and amount and sees the quote." },
      { who: "Your user", text: "Pays with their local method. In the sandbox, with a test card." },
      { who: "Ramp", text: "Sends USDC to their wallet. Your app gets the final status with the hash." },
    ],
  },
  cards: {
    title: "Try every outcome before you integrate",
    lead: "Each test card forces a different ending, so you see how your app reacts when something goes wrong.",
    outcomes: {
      approved: "The payment is approved and the USDC reaches the wallet.",
      kyc_rejected: "Identity verification fails. Nothing is charged.",
      payment_not_received: "The payment never arrives and the deposit expires.",
      delayed: "It stays processing for 30 seconds, then completes.",
    },
    pills: { approved: "Completed", kyc_rejected: "Error", payment_not_received: "Expired", delayed: "Processing" },
    more: "See the test cards in the docs",
  },
  status: {
    title: "Current status",
    doneLabel: "Working today on testnet",
    done: [
      "SEP-24 deposits from CRC, ARS and CLP to USDC.",
      "Integrator API, SDK and widget published on npm.",
      "Test scenarios: approved, KYC rejected, payment not received and delayed.",
      "Dashboard to create projects and see transactions.",
    ],
    nextLabel: "In development",
    next: ["USDC withdrawals to local currency.", "SEP-31 for anchor-to-anchor payments.", "Webhooks for integrators."],
    note: "In the sandbox, fiat payments are simulated and the USDC is a test asset with no value. Operating with real money requires licenses and banking rails that are not connected yet.",
  },
  waitlist: {
    meta: {
      title: "Waitlist · Lendara",
      description: "Leave your details and we will write to you when there is news about Lendara's products.",
    },
    eyebrow: "Waitlist",
    title: "Be the first to know what is next",
    lead: "Leave your details and we will write to you when there is news about Lendara's products.",
    fields: { name: "Name", email: "Email", company: "Company or project (optional)", interest: "What are you interested in?" },
    interests: {
      anchor: "Lendara Ramp: from local currency to USDC",
      shield: "Lendara Shield: private payments",
      tokenization: "Lendara Tokenization: open your business to investors",
      all: "All products",
    },
    submit: "Join the waitlist",
    privacy: "We only use your details to write to you about Lendara.",
    done: {
      title: "Done, you are on the list!",
      body: "We will write to you when there is news.",
      redirecting: "Taking you to the home page…",
    },
    errors: {
      name: "Enter your name.",
      email: "Enter a valid email.",
      failed: "We could not save your details. Try again in a few seconds.",
      limited: "We got many sign-ups from your network. Try again in a while.",
    },
  },
  final: {
    eyebrow: "For developers",
    title: "Try it in five minutes",
    body: "Create a project, copy your API key and make your first testnet deposit with a test card.",
    primary: "Create a test project",
    secondary: "Read the quickstart",
  },
};
