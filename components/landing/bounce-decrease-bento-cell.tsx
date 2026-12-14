import { BounceDecreaseChart } from "@/components/landing/bounce-decrease-chart";

const HEADLINE = "Bounce rate fell by 96.3%";

export function BounceDecreaseBentoCell({ className = "" }: { className?: string }) {
  return (
    <article
      className={`bounce-bento-cell relative flex min-h-0 flex-col border-b border-white/10 bg-black px-4 pt-5 pb-0 sm:px-5 sm:pt-6 md:h-full md:pt-7 ${className}`}
    >
      <div className="relative z-[1] w-full min-w-0">
        <p className="bounce-bento-headline automate-warmup-title holo-product-gradient-text max-w-full text-left font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight sm:text-4xl sm:leading-[1.08]">
          <span className="holo-product-gradient-text-fill">{HEADLINE}</span>
          <span className="holo-product-gradient-text-grain" aria-hidden>
            {HEADLINE}
          </span>
        </p>
      </div>
      <div className="relative z-[1] mt-auto flex flex-1 items-end justify-center overflow-visible px-1 pb-0">
        <BounceDecreaseChart />
      </div>
    </article>
  );
}