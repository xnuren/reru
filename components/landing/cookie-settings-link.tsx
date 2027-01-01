"use client";

import { COOKIE_SETTINGS_OPEN_EVENT } from "@/components/landing/cookie-consent";

/** Footer link that reopens the cookie consent banner (CookieConsent listens for the event). */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_OPEN_EVENT))}
    >
      Cookie Settings
    </button>
  );
}
