export type LandingCopy = {
  meta: { title: string; description: string };
  nav: { docs: string; dashboard: string; demo: string };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    tertiary: string;
  };
  transfer: {
    label: string;
    states: { pending: string; processing: string; sending: string; completed: string; expired: string; error: string };
    paid: string;
    network: string;
    destination: string;
    hash: string;
    explorer: string;
    caption: string;
    locale: string;
  };
  verifiable: { title: string; items: { title: string; body: string }[]; statesTitle: string };
  integrate: {
    title: string;
    lead: string;
    apps: { title: string; body: string };
    wallets: { title: string; body: string };
  };
  how: { title: string; steps: { who: string; text: string }[] };
  cards: {
    title: string;
    lead: string;
    /** One per test card, in lib/card.ts TEST_CARDS order. */
    outcomes: { approved: string; kyc_rejected: string; payment_not_received: string; delayed: string };
    pills: { approved: string; kyc_rejected: string; payment_not_received: string; delayed: string };
    more: string;
  };
  status: { title: string; done: string[]; next: string[]; doneLabel: string; nextLabel: string; note: string };
  final: { eyebrow: string; title: string; body: string; primary: string; secondary: string };
};
