import { useState } from "react";
import { Menu, Bell, Search, ChevronRight } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Agents from "./pages/Agents";
import Documents from "./pages/Documents";

export default function App() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  return <div className="app-shell">
    <Sidebar active={active} onNavigate={setActive} open={menuOpen} onClose={() => setMenuOpen(false)}/>
    <main className="main">
      <header className="topbar"><div className="crumb"><button className="menu-button" onClick={() => setMenuOpen(v => !v)}><Menu/></button><span>Workspace</span><ChevronRight size={15}/><b>{active}</b></div><div className="top-actions"><div className="top-search"><Search size={16}/><input placeholder="Search students on Students page" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && setActive("Students")}/></div><button className="bell" aria-label="Notifications"><Bell size={18}/></button><span className="user-avatar">UA</span></div></header>
      {active === "Overview" && <Dashboard/>}
      {active === "Students" && <Students/>}
      {active === "AI Agents" && <Agents/>}
      {active === "Documents" && <Documents/>}
      {active === "Analytics" && <div className="page"><div className="page-heading"><div><span className="eyebrow">INSIGHTS</span><h1>Analytics</h1><p>Detailed charts and cohort analysis are planned for the next milestone.</p></div></div><div className="panel note-box"><p>Current dashboard metrics are calculated from the SQLite student records. Advanced charts and exportable reports will be added in a later phase.</p></div></div>}
      {active === "Settings" && <div className="page"><div className="page-heading"><div><span className="eyebrow">CONFIGURATION</span><h1>Settings</h1><p>Local development configuration.</p></div></div><div className="panel note-box"><p>API base URL is configured in <code>frontend/.env</code>. Backend configuration is in <code>backend/.env</code>. Never put secrets in frontend environment variables.</p></div></div>}
      <footer className="app-footer">UniPilot AI · Full-stack MVP · Local development build</footer>
    </main>
  </div>;
}
