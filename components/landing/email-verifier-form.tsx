"use client";

import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

const EMAIL_RE =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

type VerifyState =
  | { status: "idle" }
  | { status: "checking" }
  | { status: "result"; valid: boolean; email: string };

function isValidEmail(value: string) {
  const trimmed = value.trim();
  if (trimmed.length > 254) return false;
  return EMAIL_RE.test(trimmed);
}

function detectUnsupportedBrowser() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent.toLowerCase();
  const isSafari =
    ua.includes("safari") &&
    !ua.includes("chrome") &&
    !ua.includes("chromium") &&
    !ua.includes("android") &&
    !ua.includes("firefox");
  return isSafari || ua.includes("crios");
}

export function EmailVerifierForm() {
  const uid = useId().replace(/:/g, "_");
  const filterId = `gooey-email-${uid}`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<VerifyState>({ status: "idle" });
  const unsupported = useMemo(() => detectUnsupportedBrowser(), []);
  const shellRef = useRef<HTMLDivElement>(null);
  const [inputWidth, setInputWidth] = useState(176);

  useEffect(() => {
    if (step === 2) inputRef.current?.focus();
  }, [step]);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const measure = () => {
      const available = shell.clientWidth;
      if (step === 1) {
        setInputWidth(Math.min(176, available));
        return;
      }
      const verifyWidth = 104;
      const gap = 12;
      setInputWidth(Math.max(140, Math.min(420, available - verifyWidth - gap)));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(shell);
    return () => observer.disconnect();
  }, [step]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    const trimmed = email.trim();
    if (!trimmed) return;
    setState({ status: "checking" });
    await new Promise((r) => setTimeout(r, 650));
    setState({ status: "result", valid: isValidEmail(trimmed), email: trimmed });
  }

  const checking = state.status === "checking";

  return (
    <div ref={shellRef} className="flex w-full min-w-0 max-w-xl flex-col items-center">
      <style>{`
        @keyframes gooeyEmailSpin { to { transform: rotate(180deg); } }
        .gooey-email-spin { animation: gooeyEmailSpin 0.5s linear infinite; transform-origin: center; }
      `}</style>
      <svg aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -15"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <form
        onSubmit={onSubmit}
        className="relative flex w-full min-w-0 max-w-full flex-wrap items-center justify-center gap-3"
        style={{ filter: unsupported || step === 2 ? undefined : `url(#${filterId})` }}
      >
        <motion.div
          initial={false}
          animate={{ width: inputWidth }}
          transition={{ duration: 0.75, type: "spring", bounce: 0.15 }}
          className="max-w-full overflow-hidden rounded-full bg-white text-neutral-900"
          style={{ padding: unsupported ? "6px 16px" : "8px 28px" }}
        >
          {step === 1 ? (
            <button
              type="submit"
              className="block w-full text-center text-base font-medium tracking-tight text-neutral-900/70"
            >
              Check
            </button>
          ) : (
            <input
              ref={inputRef}
              id="email-verifier-input"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="email@example.com"
              aria-label="Email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state.status === "result") setState({ status: "idle" });
              }}
              className="w-full bg-transparent text-base text-neutral-900 outline-none placeholder:text-neutral-900/40"
            />
          )}
        </motion.div>

        <AnimatePresence>
          {step === 2 ? (
            <motion.button
              key="check-bubble"
              type="submit"
              disabled={checking || !email.trim()}
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -24, opacity: 0 }}
              transition={{ delay: 0.1, duration: 0.85, type: "spring", bounce: 0.15 }}
              aria-label="Verify email"
              className="flex h-10 shrink-0 items-center justify-center rounded-full bg-white px-6 text-neutral-900 disabled:opacity-60"
            >
              {checking ? (
                <span className="gooey-email-spin block size-4 rounded-full border-2 border-neutral-900/30 border-t-neutral-900" />
              ) : (
                <span className="text-base font-semibold">Verify</span>
              )}
            </motion.button>
          ) : null}
        </AnimatePresence>
      </form>

      {state.status === "result" ? (
        <p
          className={cn(
            "mt-4 text-center text-sm font-medium",
            state.valid ? "text-emerald-300" : "text-red-300"
          )}
          role="status"
        >
          {state.valid
            ? `${state.email} looks like a valid email address.`
            : `${state.email} doesn’t look valid — check the format and try again.`}
        </p>
      ) : null}
    </div>
  );
}
