import { RootDocument, rootMetadata, rootViewport } from "@/components/brand/root-document";

// The widget's language comes from ?lang=, which a layout can't read: <html lang>
// starts in English (SEP-24's default) and DepositWidget sets the real one.
export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function WidgetLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
