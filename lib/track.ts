import { site } from "./site";

declare global {
  interface Window { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
}

export function track(kind: "form" | "whatsapp" | "call", project?: string) {
  if (typeof window === "undefined") return;
  const label = site.conv[kind];
  if (window.gtag && site.gadsId && label) window.gtag("event", "conversion", { send_to: `${site.gadsId}/${label}` });
  window.dataLayer?.push({ event: `lead_${kind}`, project });
}

export const waLink = (msg: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
export const telLink = () => `tel:${site.phone}`;
