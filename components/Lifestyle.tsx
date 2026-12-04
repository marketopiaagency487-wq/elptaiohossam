import { Building2, Store, Baby, Dumbbell, Footprints, Car, Trees, ShieldCheck, Waves, Sun, Umbrella, Droplets, Bike, Coffee } from "lucide-react";
import type { Project } from "@/lib/projects";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

const icons = { Building2, Store, Baby, Dumbbell, Footprints, Car, Trees, ShieldCheck, Waves, Sun, Umbrella, Droplets, Bike, Coffee };

export default function Lifestyle({ p }: { p: Project }) {
  return (
    <section id="lifestyle" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-12 max-w-2xl">
          <Eyebrow>الحياة في {p.nameAr}</Eyebrow>
          <h2 className="text-3xl font-bold text-deep sm:text-4xl">خدمات {p.nameAr}</h2>
          <p className="mt-4 text-ink/65">{p.lifestyleIntro}</p>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {p.lifestyle.map((l, i) => (
            <Reveal key={l.title} delay={i * 80}>
              <figure className="group relative overflow-hidden rounded-2xl">
                <img src={`${p.img}/${l.image}`} alt={`${l.title} ${p.nameAr}`} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-16 text-white">
                  <p className="latin text-[10px] text-gold">{l.latin}</p>
                  <p className="mt-1 font-bold sm:text-lg">{l.title}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {p.amenities.map((a) => {
            const I = icons[a.icon];
            return (
              <div key={a.label} className="flex items-center gap-3 rounded-2xl bg-cream p-4 ring-1 ring-ink/5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-tint text-cta"><I className="size-5" /></span>
                <span className="text-sm font-semibold text-deep">{a.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
