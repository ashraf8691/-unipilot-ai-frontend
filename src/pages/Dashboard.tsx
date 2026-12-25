import { useEffect, useState } from "react";
import { Users, GraduationCap, AlertTriangle, Workflow, Activity, ShieldCheck, Play, RefreshCw } from "lucide-react";
import StatCard from "../components/StatCard";
import { api, type DashboardSummary, type WorkflowResult } from "../services/api";

export default function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [workflow, setWorkflow] = useState<WorkflowResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    try { setError(""); setSummary(await api.summary()); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not load dashboard"); }
  }
  useEffect(() => { void load(); }, []);

  async function run() {
    setLoading(true); setError("");
    try { setWorkflow(await api.runRiskWorkflow()); await load(); }
    catch (e) { setError(e instanceof Error ? e.message : "Workflow failed"); }
    finally { setLoading(false); }
  }

  return <div className="page">
    <div className="page-heading"><div><span className="eyebrow">AI-POWERED UNIVERSITY INTELLIGENCE</span><h1>University overview</h1><p>Live data from your local UniPilot API and demo database.</p></div><button className="button secondary" onClick={() => void load()}><RefreshCw size={16}/> Refresh</button></div>
    {error && <div className="alert error">{error} — Is the FastAPI server running on port 8000?</div>}
    <div className="stats-grid">
      <StatCard label="Students in database" value={summary?.total_students ?? "—"} note="Stored student records" icon={Users}/>
      <StatCard label="Flagged for review" value={summary?.students_flagged_for_review ?? "—"} note="Rule-based demo indicator" icon={AlertTriangle}/>
      <StatCard label="Average attendance" value={summary ? `${summary.average_attendance}%` : "—"} note="Across seeded student records" icon={GraduationCap}/>
      <StatCard label="Workflow runs" value={summary?.workflow_runs ?? "—"} note="Saved local workflow history" icon={Workflow}/>
    </div>
    <div className="content-grid">
      <section className="panel">
        <div className="panel-heading"><div><h2>Student success workflow</h2><p>Run a transparent local analysis over student records.</p></div><span className="pill">LOCAL ENGINE</span></div>
        <div className="workflow-callout"><div className="brain-symbol"><Activity size={28}/></div><div><b>Review academic support indicators</b><p>Checks attendance, average grade and pending assignments. Produces suggestions for human review; it does not contact students.</p></div></div>
        <button className="button primary" onClick={() => void run()} disabled={loading}>{loading ? <span className="spinner"/> : <Play size={16}/>} {loading ? "Running workflow..." : "Run student-risk workflow"}</button>
        {workflow && <div className="workflow-result"><h3>Workflow #{workflow.id}: {workflow.summary}</h3><div className="step-list">{workflow.steps.map(step => <div className="step" key={step.agent}><ShieldCheck size={17}/><div><b>{step.agent}</b><small>{step.detail}</small></div><span>{step.status.replace("_", " ")}</span></div>)}</div><div className="alert warning">{workflow.disclaimer}</div><h3>Records flagged: {workflow.flagged_count} · High priority: {workflow.high_priority_count}</h3><div className="table-wrap"><table><thead><tr><th>Student</th><th>Score</th><th>Level</th><th>Reasons</th></tr></thead><tbody>{workflow.results.filter(r => r.risk_score > 0).map(r => <tr key={r.student_id}><td>{r.student_name}<small>{r.student_code}</small></td><td>{r.risk_score}/100</td><td><span className={`risk ${r.risk_level}`}>{r.risk_level}</span></td><td>{r.reasons.join(", ") || "—"}</td></tr>)}</tbody></table></div></div>}
      </section>
      <section className="panel">
        <div className="panel-heading"><div><h2>Platform status</h2><p>Current local development services</p></div></div>
        <div className="status-row"><span>React frontend</span><b className="good">Running</b></div>
        <div className="status-row"><span>FastAPI backend</span><b className={summary ? "good" : "bad"}>{summary ? "Connected" : "Check API"}</b></div>
        <div className="status-row"><span>SQLite database</span><b className={summary ? "good" : "muted"}>{summary ? "Available" : "Unknown"}</b></div>
        <div className="status-row"><span>LLM agents</span><b className="muted">Not connected</b></div>
        <div className="status-row"><span>Vector search</span><b className="muted">Planned</b></div>
        <div className="note-box"><b>What is real in this build?</b><p>Student records, API calls, database writes and local rule-based workflow runs are real. LLM reasoning, external integrations and production security are future milestones.</p></div>
      </section>
    </div>
  </div>;
}
