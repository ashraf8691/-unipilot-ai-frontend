import type { LucideIcon } from "lucide-react";

export default function StatCard({ label, value, note, icon: Icon }: {
  label: string; value: string | number; note: string; icon: LucideIcon;
}) {
  return <article className="stat-card">
    <div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={19}/></span></div>
    <strong className="stat-value">{value}</strong>
    <small>{note}</small>
  </article>;
}
