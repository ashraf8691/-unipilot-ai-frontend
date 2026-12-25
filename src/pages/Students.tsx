import { useEffect, useState } from "react";
import { Plus, Search, Trash2, RefreshCw } from "lucide-react";
import { api, type Student } from "../services/api";

const empty = { student_code: "", full_name: "", email: "", department: "Computer Science", year: 1, attendance: 80, average_grade: 70, pending_assignments: 0 };

export default function Students() {
  const [rows, setRows] = useState<Student[]>([]);
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load(search = q) {
    try { setError(""); setRows(await api.students(search)); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not load students"); }
  }
  useEffect(() => { void load(""); }, []);

  async function create(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try { await api.createStudent(form); setForm(empty); setShowForm(false); await load(""); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not create student"); }
    finally { setBusy(false); }
  }

  async function remove(id: number) {
    if (!window.confirm("Delete this student record?")) return;
    try { await api.deleteStudent(id); await load(); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not delete student"); }
  }

  return <div className="page">
    <div className="page-heading"><div><span className="eyebrow">UNIVERSITY DIRECTORY</span><h1>Students</h1><p>Create, search and manage fictional demo student records.</p></div><button className="button primary" onClick={() => setShowForm(v => !v)}><Plus size={16}/> Add student</button></div>
    {error && <div className="alert error">{error}</div>}
    {showForm && <form className="panel student-form" onSubmit={create}><h2>New student</h2><div className="form-grid">
      <label>Student code<input required value={form.student_code} onChange={e => setForm({...form, student_code:e.target.value})}/></label>
      <label>Full name<input required value={form.full_name} onChange={e => setForm({...form, full_name:e.target.value})}/></label>
      <label>Email<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})}/></label>
      <label>Department<input required value={form.department} onChange={e => setForm({...form, department:e.target.value})}/></label>
      <label>Year<input type="number" min="1" max="8" value={form.year} onChange={e => setForm({...form, year:Number(e.target.value)})}/></label>
      <label>Attendance %<input type="number" min="0" max="100" value={form.attendance} onChange={e => setForm({...form, attendance:Number(e.target.value)})}/></label>
      <label>Average grade %<input type="number" min="0" max="100" value={form.average_grade} onChange={e => setForm({...form, average_grade:Number(e.target.value)})}/></label>
      <label>Pending assignments<input type="number" min="0" value={form.pending_assignments} onChange={e => setForm({...form, pending_assignments:Number(e.target.value)})}/></label>
    </div><div className="form-actions"><button type="button" className="button secondary" onClick={() => setShowForm(false)}>Cancel</button><button className="button primary" disabled={busy}>{busy ? "Saving..." : "Save student"}</button></div></form>}
    <section className="panel"><div className="toolbar"><div><h2>Student records</h2><p>{rows.length} records returned</p></div><div className="search-control"><Search size={16}/><input placeholder="Search name, code or email" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && void load(q)}/><button onClick={() => void load(q)}>Search</button><button title="Refresh" onClick={() => void load()}><RefreshCw size={15}/></button></div></div>
      <div className="table-wrap"><table><thead><tr><th>Student</th><th>Department</th><th>Year</th><th>Attendance</th><th>Average grade</th><th>Pending</th><th>Action</th></tr></thead><tbody>
      {rows.map(s => <tr key={s.id}><td><b>{s.full_name}</b><small>{s.student_code} · {s.email}</small></td><td>{s.department}</td><td>{s.year}</td><td>{s.attendance}%</td><td>{s.average_grade}%</td><td>{s.pending_assignments}</td><td><button className="icon-button danger" title="Delete student" onClick={() => void remove(s.id)}><Trash2 size={16}/></button></td></tr>)}
      {rows.length === 0 && <tr><td colSpan={7} className="empty">No records. Start the backend and run the demo seed script.</td></tr>}
      </tbody></table></div>
    </section>
  </div>;
}
