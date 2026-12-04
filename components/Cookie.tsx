"use client";
import { useEffect, useState } from "react";

export default function Cookie() {
  const [show, setShow] = useState(false);
  useEffect(() => { try { setShow(!localStorage.getItem("cc")); } catch {} }, []);
  if (!show) return null;
  const ok = () => { try { localStorage.setItem("cc", "1"); } catch {} setShow(false); };
  return (
    <div className="fixed inset-x-3 bottom-20 z-[60] mx-auto max-w-xl rounded-2xl bg-ink p-4 text-sm text-white/85 shadow-2xl lg:bottom-6">
      <p>نستخدم ملفات تعريف الارتباط لتحسين تجربتك وقياس أداء الإعلانات.</p>
      <button onClick={ok} className="mt-3 rounded-lg bg-gold px-5 py-2 font-bold text-deep">موافق</button>
    </div>
  );
}
