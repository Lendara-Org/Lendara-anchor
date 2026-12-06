import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RootDocument, rootMetadata, rootViewport } from "@/components/brand/root-document";
import { isDocLang } from "@/lib/docs";

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const viewport = rootViewport;

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  return isDocLang(lang) ? rootMetadata(lang) : {};
}

// The docs' root layout: <html lang> follows /docs/es or /docs/en.
export default async function DocsRootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isDocLang(lang)) notFound();
  return <RootDocument lang={lang}>{children}</RootDocument>;
}
