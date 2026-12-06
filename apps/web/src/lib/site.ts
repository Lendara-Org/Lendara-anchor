// Public URLs of the sandbox, shown in the docs.
export const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";
// The issuer's home_domain: this web app serves the API's stellar.toml.
export const HOME_DOMAIN = "lendara-monorepo-fixh.vercel.app";
export const DEMO_URL = "https://lendara-monorepo.vercel.app";
export const REPO_URL = "https://github.com/Lendara-Org/Lendara-monorepo";
// Other Lendara products, for the "All products" menu.
export const SHIELD_URL = "https://lendara-shield.duckdns.org";
// TODO: the Lendara home has no public URL yet; the menu hides its link while this is null.
export const LENDARA_HOME_URL: string | null = null;
export const USDC_ISSUER = "GBVIQ7QVTTJ4NLFTYYFPEKWYJWAMKDAOFYSR52ZGWJFSGTSVOO5H47B5";
