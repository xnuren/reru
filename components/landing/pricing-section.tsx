"use client";

import { useRef, useState } from "react";
import { Inter } from "next/font/google";
import { ArrowUpRight } from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/** $1 per credit, no fixed plan. Credits never expire. */
const CREDIT_PRICE = 1;
/** Email validation: 1 credit per 1,000 emails. */
const EMAILS_PER_CREDIT = 1000;

function plural(count: number, singular: string, pluralForm: string) {
  return count === 1 ? singular : pluralForm;
}

function formatCount(count: number) {
  return count.toLocaleString("en-US");
}

type CreditSliderProps = {
  label: string;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
};

/** Segmented tick-bar slider: filled ticks in brand blue, triangle handle at
 *  the selected position. Drag, click, or use arrow keys. */
function CreditSlider({ label, valueLabel, min, max, step, value, onChange }: CreditSliderProps) {
  const dragging = useRef(false);
  const fraction = (value - min) / (max - min);

  const snap = (raw: number) =>
    Math.min(max, Math.max(min, Math.round((raw - min) / step) * step + min));

  const setFromClientX = (clientX: number, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    onChange(snap(min + ratio * (max - min)));
  };

  return (
    <div>
      <div className="flex items-baseline gap-3">
        <span className="text-[15px] text-black/60 dark:text-white/60">{label}</span>
        <span className={`${inter.className} text-[15px] font-medium tracking-tight text-black dark:text-white`}>
          {valueLabel}
        </span>
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={valueLabel}
        aria-orientation="horizontal"
        className="relative mt-2 h-[30px] touch-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0052FF]"
        onPointerDown={(event) => {
          dragging.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          setFromClientX(event.clientX, event.currentTarget);
        }}
        onPointerMove={(event) => {
          if (dragging.current) setFromClientX(event.clientX, event.currentTarget);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
        onKeyDown={(event) => {
          const page = step * 10;
          if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            event.preventDefault();
            onChange(snap(value + step));
          } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            event.preventDefault();
            onChange(snap(value - step));
          } else if (event.key === "PageUp") {
            event.preventDefault();
            onChange(snap(value + page));
          } else if (event.key === "PageDown") {
            event.preventDefault();
            onChange(snap(value - page));
          } else if (event.key === "Home") {
            event.preventDefault();
            onChange(min);
          } else if (event.key === "End") {
            event.preventDefault();
            onChange(max);
          }
        }}
      >
        {/* Track: repeating 3px lines with 4px spaces — identical at any width */}
        <span
          aria-hidden
          className="absolute inset-0 text-black/15 dark:text-white/15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, currentColor 0 3px, transparent 3px 7px)",
          }}
        />
        {/* Filled portion: same line pattern clipped to the selected fraction */}
        <span
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(90deg, #0052FF ${fraction * 100}%, transparent ${fraction * 100}%)`,
            maskImage:
              "repeating-linear-gradient(90deg, #000 0 3px, transparent 3px 7px)",
            WebkitMaskImage:
              "repeating-linear-gradient(90deg, #000 0 3px, transparent 3px 7px)",
          }}
        />
        <span
          aria-hidden
          className="absolute -top-1.5 size-[14px] -translate-x-1/2 rotate-45 bg-neutral-600 dark:bg-neutral-400"
          style={{ left: `${fraction * 100}%` }}
        />
      </div>
    </div>
  );
}

export function PricingSection() {
  const [validationEmails, setValidationEmails] = useState(10000);
  const [warmupMailboxes, setWarmupMailboxes] = useState(5);
  const [spamTests, setSpamTests] = useState(10);

  const validationCredits = validationEmails / EMAILS_PER_CREDIT;
  const warmupCredits = warmupMailboxes;
  const spamCredits = spamTests;
  const totalCredits = validationCredits + warmupCredits + spamCredits;
  const totalPrice = totalCredits * CREDIT_PRICE;
  const priceLabel = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(totalPrice);

  return (
    <div data-reveal className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
      {/* Left: heading + credit sliders */}
      <div>
        <h1 className="max-w-2xl font-[family-name:var(--font-manrope)] text-4xl font-medium tracking-tight text-pretty text-black dark:text-white sm:text-5xl sm:leading-[1.08]">
          Pricing
        </h1>
        <div className="mt-12 flex flex-col gap-10">
          <CreditSlider
            label="Email Validation"
            valueLabel={`${formatCount(validationEmails)} emails`}
            min={1000}
            max={100000}
            step={1000}
            value={validationEmails}
            onChange={setValidationEmails}
          />
          <CreditSlider
            label="Email Warmup"
            valueLabel={`${formatCount(warmupMailboxes)} ${plural(warmupMailboxes, "domain mailbox", "domain mailboxes")}`}
            min={0}
            max={100}
            step={1}
            value={warmupMailboxes}
            onChange={setWarmupMailboxes}
          />
          <CreditSlider
            label="Spam Checker"
            valueLabel={`${formatCount(spamTests)} ${plural(spamTests, "test", "tests")}`}
            min={0}
            max={100}
            step={1}
            value={spamTests}
            onChange={setSpamTests}
          />
        </div>
      </div>

      {/* Right: summary card with calculated total */}
      <aside className="h-fit bg-[#F4F4F5] px-6 pt-6 pb-0 dark:bg-[#0D0F14] sm:px-8 sm:pt-8 sm:pb-0 lg:sticky lg:top-24">
        <h2 className="font-[family-name:var(--font-manrope)] text-2xl font-medium tracking-tight text-black dark:text-white sm:text-3xl">
          Your credits
        </h2>
        <div className="mt-6 space-y-4 text-base sm:text-lg">
          <p className="text-black/55 dark:text-white/55">
            Email validation:{" "}
            <span className="font-medium text-black dark:text-white">
              {formatCount(validationEmails)} emails · {formatCount(validationCredits)}{" "}
              {plural(validationCredits, "credit", "credits")}
            </span>
          </p>
          <p className="text-black/55 dark:text-white/55">
            Email warmup:{" "}
            <span className="font-medium text-black dark:text-white">
              {formatCount(warmupMailboxes)}{" "}
              {plural(warmupMailboxes, "domain mailbox", "domain mailboxes")} ·{" "}
              {formatCount(warmupCredits)} {plural(warmupCredits, "credit", "credits")}
            </span>
          </p>
          <p className="text-black/55 dark:text-white/55">
            Spam checker:{" "}
            <span className="font-medium text-black dark:text-white">
              {formatCount(spamTests)} {plural(spamTests, "test", "tests")} ·{" "}
              {formatCount(spamCredits)} {plural(spamCredits, "credit", "credits")}
            </span>
          </p>
        </div>
        <p className={`${inter.className} mt-6 text-right text-5xl font-normal tracking-tight text-black dark:text-white sm:text-6xl`}>
          {priceLabel}
        </p>
        <a
          href="https://auth.reru.io/signup"
          className="group mt-6 -mx-6 flex h-11 items-center justify-center gap-1.5 bg-[#0052FF] px-5 font-[family-name:var(--font-overused-grotesk)] text-lg font-normal tracking-tight text-white transition-colors hover:bg-[#0047db] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] sm:-mx-8 sm:text-xl"
        >
          Get started
          <ArrowUpRight
            className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            aria-hidden
          />
        </a>
      </aside>
    </div>
  );
}
