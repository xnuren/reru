import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/landing/content-page";
import { getPageByPath } from "@/lib/cms";

export async function getProductPageMetadata(path: string): Promise<Metadata> {
  const entry = await getPageByPath(path);
  if (!entry) return {};
  return {
    title: `${entry.title} — reru.io`,
    description: entry.data.description,
  };
}

export async function ProductPage({ path }: { path: string }) {
  const entry = await getPageByPath(path);
  if (!entry) notFound();
  return <ContentPage entry={entry} />;
}
