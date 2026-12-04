import type { Project } from "@/lib/projects";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import { LeadButton } from "./LeadModal";

export default function About({ p }: { p: Project }) {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>عن المشروع</Eyebrow>
          <h2 className="text-3xl font-bold leading-snug text-deep sm:text-4xl">{p.about.title}<span className="text-accent">{p.about.titleB}</span></h2>
          <p className="mt-5 text-lg leading-loose text-ink/70">{p.about.body}</p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {p.about.tiles.map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-cream p-4 text-center ring-1 ring-ink/5">
                <div className="text-2xl font-bold text-cta sm:text-3xl">{n}</div>
                <div className="mt-1 text-sm text-ink/60">{l}</div>
              </div>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/10 pt-6">
            {p.facts.map((f) => (
              <div key={f.label}><dt className="text-xs text-ink/50">{f.label}</dt><dd className="mt-0.5 font-semibold text-deep">{f.value}</dd></div>
            ))}
          </dl>
          <LeadButton source="about" className="mt-8 rounded-xl bg-cta px-6 py-3.5 font-bold text-white hover:bg-cta-2">احجز معاينة واعرف المتاح</LeadButton>
        </Reveal>
        <Reveal delay={150} className="relative">
          <img src={`${p.img}/about.jpg`} alt={p.nameAr} className="cut-lg aspect-[6/7] w-full rounded-2xl object-cover" loading="lazy" />
          <div className="absolute -bottom-6 right-6 rounded-2xl bg-deep px-6 py-4 text-white shadow-xl">
            <p className="latin text-[10px] text-gold">LA VISTA DEVELOPMENTS</p>
            <p className="mt-1 text-lg font-semibold">{p.about.badge}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
