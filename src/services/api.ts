const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }), ...options.headers }
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || `Request failed (${response.status})`);
  }
  return response.json() as Promise<T>;
}

export type Student = {
  id: number; student_code: string; full_name: string; email: string;
  department: string; year: number; attendance: number;
  average_grade: number; pending_assignments: number;
};
export type DashboardSummary = {
  total_students: number; active_applications_demo_placeholder: number;
  students_flagged_for_review: number; average_attendance: number;
  average_grade: number; workflow_runs: number;
};
export type WorkflowResult = {
  id: number; workflow_type: string; status: string; summary: string;
  steps: { agent: string; status: string; detail: string }[];
  total_reviewed: number; flagged_count: number; high_priority_count: number;
  results: { student_id: number; student_code: string; student_name: string; risk_score: number; risk_level: string; reasons: string[]; recommendation: string }[];
  disclaimer: string;
};

export const api = {
  health: () => request<{status: string}>("/health"),
  summary: () => request<DashboardSummary>("/dashboard/summary"),
  students: (q = "") => request<Student[]>(`/students${q ? `?q=${encodeURIComponent(q)}` : ""}`),
  createStudent: (student: Omit<Student, "id">) => request<Student>("/students", { method: "POST", body: JSON.stringify(student) }),
  updateStudent: (id: number, student: Omit<Student, "id">) => request<Student>(`/students/${id}`, { method: "PUT", body: JSON.stringify(student) }),
  deleteStudent: (id: number) => request<{message: string}>(`/students/${id}`, { method: "DELETE" }),
  agents: () => request<{id: string; name: string; purpose: string; mode: string; status: string}[]>("/agents"),
  runRiskWorkflow: () => request<WorkflowResult>("/workflows/student-risk", { method: "POST", body: JSON.stringify({attendance_threshold: 75, grade_threshold: 55}) }),
  activities: () => request<{id: number; title: string; description: string; status: string; created_at: string}[]>("/activities"),
  upload: (file: File) => { const data = new FormData(); data.append("file", file); return request<{message: string; original_filename: string; indexed: boolean}>("/documents/upload", { method: "POST", body: data }); }
};
