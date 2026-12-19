import { SiteHeader } from "@/components/landing/site-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import Footer01 from "@/components/ui/footer-01";

/** Empty product page shell: navbar + footer only, content cleared. */
export function ProductPage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1" />
      <div className="relative bg-white dark:bg-[#05070D]">
        <div className="relative mx-auto w-full max-w-[1660px] border-x border-black/10 dark:border-white/10">
          <Footer01 />
        </div>
      </div>
      <ScrollReveal />
    </div>
  );
}
