import { BrainCircuit, LayoutDashboard, Users, Bot, ChartNoAxesCombined, FileText, Settings, X } from "lucide-react";

const links = [
  ["Overview", LayoutDashboard], ["Students", Users], ["AI Agents", Bot],
  ["Analytics", ChartNoAxesCombined], ["Documents", FileText], ["Settings", Settings]
] as const;

export default function Sidebar({ active, onNavigate, open, onClose }: {
  active: string; onNavigate: (page: string) => void; open: boolean; onClose: () => void;
}) {
  return <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
    <div className="brand"><span className="brand-mark"><BrainCircuit/></span><div><b>UniPilot <i>AI</i></b><small>UNIVERSITY INTELLIGENCE</small></div><button className="mobile-close" onClick={onClose}><X/></button></div>
    <div className="workspace-label"><span className="dot"/> UNIVERSITY WORKSPACE</div>
    <p className="nav-caption">WORKSPACE</p>
    <nav>{links.map(([name, Icon]) => <button key={name} className={`nav-link ${active === name ? "active" : ""}`} onClick={() => { onNavigate(name); onClose(); }}><Icon size={18}/>{name}</button>)}</nav>
    <div className="sidebar-bottom"><div className="system-box"><span className="dot"/> Local demo environment<small>Backend-connected workspace</small></div><div className="user-box"><span className="user-avatar">UA</span><div><b>University Admin</b><small>Demo administrator</small></div></div></div>
  </aside>;
}
