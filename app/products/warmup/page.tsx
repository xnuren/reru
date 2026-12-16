import type { Metadata } from "next";
import { getProductPageMetadata, ProductPage } from "@/components/landing/product-page";

export function generateMetadata(): Promise<Metadata> {
  return getProductPageMetadata("/products/warmup");
}

export default function WarmupPage() {
  return <ProductPage path="/products/warmup" />;
}
