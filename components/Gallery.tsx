import type { Project } from "@/lib/projects";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

export default function Gallery({ p }: { p: Project }) {
  return (
    <section id="gallery" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-10"><Eyebrow>معرض الصور</Eyebrow><h2 className="text-3xl font-bold text-deep sm:text-4xl">صور {p.nameAr}</h2></Reveal>
        <div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4">
          {[1, 2, 3, 4, 5].map((n, i) => (
            <Reveal key={n} delay={i * 60} className={`${i === 0 ? "col-span-2 row-span-2" : ""} overflow-hidden rounded-2xl`}>
              <img src={`${p.img}/gallery-${n}.jpg`} alt={`${p.nameAr} ${n}`} className="size-full object-cover transition duration-700 hover:scale-105" loading="lazy" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
