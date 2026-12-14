import { GrainPanel } from "@/components/landing/grain-panel";
import { Separator } from "@/components/ui/separator";

const reviews = [
  {
    quote:
      "We cut bounces under 1.2% and stopped guessing about spam folder placement. The inbox test matches what our deliverability consultant sees.",
    name: "Lena Voss",
    role: "Head of Lifecycle, Northline",
  },
  {
    quote:
      "Warmup schedules are boring by design—that is the point. Our fresh subdomain reached steady volume without a single provider block.",
    name: "Marcus Iqbal",
    role: "Founder, Parcelstack",
  },
  {
    quote:
      "Preview runs caught Outlook desktop quirks our ESP preview missed. The API drops cleanly into our existing send pipeline.",
    name: "Priya Nandakumar",
    role: "Engineering, Coledger",
  },
] as const;

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 border-t border-white/10 bg-[#05070D] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-10">
        <div className="mb-10">
          <p className="font-[family-name:var(--font-overused-grotesk)] text-xs font-medium tracking-[0.22em] text-[#0052ff] uppercase">
            Customers
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-white sm:text-4xl">
            Teams that stopped guessing.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/60">
            Teams sending transactional and marketing mail at modest volume.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {reviews.map((review, index) => (
            <GrainPanel key={review.name} className="flex h-full flex-col p-5">
              <p className="text-sm leading-relaxed text-foreground/90">
                &ldquo;{review.quote}&rdquo;
              </p>
              <Separator className="my-4 bg-border" />
              <p className="text-sm font-medium">{review.name}</p>
              <p className="text-xs text-muted-foreground">{review.role}</p>
              {index === 1 ? (
                <p className="mt-3 font-[family-name:var(--font-overused-grotesk)] text-[10px] font-medium tracking-[0.18em] text-[#0052ff] uppercase">
                  Verified sender
                </p>
              ) : null}
            </GrainPanel>
          ))}
        </div>
      </div>
    </section>
  );
}