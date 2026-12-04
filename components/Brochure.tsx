import { Download } from "lucide-react";
import type { Project } from "@/lib/projects";
import Reveal from "./Reveal";
import { LeadButton } from "./LeadModal";

export default function Brochure({ p }: { p: Project }) {
  const bg = p.slug === "vida" ? `${p.img}/brochure-cover.jpg` : `${p.img}/hero.jpg`;
  return (
    <section className="bg-white py-20 sm:py-24">
      <Reveal className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative isolate overflow-hidden rounded-3xl bg-deep px-6 py-14 text-center text-white sm:px-12">
          <img src={bg} alt="" aria-hidden className="absolute inset-0 -z-10 size-full scale-110 object-cover opacity-40 blur-sm" loading="lazy" />
          <p className="latin text-xs text-gold">BROCHURE · PRICE LIST</p>
          <h2 className="mt-3 text-3xl font-bold">حمّل بروشور {p.nameAr} وقائمة الأسعار</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/75">البروشور الرسمي من لافيستا + المساحات وخطة السداد — هيوصلك على واتساب.</p>
          <LeadButton source="brochure" title="استلم البروشور وقائمة الأسعار" cta="ابعتلي البروشور"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-3.5 font-bold text-deep hover:brightness-95">
            <Download className="size-5" /> ابعتلي البروشور
          </LeadButton>
        </div>
      </Reveal>
    </section>
  );
}
