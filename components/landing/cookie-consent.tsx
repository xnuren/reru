"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Archivo_Narrow } from "next/font/google";

/* Archivo Narrow: "Always on" chip label only (uppercase), per rule.md §7. */
const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** localStorage mirror + first-party cookie that stores the visitor's choice. */
const CONSENT_STORAGE_KEY = "reru-cookie-consent";
const CONSENT_COOKIE = "reru_consent";
const CONSENT_TTL_SECONDS = 60 * 60 * 24 * 365; // 12 months
/** Footer "Cookie Settings" dispatches this to reopen the banner. */
export const COOKIE_SETTINGS_OPEN_EVENT = "reru:open-cookie-settings";
/** Dispatched after every save so anything analytics-related can gate on it. */
export const COOKIE_CONSENT_CHANGED_EVENT = "reru:cookie-consent-changed";

export type CookieConsentState = {
  version: 1;
  /** Essential cookies (sign-in, reru_session security, this choice). On by default; the "Always on" chip toggles it. */
  essential: boolean;
  /** Analytics cookies are only allowed when the visitor accepts them. */
  analytics: boolean;
  decidedAt: string;
};

/** `<html data-cookie-consent>` value, e.g. "essential+analytics", "essential", or "none". */
function consentDatasetValue(state: CookieConsentState): string {
  const parts = [
    state.essential ? "essential" : null,
    state.analytics ? "analytics" : null,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join("+") : "none";
}

function parseConsent(raw: string | null): CookieConsentState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (parsed.version !== 1 || typeof parsed.analytics !== "boolean") return null;
    return {
      version: 1,
      essential: parsed.essential !== false,
      analytics: parsed.analytics,
      decidedAt: typeof parsed.decidedAt === "string" ? parsed.decidedAt : "",
    };
  } catch {
    return null;
  }
}

function readStoredConsent(): CookieConsentState | null {
  try {
    const fromStorage = parseConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY));
    if (fromStorage) return fromStorage;
    const match = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${CONSENT_COOKIE}=`));
    if (!match) return null;
    return parseConsent(decodeURIComponent(match.slice(CONSENT_COOKIE.length + 1)));
  } catch {
    return null;
  }
}

function saveConsent(analytics: boolean, essential: boolean): CookieConsentState {
  const state: CookieConsentState = {
    version: 1,
    essential,
    analytics,
    decidedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be unavailable (private mode); the cookie below still persists.
  }
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(state))}` +
    `; Path=/; Max-Age=${CONSENT_TTL_SECONDS}; SameSite=Lax${secure}`;
  document.documentElement.dataset.cookieConsent = consentDatasetValue(state);
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_CHANGED_EVENT, { detail: state }));
  return state;
}

/** Square consent switch: brand-blue track when on, sharp corners throughout. */
function ConsentSwitch({
  checked,
  label,
  onToggle,
}: {
  checked: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={`relative h-6 w-11 shrink-0 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0052FF] ${
        checked
          ? "bg-[#0052FF]"
          : "border border-black/20 bg-black/[0.06] dark:border-white/20 dark:bg-white/[0.06]"
      }`}
    >
      <span
        aria-hidden
        className={`absolute top-1/2 size-4 -translate-y-1/2 transition-all duration-300 motion-reduce:transition-none ${
          checked ? "left-[26px] bg-white" : "left-[3px] bg-black/50 dark:bg-white/60"
        }`}
      />
    </button>
  );
}

const BUTTON_CLASSES =
  "inline-flex h-8 items-center justify-center gap-1.5 px-5 font-[family-name:var(--font-overused-grotesk)] text-base font-normal tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF]";
/** Essential only: grey segment, white text. */
const ESSENTIAL_BUTTON_CLASSES = `${BUTTON_CLASSES} bg-neutral-500 text-white hover:bg-neutral-600 dark:bg-neutral-600 dark:hover:bg-neutral-500`;
/** Accept all / Save choices: white segment, brand-blue text. */
const ACCEPT_BUTTON_CLASSES = `${BUTTON_CLASSES} border border-black/15 bg-white text-[#0052FF] hover:bg-[#EAF1FF] dark:border-white/20 dark:hover:bg-white/90`;

