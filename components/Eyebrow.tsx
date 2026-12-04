export default function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`mb-4 flex items-center gap-3 text-sm font-semibold ${light ? "text-gold" : "text-accent"}`}>
      <span className={`h-px w-10 ${light ? "bg-gold" : "bg-accent"}`} />
      {children}
    </div>
  );
}
