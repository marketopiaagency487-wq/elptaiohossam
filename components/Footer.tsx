"use client";
import { useState } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";
import { projectList } from "@/lib/projects";
import { useProject } from "./ProjectContext";

export default function Footer() {
  const p = useProject();
  const [privacy, setPrivacy] = useState(false);
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink pb-28 pt-14 text-white/70 lg:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row">
          <div>
            <p className="text-2xl font-light tracking-[0.18em] text-white" style={{ fontFamily: "var(--font-latin)" }}>{p.latin}</p>
            <p className="latin mt-1 text-[10px] text-gold">BY LA VISTA DEVELOPMENTS</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed">{p.nameAr} — {p.location}.</p>
          </div>
          <div className="text-sm">
            <p className="mb-2 font-semibold text-white">مشروعات لافيستا</p>
            <ul className="mb-4 space-y-1">{projectList.map((x) => <li key={x.slug}><Link href={x.path} className="hover:text-white">{x.nameAr}</Link></li>)}</ul>
            <p>للاستفسار: <a href={`tel:${site.phone}`} className="font-semibold text-white" dir="ltr">{site.phone}</a></p>
            <button onClick={() => setPrivacy(true)} className="mt-3 underline underline-offset-4 hover:text-white">سياسة الخصوصية</button>
          </div>
        </div>
        <div className="space-y-3 pt-6 text-xs leading-relaxed text-white/50">
          <p>إفصاح: هذه الصفحة يديرها {site.brand} بصفته وكيل مبيعات معتمد، وليست الموقع الرسمي لشركة {site.developer}. جميع العلامات التجارية مملوكة لأصحابها.</p>
          <p>أسعار استرشادية: الأسعار والمساحات وأنظمة السداد المعروضة للاسترشاد فقط وقابلة للتغيير دون إشعار وفقاً لسياسة المطور وتوافر الوحدات. الصور لأغراض توضيحية.</p>
          <div className="flex flex-col justify-between gap-2 pt-2 sm:flex-row">
            <p>© {year} {site.brand}. جميع الحقوق محفوظة.</p>
            <a href={site.agencyUrl} target="_blank" rel="nofollow noopener" className="hover:text-white/80" dir="ltr">Designed &amp; Managed by One Click</a>
          </div>
        </div>
      </div>

      {privacy && (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-ink/70 p-4" onClick={() => setPrivacy(false)}>
          <div className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 text-ink" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-deep">سياسة الخصوصية</h3>
              <button aria-label="إغلاق" onClick={() => setPrivacy(false)}><X className="size-5" /></button>
            </div>
            <div className="space-y-3 text-sm leading-loose text-ink/70">
              <p>نجمع الاسم ورقم الهاتف ونوع الوحدة فقط عند تسجيلك، بغرض التواصل معك بخصوص مشروعات لافيستا.</p>
              <p>لا نبيع بياناتك أو نشاركها مع أي طرف ثالث بخلاف المطور العقاري لغرض إتمام الحجز.</p>
              <p>نستخدم ملفات تعريف الارتباط (Cookies) وأدوات قياس مثل Google Ads وGoogle Analytics لتحسين الإعلانات وتجربة الاستخدام.</p>
              <p>يمكنك طلب حذف بياناتك في أي وقت بالتواصل معنا على الرقم الموضح.</p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
