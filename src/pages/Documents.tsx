import { useState } from "react";
import { FileUp, FileText } from "lucide-react";
import { api } from "../services/api";

export default function Documents() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function upload(file?: File) {
    if (!file) return;
    setBusy(true); setMessage("");
    try { const result = await api.upload(file); setMessage(`${result.message} File: ${result.original_filename}`); }
    catch (e) { setMessage(e instanceof Error ? e.message : "Upload failed"); }
    finally { setBusy(false); }
  }
  return <div className="page"><div className="page-heading"><div><span className="eyebrow">KNOWLEDGE WORKSPACE</span><h1>Documents</h1><p>Upload a document to local storage as a foundation for future RAG.</p></div></div>
    <section className="panel upload-panel"><FileUp size={36}/><h2>Upload university document</h2><p>Allowed: PDF, TXT, DOCX, Markdown. Maximum 10 MB.</p><label className="button primary upload-button">{busy ? "Uploading..." : "Choose file"}<input type="file" accept=".pdf,.txt,.docx,.md" disabled={busy} onChange={e => void upload(e.target.files?.[0])}/></label>{message && <div className="alert info">{message}</div>}<div className="note-box"><FileText size={18}/><p>Files are stored on the backend machine. Parsing, text extraction, embeddings, vector search and RAG answers are not implemented in this release.</p></div></section>
  </div>;
}
