"use client";
import { useState } from "react";
import { LeadButton } from "./LeadModal";
import { useProject } from "./ProjectContext";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export default function Calculator() {
  const { payment: { calc } } = useProject();
  const [price, setPrice] = useState(calc.min);
  const [years, setYears] = useState(calc.baseYears);
  const upTotal = calc.upfront.reduce((a, b) => a + b, 0);
  const extra = Math.max(0, years - calc.baseYears) * calc.extraRate;
  const rest = price * (1 - upTotal) * (1 + extra);
  const monthly = rest / (years * 12);
  const quarterly = rest / (years * 4);
  const later = calc.upfront.slice(1);

  return (
    <div className="cut rounded-2xl bg-white p-6 text-ink shadow-2xl sm:p-8">
      <p className="latin text-xs text-accent">PAYMENT CALCULATOR</p>
      <h3 className="mt-1 text-xl font-bold text-deep">احسب قسطك</h3>

      <label className="mt-6 block text-sm text-ink/60">سعر الوحدة</label>
      <div className="mt-1 text-2xl font-bold text-cta">{fmt(price)} <span className="text-sm">ج.م</span></div>
      <input type="range" min={calc.min} max={calc.max} step={10_000} value={price}
        onChange={(e) => setPrice(+e.target.value)} className="mt-3 w-full" aria-label="سعر الوحدة" />

      {calc.years.length > 1 && (
        <>
          <label className="mt-5 block text-sm text-ink/60">مدة التقسيط</label>
          <div className="mt-2 grid gap-2" style={{ gridTemplateColumns: `repeat(${calc.years.length}, 1fr)` }}>
            {calc.years.map((y) => (
              <button key={y} type="button" onClick={() => setYears(y)}
                className={`rounded-lg py-2.5 text-sm font-semibold transition ${years === y ? "bg-cta text-white" : "bg-tint text-deep hover:bg-sand"}`}>
                {y} سنين
              </button>
            ))}
          </div>
        </>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-cream p-4">
          <p className="text-xs text-ink/50">مقدم {calc.upfront[0] * 100}%</p>
          <p className="mt-1 text-lg font-bold text-deep">{fmt(price * calc.upfront[0])}</p>
        </div>
        <div className="rounded-xl bg-cream p-4">
          <p className="text-xs text-ink/50">{calc.upfrontLabel}</p>
          <p className="mt-1 text-lg font-bold text-deep">{later.length ? `${fmt(price * later[0])}${later.length > 1 ? ` × ${later.length}` : ""}` : `${years * 4} قسط`}</p>
        </div>
        <div className="rounded-xl bg-tint p-4">
          <p className="text-xs text-ink/50">قسط ربع سنوي تقريبي</p>
          <p className="mt-1 text-lg font-bold text-cta">{fmt(quarterly)}</p>
        </div>
        <div className="rounded-xl bg-tint p-4">
          <p className="text-xs text-ink/50">ما يعادل شهرياً</p>
          <p className="mt-1 text-lg font-bold text-cta">{fmt(monthly)}</p>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-ink/45">حساب تقريبي استرشادي على {years} سنين{extra ? ` — شامل فائدة ${calc.extraRate * 100}% عن كل سنة بعد الـ ${calc.baseYears}` : ""}. الخطة النهائية حسب عقد المطور.</p>
      <LeadButton source="calculator" title="ابعتلي خطة السداد الرسمية" cta="ابعتلي خطة السداد"
        className="mt-5 w-full rounded-xl bg-cta py-3.5 font-bold text-white hover:bg-cta-2">
        اطلب خطة السداد الرسمية
      </LeadButton>
    </div>
  );
}
