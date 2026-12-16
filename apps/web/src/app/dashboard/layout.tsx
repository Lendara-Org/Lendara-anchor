import { RootDocument, rootMetadata, rootViewport } from "@/components/brand/root-document";

// The dashboard is in English (AGENTS.md §7).
export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