/**
 * Cookie consent banner shown on first open (shortly after the loader, only
 * when no choice is stored). Essential is on by default (its "Always on" chip
 * toggles it in Customize); analytics are only allowed after acceptance, and
 * the choice is persisted for 12 months. Reopenable any time via the footer's
 * "Cookie Settings" link.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [essentialOn, setEssentialOn] = useState(true);
  const [analytics, setAnalytics] = useState(false);
  const leaveTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stored = readStoredConsent();
    if (stored) {
      document.documentElement.dataset.cookieConsent = consentDatasetValue(stored);
    }

    const openBanner = (withCustomize: boolean) => {
      window.clearTimeout(leaveTimer.current);
      if (withCustomize) {
        const current = readStoredConsent();
        if (current) {
          setAnalytics(current.analytics);
          setEssentialOn(current.essential);
        }
        setCustomizing(true);
      }
      setOpen(true);
      // Next frame so the slide-up transition runs from the hidden state.
      window.requestAnimationFrame(() => setShown(true));
    };

    const onOpenSettings = () => openBanner(true);
    window.addEventListener(COOKIE_SETTINGS_OPEN_EVENT, onOpenSettings);

    // Wait out the loader (min 1.7s + 0.8s move) before popping up.
    const showTimer = stored
      ? undefined
      : window.setTimeout(() => openBanner(false), reduce ? 250 : 2600);

    return () => {
      window.removeEventListener(COOKIE_SETTINGS_OPEN_EVENT, onOpenSettings);
      window.clearTimeout(showTimer);
      window.clearTimeout(leaveTimer.current);
    };
  }, []);

  const hide = useCallback(() => {
    setShown(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    leaveTimer.current = window.setTimeout(() => {
      setOpen(false);
      setCustomizing(false);
    }, reduce ? 0 : 300);
  }, []);

  const dismiss = useCallback(
    (allowAnalytics: boolean, allowEssential: boolean) => {
      saveConsent(allowAnalytics, allowEssential);
      hide();
    },
    [hide],
  );

  /** Cancel: close without saving when a choice already exists, else just collapse Customize. */
  const cancelCustomize = useCallback(() => {
    if (readStoredConsent()) hide();
    else setCustomizing(false);
  }, [hide]);

  if (!open) return null;

  return (
    <div
      role="region"
      aria-labelledby="cookie-consent-title"
      className={`fixed inset-x-0 bottom-0 z-[90] transition-all duration-500 ease-out motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <div className="relative border-t border-black/10 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-[#05070D]/75">
        <div className="mx-auto w-full max-w-[1860px] px-5 sm:px-8 md:px-10">
          <div className="py-4 sm:py-5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2
                  id="cookie-consent-title"
                  className="font-[family-name:var(--font-manrope)] text-xl font-medium tracking-tight text-black sm:text-2xl dark:text-white"
                >
                  Cookies, your call.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-black/60 dark:text-white/60">
                  We use essential cookies to keep you signed in, run free checks securely, and
                  store this choice. Analytics cookies are optional and are only used if you
                  accept them. Read our{" "}
                  <Link
                    href="/legal/privacy-policy"
                    className="text-[#0052FF] underline underline-offset-4 transition-colors hover:text-black dark:text-[#7AA5FF] dark:hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-[3px] lg:shrink-0">
                <button
                  type="button"
                  aria-expanded={customizing}
                  aria-controls="cookie-consent-preferences"
                  onClick={() => setCustomizing((value) => !value)}
                  className={`${BUTTON_CLASSES} border border-black/15 text-black/70 hover:border-black hover:text-black dark:border-white/20 dark:text-white/70 dark:hover:border-white dark:hover:text-white`}
                >
                  {customizing ? "Hide choices" : "Customize"}
                </button>
                <button
                  type="button"
                  onClick={() => dismiss(false, true)}
                  className={ESSENTIAL_BUTTON_CLASSES}
                >
                  Essential only
                </button>
                <button
                  type="button"
                  onClick={() => dismiss(true, true)}
                  className={ACCEPT_BUTTON_CLASSES}
                >
                  Accept all
                </button>
              </div>
            </div>

            {customizing ? (
              <div id="cookie-consent-preferences" className="mt-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="bg-black/[0.04] p-5 backdrop-blur-lg dark:bg-white/[0.08]">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-[family-name:var(--font-manrope)] text-base font-medium tracking-tight text-black dark:text-white">
                        Essential
                      </h3>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={essentialOn}
                        aria-label="Essential cookies"
                        onClick={() => setEssentialOn((value) => !value)}
                        className={`${archivoNarrow.className} shrink-0 cursor-pointer px-2 py-1 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FF] ${
                          essentialOn
                            ? "bg-[#EAF1FF] text-[#0052FF] dark:bg-white/10 dark:text-[#7AA5FF]"
                            : "bg-black/[0.08] text-black/50 dark:bg-white/[0.04] dark:text-white/50"
                        }`}
                      >
                        {essentialOn ? "Always on" : "Off"}
                      </button>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-black/60 dark:text-white/60">
                      Needed for the site to work — sign-in, the reru_session security cookie
                      behind free checks, and storing this very choice.
                    </p>
                  </div>

                  <div className="bg-black/[0.04] p-5 backdrop-blur-lg dark:bg-white/[0.08]">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-[family-name:var(--font-manrope)] text-base font-medium tracking-tight text-black dark:text-white">
                        Analytics
                      </h3>
                      <ConsentSwitch
                        checked={analytics}
                        label="Analytics cookies"
                        onToggle={() => setAnalytics((value) => !value)}
                      />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-black/60 dark:text-white/60">
                      Optional cookies that help us understand which features are used. They are
                      only set if you turn this on.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-end gap-[3px]">
                  <button
                    type="button"
                    onClick={cancelCustomize}
                    className={`${BUTTON_CLASSES} text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white`}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => dismiss(analytics, essentialOn)}
                    className={ACCEPT_BUTTON_CLASSES}
                  >
                    Save choices
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
