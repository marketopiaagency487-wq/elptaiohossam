import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import type { Project } from "@/lib/projects";

const developerProjects = ["El Patio Oro", "El Patio 7", "El Patio Town", "El Patio Sola", "El Patio Vida", "El Patio Riva", "La Vista City", "La Vista Bay", "La Vista Ras El Hekma"];

export default function Developer({ p }: { p: Project }) {
  return (
    <section id="developer" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <img src={`${p.img}/developer.jpg`} alt="لافيستا للتطوير العقاري" className="cut-lg aspect-[4/3] w-full rounded-2xl object-cover" loading="lazy" />
        </Reveal>
        <Reveal delay={120} className="order-1 lg:order-2">
          <Eyebrow>المطور العقاري</Eyebrow>
          <p className="text-3xl font-light tracking-[0.2em] text-deep" style={{ fontFamily: "var(--font-latin)" }}>LA VISTA</p>
          <p className="latin mt-1 text-[10px] text-accent">DEVELOPMENTS</p>
          <h2 className="mt-5 text-2xl font-bold text-deep sm:text-3xl">لافيستا للتطوير العقاري</h2>
          <p className="mt-4 leading-loose text-ink/65">
            من أكبر المطورين في مصر وصاحبة سلسلة &quot;الباتيو&quot; في شرق وغرب القاهرة، ومشروعات الساحل والسخنة. معروفة بالالتزام بمواعيد التسليم وجودة التنفيذ — و{p.nameAr} واحد من أحدث مشروعاتها.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {developerProjects.map((p) => (
              <span key={p} className="latin rounded-full bg-tint px-3.5 py-1.5 text-[11px] text-deep">{p}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
