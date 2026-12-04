import { Ruler, Sparkles } from "lucide-react";
import type { Project } from "@/lib/projects";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import { LeadButton } from "./LeadModal";
import { WaButton, CallButton } from "./ContactButtons";

export default function Units({ p }: { p: Project }) {
  return (
    <section id="units" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <div className="flex justify-center"><Eyebrow>الوحدات والأسعار</Eyebrow></div>
          <h2 className="text-3xl font-bold text-deep sm:text-4xl">وحدات {p.nameAr} وأسعارها</h2>
          <p className="mt-4 text-ink/65">أسعار استرشادية حسب المساحة والدور — اطلب المتاح الحالي بالمساحات الدقيقة</p>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {p.units.map((u, i) => (
            <Reveal key={u.id} delay={i * 90}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative">
                  <img src={`${p.img}/${u.image}`} alt={`${u.name} ${p.nameAr}`} className="aspect-[3/2] w-full object-cover" loading="lazy" />
                  <span className="latin absolute right-3 top-3 rounded-md bg-cream/95 px-2.5 py-1 text-[10px] text-deep">{u.latin}</span>
                  {u.sold && <span className="absolute left-3 top-3 rounded-md bg-accent px-2.5 py-1 text-xs font-bold text-white">SOLD OUT</span>}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-deep">{u.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-full bg-tint px-3 py-1 text-deep"><Ruler className="size-3.5" />{u.area}</span>
                    {u.extra && <span className="inline-flex items-center gap-1 rounded-full bg-sand px-3 py-1 text-deep"><Sparkles className="size-3.5" />{u.extra}</span>}
                  </div>
                  <div className="mt-5 rounded-xl bg-cream p-4">
                    {u.sold ? (
                      <><p className="text-xs text-ink/50">الحالة</p><p className="mt-1 text-lg font-bold text-accent">مباع بالكامل</p></>
                    ) : u.onRequest ? (
                      <><p className="text-xs text-ink/50">السعر</p><p className="mt-1 text-lg font-bold text-cta">حسب المساحة والموقع</p></>
                    ) : (
                      <>
                        <p className="text-xs text-ink/50">السعر يبدأ من</p>
                        <p className="mt-1 text-2xl font-bold text-cta">{u.priceFrom} <span className="text-sm font-medium">مليون ج.م</span></p>
                        {u.priceTo && <p className="mt-1 text-xs text-ink/50">حتى {u.priceTo} مليون</p>}
                      </>
                    )}
                  </div>
                  <div className="mt-auto pt-5">
                    <LeadButton source={`unit-${u.id}`} unit={u.sold ? p.chips[p.chips.length - 1] : p.chips[i]}
                      title={u.sold ? "سجّل في قائمة الانتظار" : `${u.name} — الأسعار والمتاح`}
                      cta={u.sold ? "سجلني في قائمة الانتظار" : "ابعتلي المساحات والمتاح"}
                      className="w-full rounded-xl bg-cta py-3 font-bold text-white hover:bg-cta-2">
                      {u.sold ? "سجّل في قائمة الانتظار" : "اعرف المساحات والمتاح"}
                    </LeadButton>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <WaButton className="!px-2 !py-2.5 text-sm" msg={`${p.waMsg}\nالوحدة: ${u.name}`} />
                      <CallButton className="!px-2 !py-2.5 text-sm" label="اتصال" />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
