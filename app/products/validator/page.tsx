import type { Metadata } from "next";
import { getProductPageMetadata, ProductPage } from "@/components/landing/product-page";

export function generateMetadata(): Promise<Metadata> {
  return getProductPageMetadata("/products/validator");
}

export default function ValidatorPage() {
  return <ProductPage path="/products/validator" />;
}
