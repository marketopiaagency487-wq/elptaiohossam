import { MapPin } from "lucide-react";
import type { Project } from "@/lib/projects";
import LeadForm from "./LeadForm";
import { WaButton, CallButton } from "./ContactButtons";

export default function Hero({ p }: { p: Project }) {
  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-deep">
      <img src={`${p.img}/hero.jpg`} alt={`${p.nameAr} ${p.location}`} className="absolute inset-0 -z-10 size-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-ink/90 via-ink/65 to-ink/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink/70 to-transparent" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:pt-36">
        <div className="text-white">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm ring-1 ring-white/20 backdrop-blur">
            <MapPin className="size-4 text-gold" /> {p.location}
          </span>
          <p className="latin mb-3 text-sm text-gold">{p.latin} · LA VISTA</p>
          <h1 className="text-4xl font-bold leading-[1.25] sm:text-5xl lg:text-6xl">
            {p.hero.h1}<span className="mt-2 block text-gold">{p.hero.h1b}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{p.hero.lead}</p>
          <div className="mt-8 grid max-w-xl grid-cols-3 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
            {p.hero.stats.map(([v, l], i) => (
              <div key={l} className={`px-3 py-4 text-center ${i ? "border-r border-white/15" : ""}`}>
                <div className="text-lg font-bold text-gold sm:text-2xl">{v}</div>
                <div className="mt-1 text-xs text-white/70 sm:text-sm">{l}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3"><WaButton label="كلمنا واتساب" /><CallButton light /></div>
        </div>
        <div className="cut rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
          <p className="latin mb-2 text-xs text-accent">REGISTER INTEREST</p>
          <h2 className="mb-1 text-2xl font-bold text-deep">احصل على الأسعار والمتاح</h2>
          <p className="mb-5 text-sm text-ink/60">اختار نوع الوحدة وهيوصلك العرض كامل خلال دقائق</p>
          <LeadForm source="hero" />
        </div>
      </div>
    </section>
  );
}
