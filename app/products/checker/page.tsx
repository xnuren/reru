import type { Metadata } from "next";
import { getProductPageMetadata, ProductPage } from "@/components/landing/product-page";

export function generateMetadata(): Promise<Metadata> {
  return getProductPageMetadata("/products/checker");
}

export default function CheckerPage() {
  return <ProductPage path="/products/checker" />;
}
