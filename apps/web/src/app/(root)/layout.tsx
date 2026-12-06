import { RootDocument, rootMetadata, rootViewport } from "@/components/brand/root-document";

// Root layout for / and /docs, which only redirect to a language.
export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
