import { useEffect, useState } from "react";
import { Bot, BrainCircuit, BookOpen, Users, GraduationCap } from "lucide-react";
import { api } from "../services/api";

const icons = [BrainCircuit, GraduationCap, Users, BookOpen, Bot];
export default function Agents() {
  const [agents, setAgents] = useState<{id:string;name:string;purpose:string;mode:string;status:string}[]>([]);
  const [error, setError] = useState("");
  useEffect(() => { api.agents().then(setAgents).catch(e => setError(e.message)); }, []);
  return <div className="page"><div className="page-heading"><div><span className="eyebrow">WORKFORCE CONTROL</span><h1>AI Agents</h1><p>Agent catalogue and implementation status.</p></div></div>
    {error && <div className="alert error">{error}</div>}
    <div className="agent-catalog">{agents.map((agent,i) => { const Icon=icons[i%icons.length]; return <article className="panel agent-detail" key={agent.id}><div className="agent-big-icon"><Icon size={24}/></div><span className={`pill ${agent.status === "available" ? "pill-green" : ""}`}>{agent.status}</span><h2>{agent.name}</h2><p>{agent.purpose}</p><small>Execution mode: {agent.mode}</small></article>; })}</div>
    <div className="alert warning">The available agents currently use transparent local rule-based logic in the student-risk workflow. They are not independent LLM agents. LangGraph orchestration and model tool-calling are planned extensions.</div>
  </div>;
}
