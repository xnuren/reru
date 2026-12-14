import { WarmupVolumeScrollChart } from "@/components/landing/warmup-volume-scroll-chart";

const TITLE = "Automate Warmups";
const DESCRIPTION =
  "Ramp from 0 to 45k sends over five weeks—engaged inboxes, steady reputation, no manual babysitting.";

export function AutomateWarmupBentoCell({ className = "" }: { className?: string }) {
  return (
    <article
      className={`automate-warmup-bento relative flex min-h-[24rem] min-w-0 flex-col bg-black p-0 sm:min-h-[26rem] md:h-full md:min-h-[28rem] ${className}`}
    >
      <div className="holo-product-grain-cell flex min-h-0 min-w-0 flex-1 flex-col p-0">
        <div className="min-w-0 px-4 pt-5 sm:px-5 sm:pt-6 md:px-5 md:pt-7">
          <p className="automate-warmup-title holo-product-gradient-text max-w-full text-left font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight sm:text-4xl sm:leading-[1.08]">
            <span className="holo-product-gradient-text-fill">{TITLE}</span>
            <span className="holo-product-gradient-text-grain" aria-hidden>
              {TITLE}
            </span>
          </p>
          <p className="bento-warmup-description mt-3 max-w-3xl text-left text-pretty">
            {DESCRIPTION}
          </p>
        </div>
        <div className="mt-auto w-full min-w-0 flex-1 px-0 pt-3 pb-0">
          <WarmupVolumeScrollChart className="h-[min(260px,32vh)] min-h-[200px] w-full sm:min-h-[220px] md:min-h-[240px]" />
        </div>
      </div>
    </article>
  );
}