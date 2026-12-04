import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { WaButton, CallButton } from "@/components/ContactButtons";
import { ProjectProvider } from "@/components/ProjectContext";
import { projects } from "@/lib/projects";

export const metadata: Metadata = { title: "تم استلام طلبك | الباتيو فيدا", robots: { index: false, follow: false } };

export default function ThankYou() {
  return (
    <ProjectProvider p={projects.vida}>
    <main className="grid min-h-svh place-items-center bg-deep px-4 text-center text-white">
      <div className="max-w-md">
        <CheckCircle2 className="mx-auto size-16 text-gold" />
        <h1 className="mt-6 text-3xl font-bold">شكراً، طلبك وصل!</h1>
        <p className="mt-3 text-white/70">مستشار عقاري هيتواصل معاك خلال دقائق بالأسعار والمساحات المتاحة.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><WaButton label="كمّل على واتساب" /><CallButton light /></div>
        <a href="/" className="mt-8 inline-block text-sm text-white/60 underline underline-offset-4">الرجوع للصفحة الرئيسية</a>
      </div>
    </main>
    </ProjectProvider>
  );
}
