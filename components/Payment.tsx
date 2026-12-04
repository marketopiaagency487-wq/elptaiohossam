import type { Project } from "@/lib/projects";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import Calculator from "./Calculator";

export default function Payment({ p }: { p: Project }) {
  const pay = p.payment;
  return (
    <section id="payment" className="relative overflow-hidden bg-deep py-20 text-white sm:py-28">
      <img src={`${p.img}/hero.jpg`} alt="" aria-hidden className="absolute inset-0 size-full object-cover opacity-10" loading="lazy" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <Eyebrow light>نظام السداد</Eyebrow>
          <h2 className="text-3xl font-bold leading-snug sm:text-4xl">{pay.headline}<span className="text-gold">{pay.headlineB}</span></h2>
          <p className="mt-4 max-w-lg text-white/70">{pay.intro}</p>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {pay.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold text-sm font-bold text-deep">{i + 1}</span>
                <div>
                  <div className="text-2xl font-bold text-gold">{s.pct}</div>
                  <div className="mt-1 font-semibold">{s.title}</div>
                  <div className="text-sm text-white/55">{s.sub}</div>
                </div>
              </li>
            ))}
          </ol>
          {pay.note && <p className="mt-6 rounded-xl bg-white/5 px-4 py-3 text-sm text-white/75 ring-1 ring-white/10">{pay.note}</p>}
        </Reveal>
        <Reveal delay={150}><Calculator /></Reveal>
      </div>
    </section>
  );
}
