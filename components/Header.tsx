"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, ChevronDown } from "lucide-react";
import { site } from "@/lib/site";
import { projectList } from "@/lib/projects";
import { track, telLink } from "@/lib/track";
import { LeadButton } from "./LeadModal";
import { useProject } from "./ProjectContext";

const links = [["#units", "الوحدات"], ["#payment", "نظام السداد"], ["#lifestyle", "الخدمات"], ["#location", "الموقع"]];

export default function Header() {
  const p = useProject();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(scrollY > 40);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  const [first, ...rest] = p.latin.split(" ");
  const tone = solid ? "text-ink" : "text-white";
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${solid ? "bg-cream/95 shadow-sm backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6">
        <a href="#top" className={`leading-none ${solid ? "text-deep" : "text-white"}`}>
          <span className="block whitespace-nowrap text-lg font-light tracking-[0.16em] sm:text-2xl" style={{ fontFamily: "var(--font-latin)" }}>
            {first} <b className="font-semibold">{rest.join(" ")}</b>
          </span>
          <span className={`latin mt-1 block text-[9px] ${solid ? "text-accent" : "text-gold"}`}>{p.tagline}</span>
        </a>
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map(([h, l]) => <a key={h} href={h} className={`text-sm font-medium transition hover:opacity-70 ${tone}`}>{l}</a>)}
          <div className="group relative">
            <button className={`flex items-center gap-1 text-sm font-medium ${tone}`}>مشروعات لافيستا <ChevronDown className="size-4" /></button>
            <div className="invisible absolute right-0 top-full w-60 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100">
              <div className="overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-ink/5">
                {projectList.map((x) => (
                  <Link key={x.slug} href={x.path} className={`block px-4 py-3 text-sm hover:bg-tint ${x.slug === p.slug ? "font-bold text-cta" : "text-ink"}`}>
                    {x.nameAr} <span className="block text-xs text-ink/45">{x.location}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
        <div className="flex items-center gap-2">
          <a href={telLink()} onClick={() => track("call", p.slug)} className={`hidden items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold sm:inline-flex ${solid ? "text-deep ring-1 ring-ink/10" : "text-white ring-1 ring-white/30"}`}>
            <Phone className="size-4" /> <span dir="ltr">{site.phone}</span>
          </a>
          <LeadButton source="header" className="whitespace-nowrap rounded-xl bg-cta px-4 py-2.5 text-sm font-bold text-white hover:bg-cta-2">اعرف الأسعار</LeadButton>
        </div>
      </div>
    </header>
  );
}
