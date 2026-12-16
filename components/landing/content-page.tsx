import Link from "next/link";
import { Content } from "v0-cms/react";
import type { cms } from "@/lib/cms";
import { SiteHeader } from "@/components/landing/site-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import Footer01 from "@/components/ui/footer-01";

type PageEntry = NonNullable<Awaited<ReturnType<typeof cms.getEntry<"pages">>>>;

export function ContentPage({ entry }: { entry: PageEntry }) {
  const section = entry.data.path.split("/").filter(Boolean).slice(0, -1).join(" / ");

  return (
    <div className="relative z-10 flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 bg-[#05070D]">
        <div className="mx-auto w-full max-w-[1660px] border-x border-white/10">
          <section className="grid min-h-[32rem] gap-10 border-b border-white/10 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-[minmax(0,1fr)_18rem] md:items-end md:px-10 md:py-28">
            <div className="max-w-4xl">
              <p className="font-mono text-xs tracking-[0.16em] text-white/45 uppercase">
                {section || "reru"} <span className="px-2 text-[#0052FF]">/</span> {entry.data.eyebrow}
              </p>
              <h1 className="mt-6 text-balance font-[family-name:var(--font-manrope)] text-5xl leading-[1.02] font-medium tracking-[-0.045em] text-white sm:text-6xl md:text-7xl">
                {entry.title}
              </h1>
              {entry.data.description ? (
                <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/55 sm:text-xl">
                  {entry.data.description}
                </p>
              ) : null}
            </div>
            <div className="flex min-h-44 flex-col justify-between bg-[#0052FF] p-5 text-white md:min-h-52">
              <span className="font-mono text-[11px] tracking-[0.14em] text-white/70 uppercase">
                reru / {entry.slug}
              </span>
              <div>
                <p className="max-w-52 text-lg leading-snug font-medium">Email operations, made clearer.</p>
                {entry.data.ctaLabel && entry.data.ctaHref ? (
                  <Link
                    href={entry.data.ctaHref}
                    className="mt-5 inline-flex min-h-10 items-center gap-3 bg-white px-4 text-sm font-medium text-black transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {entry.data.ctaLabel}<span aria-hidden="true">↗</span>
                  </Link>
                ) : null}
              </div>
            </div>
          </section>
          <div className="grid gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-16 md:px-10 md:py-20">
            <article className="cms-prose min-w-0">
              <Content markdown={entry.body} />
            </article>
            <aside className="self-start border-t border-white/15 pt-5 md:sticky md:top-20">
              <p className="font-mono text-[11px] tracking-[0.14em] text-white/40 uppercase">Explore reru</p>
              <nav aria-label="Explore reru" className="mt-4 flex flex-col">
                {[
                  ["Email validator", "/products/validator"],
                  ["Spam checker", "/products/checker"],
                  ["Domain warmup", "/products/warmup"],
                  ["Pricing", "/pricing"],
                ].map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="border-b border-white/10 py-3 text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#0052FF]"
                  >
                    {label}<span aria-hidden="true" className="float-right text-white/35">↗</span>
                  </Link>
                ))}
              </nav>
            </aside>
          </div>
        </div>
      </main>
      <div className="relative bg-[#05070D]">
        <div className="relative mx-auto w-full max-w-[1660px] border-x border-white/10">
          <Footer01 />
        </div>
      </div>
      <ScrollReveal />
    </div>
  );
}
