import { ChevronDown } from "lucide-react";
import Eyebrow from "./Eyebrow";
import type { Project } from "@/lib/projects";

export default function Faq({ p }: { p: Project }) {
  const faqs = p.faqs;
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="faq" className="bg-cream py-20 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <div className="flex justify-center"><Eyebrow>أسئلة شائعة</Eyebrow></div>
          <h2 className="text-3xl font-bold text-deep sm:text-4xl">كل اللي محتاج تعرفه عن {p.nameAr}</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} className="group rounded-2xl bg-white p-5 ring-1 ring-ink/5" open={i === 0}>
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold text-deep">
                <h3 className="text-base sm:text-lg">{f.q}</h3>
                <ChevronDown className="size-5 shrink-0 text-accent transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-loose text-ink/65">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
