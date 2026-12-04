"use client";
import { MessageCircle, Phone, FileText } from "lucide-react";
import { track, waLink, telLink } from "@/lib/track";
import { LeadButton } from "./LeadModal";
import { useProject } from "./ProjectContext";

export default function Floating() {
  const p = useProject();
  return (
    <>
      <div className="fixed bottom-6 left-6 z-40 hidden flex-col gap-3 lg:flex">
        <a href={waLink(p.waMsg)} target="_blank" rel="noopener" onClick={() => track("whatsapp", p.slug)} aria-label="واتساب"
          className="pulse grid size-14 place-items-center rounded-full bg-wa text-white shadow-lg"><MessageCircle className="size-7" /></a>
        <a href={telLink()} onClick={() => track("call", p.slug)} aria-label="اتصال"
          className="grid size-14 place-items-center rounded-full bg-cta text-white shadow-lg hover:bg-cta-2"><Phone className="size-6" /></a>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-ink/10 bg-white/95 backdrop-blur lg:hidden">
        <a href={telLink()} onClick={() => track("call", p.slug)} className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-deep"><Phone className="size-5" />اتصال</a>
        <a href={waLink(p.waMsg)} target="_blank" rel="noopener" onClick={() => track("whatsapp", p.slug)} className="flex flex-col items-center gap-1 bg-wa py-2.5 text-xs font-semibold text-white"><MessageCircle className="size-5" />واتساب</a>
        <LeadButton source="mobile-bar" className="flex flex-col items-center gap-1 bg-cta py-2.5 text-xs font-semibold text-white"><FileText className="size-5" />الأسعار</LeadButton>
      </div>
    </>
  );
}
