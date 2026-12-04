import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { projectList, type Project } from "@/lib/projects";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

export default function OtherProjects({ p }: { p: Project }) {
  const others = projectList.filter((x) => x.slug !== p.slug);
  return (
    <section id="projects" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-10"><Eyebrow>مشروعات لافيستا الأخرى</Eyebrow><h2 className="text-3xl font-bold text-deep sm:text-4xl">اختار مشروعك من لافيستا</h2></Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {others.map((x, i) => (
            <Reveal key={x.slug} delay={i * 100}>
              <Link href={x.path} className="group relative block overflow-hidden rounded-2xl">
                <img src={`${x.img}/hero.jpg`} alt={x.nameAr} className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                  <div>
                    <p className="latin text-[10px] text-white/70">{x.latin}</p>
                    <h3 className="mt-1 text-2xl font-bold">{x.nameAr}</h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-white/75"><MapPin className="size-4" />{x.location}</p>
                    <p className="mt-2 text-sm font-semibold">{x.hero.stats[0][1]} {x.hero.stats[0][0]} · {x.hero.stats[1][0]} مقدم</p>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink transition group-hover:-translate-x-1"><ArrowLeft className="size-5" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
