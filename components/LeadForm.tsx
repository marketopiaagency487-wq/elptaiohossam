"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { site } from "@/lib/site";
import { useProject } from "./ProjectContext";
import { track, waLink } from "@/lib/track";

function getAttribution() {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
  const saved = JSON.parse(sessionStorageSafe("attr") || "{}");
  const fresh: Record<string, string> = {};
  keys.forEach((k) => { const v = p.get(k); if (v) fresh[k] = v; });
  const merged = { ...saved, ...fresh };
  try { sessionStorage.setItem("attr", JSON.stringify(merged)); } catch {}
  return merged as Record<string, string>;
}
function sessionStorageSafe(k: string) { try { return sessionStorage.getItem(k); } catch { return null; } }

export default function LeadForm({
  source, unit, cta = "احصل على الأسعار والمتاح", dark = false, onTyping,
}: { source: string; unit?: string; cta?: string; dark?: boolean; onTyping?: (v: boolean) => void }) {
  const router = useRouter();
  const p = useProject();
  const [chip, setChip] = useState(unit ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [hp, setHp] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => { if (unit) setChip(unit); }, [unit]);
  useEffect(() => { onTyping?.(!!(name || phone)); }, [name, phone, onTyping]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (hp) return;
    const clean = phone.replace(/[^\d+]/g, "");
    if (name.trim().length < 2) return setErr("من فضلك اكتب الاسم");
    if (clean.replace(/\D/g, "").length < 10) return setErr("من فضلك اكتب رقم موبايل صحيح");
    setErr(""); setBusy(true);
    const attr = getAttribution();

    if (!site.web3formsKey) {
      track("form", p.slug);
      const msg = `${p.waMsg}\nالاسم: ${name}\nالموبايل: ${clean}${chip ? `\nالوحدة: ${chip}` : ""}`;
      window.open(waLink(msg), "_blank");
      router.push("/thank-you");
      return;
    }
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `New Lead — ${p.name} (La Vista)`,
          from_name: `${p.name} Landing`, project: p.name,
          name, phone: clean, unit: chip || "-", source,
          page: typeof window !== "undefined" ? window.location.href : "",
          ...attr,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error();
      track("form", p.slug);
      router.push("/thank-you");
    } catch {
      setBusy(false);
      setErr("حصلت مشكلة، جرّب تاني أو كلمنا واتساب");
    }
  }

  const field = `w-full rounded-xl px-4 py-3.5 text-base outline-none transition focus:ring-2 ${dark ? "bg-white/10 text-white placeholder:text-white/50 ring-1 ring-white/20 focus:ring-gold" : "bg-cream text-ink placeholder:text-ink/40 ring-1 ring-ink/10 focus:ring-cta"}`;

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <div className="grid grid-cols-2 gap-2">
        {p.chips.map((c) => (
          <button type="button" key={c} onClick={() => setChip(c)}
            className={`rounded-lg px-2 py-2 text-[13px] font-medium transition ${chip === c ? "bg-cta text-white" : dark ? "bg-white/10 text-white/85 hover:bg-white/15" : "bg-tint text-deep hover:bg-sand"}`}>
            {c}
          </button>
        ))}
      </div>
      <input className={field} placeholder="الاسم" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      <input className={field} placeholder="رقم الموبايل" inputMode="tel" dir="rtl" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
      <input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" aria-hidden />
      {err && <p className="text-sm text-red-500">{err}</p>}
      <button disabled={busy} className="w-full rounded-xl bg-cta px-5 py-4 text-base font-bold text-white transition hover:bg-cta-2 disabled:opacity-60">
        {busy ? "جاري الإرسال..." : cta}
      </button>
      <p className={`flex items-center justify-center gap-1.5 text-xs ${dark ? "text-white/60" : "text-ink/50"}`}>
        <Lock className="size-3.5" /> بياناتك سرية — هيكلمك مستشار عقاري خلال دقائق
      </p>
    </form>
  );
}
