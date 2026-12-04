import type { Project } from "@/lib/projects";
import LeadForm from "./LeadForm";
import { WaButton, CallButton } from "./ContactButtons";

export default function FinalCta({ p }: { p: Project }) {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-deep py-20 text-white sm:py-28">
      <img src={`${p.img}/hero.jpg`} alt="" aria-hidden className="absolute inset-0 -z-10 size-full object-cover opacity-20" loading="lazy" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="latin text-xs text-gold">{p.latin}</p>
          <h2 className="mt-3 text-3xl font-bold leading-snug sm:text-4xl">جاهز تختار وحدتك في <span className="text-gold">{p.nameAr}؟</span></h2>
          <p className="mt-4 max-w-md text-white/70">سيب رقمك ومستشار عقاري هيبعتلك المتاح بالمساحات والأدوار وخطة السداد — أو كلمنا مباشرة.</p>
          <div className="mt-8 flex flex-wrap gap-3"><WaButton /><CallButton light /></div>
        </div>
        <div className="cut rounded-2xl bg-white/5 p-6 ring-1 ring-white/15 backdrop-blur sm:p-8">
          <LeadForm source="final-cta" dark cta="سجّل اهتمامك الآن" />
        </div>
      </div>
    </section>
  );
}
