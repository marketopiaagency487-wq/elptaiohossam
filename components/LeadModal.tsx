"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import LeadForm from "./LeadForm";
import { site } from "@/lib/site";
import { useProject } from "./ProjectContext";

type Opts = { source: string; unit?: string; title?: string; sub?: string; cta?: string };
const Ctx = createContext<(o: Opts) => void>(() => {});
export const useLead = () => useContext(Ctx);


export function LeadProvider({ children }: { children: ReactNode }) {
  const p = useProject();
  const DEFAULT = {
    title: `احجز وحدتك في ${p.nameAr}`,
    sub: "سيب بياناتك ويوصلك فوراً أحدث الأسعار والمساحات المتاحة ونظام السداد",
    cta: "احصل على الأسعار والمتاح",
  };
  const [opts, setOpts] = useState<Opts | null>(null);
  const typing = useRef(false);
  const shown = useRef(false);

  const open = useCallback((o: Opts) => { shown.current = true; setOpts(o); }, []);

  useEffect(() => {
    const already = (() => { try { return sessionStorage.getItem("popup-" + p.slug) === "1"; } catch { return false; } })();
    if (already) return;
    const fire = () => {
      if (shown.current || typing.current) return;
      shown.current = true;
      try { sessionStorage.setItem("popup-" + p.slug, "1"); } catch {}
      setOpts({ source: "auto-popup" });
      cleanup();
    };
    const t = setTimeout(fire, site.popupDelayMs);
    const onScroll = () => {
      const h = document.documentElement;
      if ((h.scrollTop + innerHeight) / h.scrollHeight >= site.popupScroll) fire();
    };
    const onFocus = (e: FocusEvent) => { if ((e.target as HTMLElement)?.tagName === "INPUT") typing.current = true; };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("focusin", onFocus);
    function cleanup() { clearTimeout(t); removeEventListener("scroll", onScroll); removeEventListener("focusin", onFocus); }
    return cleanup;
  }, [p.slug]);

  useEffect(() => {
    if (!opts) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpts(null);
    addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [opts]);

  return (
    <Ctx.Provider value={open}>
      {children}
      {opts && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={() => setOpts(null)}>
          <div className="cut relative w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-2xl sm:p-8" onClick={(e) => e.stopPropagation()}>
            <button aria-label="إغلاق" onClick={() => setOpts(null)} className="absolute left-4 top-4 rounded-full p-1.5 text-ink/50 hover:bg-tint">
              <X className="size-5" />
            </button>
            <p className="latin mb-2 text-xs text-accent">{p.latin}</p>
            <h3 className="mb-2 text-xl font-bold text-deep">{opts.title ?? DEFAULT.title}</h3>
            <p className="mb-5 text-sm leading-relaxed text-ink/65">{opts.sub ?? DEFAULT.sub}</p>
            <LeadForm source={opts.source} unit={opts.unit} cta={opts.cta ?? DEFAULT.cta} />
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}

export function LeadButton({ children, className = "", ...o }: Opts & { children: ReactNode; className?: string }) {
  const open = useLead();
  return <button type="button" onClick={() => open(o)} className={className}>{children}</button>;
}
