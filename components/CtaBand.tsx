import type { Project } from "@/lib/projects";
import { LeadButton } from "./LeadModal";
import { WaButton } from "./ContactButtons";

export default function CtaBand({ p }: { p: Project }) {
  return (
    <section className="relative isolate overflow-hidden py-20 text-white sm:py-24">
      <img src={`${p.img}/cta-band.jpg`} alt="" aria-hidden className="absolute inset-0 -z-10 size-full object-cover" loading="lazy" />
      <div className="absolute inset-0 -z-10 bg-ink/75" />
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="latin text-xs text-gold">{p.cta.eyebrow}</p>
        <h2 className="mt-3 text-3xl font-bold leading-snug sm:text-4xl">{p.cta.h}<br /><span className="text-gold">{p.cta.hb}</span></h2>
        <p className="mx-auto mt-4 max-w-xl text-white/75">{p.cta.sub}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LeadButton source="cta-band" className="rounded-xl bg-gold px-7 py-3.5 font-bold text-deep hover:brightness-95">احجز وحدتك الآن</LeadButton>
          <WaButton />
        </div>
      </div>
    </section>
  );
}
