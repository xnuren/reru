import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/landing/content-page";
import { getPageByPath, getPublishedPages } from "@/lib/cms";

export const dynamicParams = false;

export async function generateStaticParams() {
  const pages = await getPublishedPages();
  return pages
    .filter((page) => page.data.path !== "/products/validator" && page.data.path !== "/products/warmup" && page.data.path !== "/products/checker")
    .map((page) => ({ slug: page.data.path.split("/").filter(Boolean) }));
}

type RouteProps = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getPageByPath(`/${slug.join("/")}`);
  if (!entry) return {};
  return {
    title: `${entry.title} — reru.io`,
    description: entry.data.description,
  };
}

export default async function CmsPage({ params }: RouteProps) {
  const { slug } = await params;
  const entry = await getPageByPath(`/${slug.join("/")}`);
  if (!entry) notFound();
  return <ContentPage entry={entry} />;
}
