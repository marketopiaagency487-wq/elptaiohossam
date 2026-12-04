import { MapPin, Navigation } from "lucide-react";
import type { Project } from "@/lib/projects";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

export default function Location({ p }: { p: Project }) {
  const l = p.loc;
  return (
    <section id="location" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>الموقع</Eyebrow>
          <h2 className="text-3xl font-bold text-deep sm:text-4xl">{l.title}</h2>
          <p className="mt-4 leading-loose text-ink/65">{l.body}</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {l.tiles.map((t) => (
              <div key={t.title} className="rounded-2xl bg-white p-5 ring-1 ring-ink/5">
                <Navigation className="size-5 text-accent" />
                <p className="mt-3 font-bold text-deep">{t.title}</p>
                <p className="mt-1 text-sm text-ink/55">{t.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {l.near.map((n) => <span key={n} className="inline-flex items-center gap-1 rounded-full bg-tint px-3.5 py-1.5 text-sm text-deep"><MapPin className="size-3.5" />{n}</span>)}
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="cut-lg h-full min-h-[380px] overflow-hidden rounded-2xl ring-1 ring-ink/10">
            <iframe src={l.map} title={`خريطة موقع ${p.nameAr}`} className="size-full min-h-[380px] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
