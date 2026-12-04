"use client";
import { MessageCircle, Phone } from "lucide-react";
import { track, waLink, telLink } from "@/lib/track";
import { useProject } from "./ProjectContext";

export function WaButton({ msg, className = "", label = "واتساب" }: { msg?: string; className?: string; label?: string }) {
  const p = useProject();
  return (
    <a href={waLink(msg ?? p.waMsg)} target="_blank" rel="noopener" onClick={() => track("whatsapp", p.slug)}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-wa px-5 py-3 font-semibold text-white transition hover:brightness-95 ${className}`}>
      <MessageCircle className="size-5" /> {label}
    </a>
  );
}

export function CallButton({ className = "", label = "اتصل بنا", light = false }: { className?: string; label?: string; light?: boolean }) {
  const p = useProject();
  return (
    <a href={telLink()} onClick={() => track("call", p.slug)}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition ${light ? "bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20" : "bg-white text-deep ring-1 ring-ink/10 hover:bg-tint"} ${className}`}>
      <Phone className="size-5" /> {label}
    </a>
  );
}
