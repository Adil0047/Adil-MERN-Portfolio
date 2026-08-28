"use client";

import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { apiRequest, API_URL } from "../lib/api";

const emptyProject = {
  title: "",
  description: "",
  category: "",
  period: "",
  organization: "",
  location: "",
  contribution: "",
  technologies: "",
  github: "",
  liveDemo: "",
  image: "",
  imageAlt: "",
  media: "",
  sourceLabel: "",
  featured: false,
};

function AdminLogin({ onAuthenticated }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState({ loading: false, message: "" });
  const submitting = useRef(false);

  const login = async (event) => {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setStatus({ loading: true, message: "" });
    try {
      const response = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(form),
      });
      window.sessionStorage.setItem("portfolio_admin_token", response.token);
      onAuthenticated(response.token);
    } catch (error) {
      setStatus({ loading: false, message: error.message });
    } finally {
      submitting.current = false;
    }
  };

  return (
    <main className="admin-login">
      <a href="/" className="admin-back"><ArrowLeft size={16} /> Back to portfolio</a>
      <form className="admin-login__card" onSubmit={login}>
        <div className="admin-login__mark">AN</div>
        <p>Protected workspace</p>
        <h1>Portfolio admin</h1>
        {!API_URL && (
          <div className="admin-notice">Connect the backend API URL before signing in.</div>
        )}
        <label>
          <span>Email</span>
          <input
            className="admin-input"
            type="email"
            autoComplete="username"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
        </label>
        <label>
          <span>Password</span>
          <input
            className="admin-input"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            required
          />
        </label>
        {status.message && <p className="admin-error" role="alert">{status.message}</p>}
        <button className="button button--accent" type="submit" disabled={status.loading || !API_URL}>
          {status.loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}

function ProjectEditor({ project, onCancel, onSaved, token }) {
  const [form, setForm] = useState(
    project
      ? {
          ...project,
          technologies: (project.technologies || []).join(", "),
          media: (project.media || [])
            .map((item) => [item.src || "", item.label || "", item.alt || ""].join(" | "))
            .join("\n"),
        }
      : emptyProject,
  );
  const [status, setStatus] = useState({ loading: false, message: "" });
  const saving = useRef(false);

  const save = async (event) => {
    event.preventDefault();
    if (saving.current) return;
    saving.current = true;
    setStatus({ loading: true, message: "" });
    const payload = {
      ...form,
      technologies: form.technologies.split(",").map((item) => item.trim()).filter(Boolean),
      media: form.media
        .split("\n")
        .map((line) => line.split("|").map((item) => item.trim()))
        .filter(([src]) => src)
        .map(([src, label = "", alt = ""]) => ({ src, label, alt })),
    };
    try {
      const path = project ? `/projects/${project._id}` : "/projects";
      const response = await apiRequest(path, {
        method: project ? "PUT" : "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      onSaved(response.project);
    } catch (error) {
      setStatus({ loading: false, message: error.message });
    } finally {
      saving.current = false;
    }
  };

  return (
    <form className="admin-editor" onSubmit={save}>
      <div className="admin-editor__title">
        <div>
          <p>Project editor</p>
          <h2>{project ? "Update project" : "Create project"}</h2>
        </div>
        <button type="button" className="admin-text-button" onClick={onCancel}>Cancel</button>
      </div>
      {[
        ["title", "Project title"],
        ["category", "Category"],
        ["period", "Date or period (optional)"],
        ["organization", "Organization (optional)"],
        ["location", "Location (optional)"],
        ["technologies", "Technologies, comma separated"],
        ["github", "GitHub URL (optional)"],
        ["liveDemo", "Live demo URL (optional)"],
        ["image", "Image URL (optional)"],
        ["imageAlt", "Image description (optional)"],
        ["sourceLabel", "Verification/source label (optional)"],
      ].map(([name, label]) => (
        <label key={name}>
          <span>{label}</span>
          <input
            className="admin-input"
            value={form[name] || ""}
            onChange={(event) => setForm({ ...form, [name]: event.target.value })}
            required={["title", "category"].includes(name)}
          />
        </label>
      ))}
      <label>
        <span>Description</span>
        <textarea
          className="admin-input"
          value={form.description}
          onChange={(event) => setForm({ ...form, description: event.target.value })}
          minLength={20}
          maxLength={1200}
          required
        />
      </label>
      <label>
        <span>Contribution or implementation details (optional)</span>
        <textarea
          className="admin-input"
          value={form.contribution || ""}
          onChange={(event) => setForm({ ...form, contribution: event.target.value })}
          maxLength={1600}
        />
      </label>
      <label>
        <span>Media gallery (one per line: path | label | description)</span>
        <textarea
          className="admin-input"
          value={form.media || ""}
          onChange={(event) => setForm({ ...form, media: event.target.value })}
          placeholder="/projects/example/overview.jpg | Overview | Project overview image"
        />
      </label>
      <label className="admin-checkbox">
        <input
          type="checkbox"
          checked={Boolean(form.featured)}
          onChange={(event) => setForm({ ...form, featured: event.target.checked })}
        />
        <span>Mark as featured</span>
      </label>
      {status.message && <p className="admin-error" role="alert">{status.message}</p>}
      <button className="button button--accent" type="submit" disabled={status.loading}>
        <Save size={17} /> {status.loading ? "Saving..." : "Save project"}
      </button>
    </form>
  );
}

export default function AdminApp() {
  const [token, setToken] = useState(() =>
    typeof window === "undefined"
      ? ""
      : window.sessionStorage.getItem("portfolio_admin_token") || "",
  );
  const [tab, setTab] = useState("projects");
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const authHeaders = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const loadData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const [projectResponse, messageResponse] = await Promise.all([
        apiRequest("/projects", { headers: authHeaders() }),
        apiRequest("/contact", { headers: authHeaders() }),
      ]);
      setProjects(projectResponse.projects || []);
      setMessages(messageResponse.messages || []);
    } catch (loadError) {
      setError(loadError.message);
      if (/token|authorized|expired/i.test(loadError.message)) {
        window.sessionStorage.removeItem("portfolio_admin_token");
        setToken("");
      }
    } finally {
      setLoading(false);
    }
  }, [authHeaders, token]);

  useEffect(() => {
    const timer = window.setTimeout(loadData, 0);
    return () => window.clearTimeout(timer);
  }, [loadData]);

  const removeProject = async (id) => {
    if (!window.confirm("Delete this project? This cannot be undone.")) return;
    try {
      await apiRequest(`/projects/${id}`, { method: "DELETE", headers: authHeaders() });
      setProjects((items) => items.filter((item) => item._id !== id));
    } catch (removeError) { setError(removeError.message); }
  };

  const updateMessage = async (id, action) => {
    try {
      if (action === "delete") {
        await apiRequest(`/contact/${id}`, { method: "DELETE", headers: authHeaders() });
        setMessages((items) => items.filter((item) => item._id !== id));
      } else {
        const response = await apiRequest(`/contact/${id}/read`, {
          method: "PATCH",
          headers: authHeaders(),
        });
        setMessages((items) => items.map((item) => (item._id === id ? response.message : item)));
      }
    } catch (updateError) { setError(updateError.message); }
  };

  if (loading && !token) return <div className="admin-loading">Loading...</div>;
  if (!token) return <AdminLogin onAuthenticated={setToken} />;

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-sidebar__brand" href="/"><span>AN</span><strong>Adil Naeem</strong></a>
        <nav aria-label="Admin navigation">
          <button className={tab === "projects" ? "is-active" : ""} onClick={() => setTab("projects")}>
            <LayoutDashboard size={18} /> Projects
          </button>
          <button className={tab === "messages" ? "is-active" : ""} onClick={() => setTab("messages")}>
            <Inbox size={18} /> Messages
            <span>{messages.filter((item) => !item.isRead).length}</span>
          </button>
        </nav>
        <button
          className="admin-logout"
          onClick={() => {
            window.sessionStorage.removeItem("portfolio_admin_token");
            setToken("");
          }}
        >
          <LogOut size={17} /> Sign out
        </button>
      </aside>

      <section className="admin-main">
        <header className="admin-header">
          <div>
            <p>Portfolio control center</p>
            <h1>{tab === "projects" ? "Projects" : "Messages"}</h1>
          </div>
          {tab === "projects" && !editing && (
            <button className="button button--accent" onClick={() => setEditing("new")}>
              <Plus size={17} /> Add project
            </button>
          )}
        </header>

        {error && <div className="admin-error-banner" role="alert">{error}</div>}
        {loading && <div className="admin-loading">Loading portfolio data...</div>}

        {editing && (
          <ProjectEditor
            project={editing === "new" ? null : editing}
            token={token}
            onCancel={() => setEditing(null)}
            onSaved={(project) => {
              setProjects((items) => {
                const exists = items.some((item) => item._id === project._id);
                return exists ? items.map((item) => (item._id === project._id ? project : item)) : [project, ...items];
              });
              setEditing(null);
            }}
          />
        )}

        {!editing && tab === "projects" && (
          <div className="admin-list">
            {projects.length === 0 && !loading && (
              <div className="admin-empty">No API-managed projects yet. The verified CV project remains in the public site data.</div>
            )}
            {projects.map((project) => (
              <article key={project._id}>
                <div className="admin-list__icon"><LayoutDashboard size={20} /></div>
                <div className="admin-list__content">
                  <div><span>{project.category}</span>{project.featured && <em>Featured</em>}</div>
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                </div>
                <div className="admin-list__actions">
                  <button onClick={() => setEditing(project)} aria-label={`Edit ${project.title}`}><Edit3 size={17} /></button>
                  <button onClick={() => removeProject(project._id)} aria-label={`Delete ${project.title}`}><Trash2 size={17} /></button>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === "messages" && (
          <div className="admin-list admin-list--messages">
            {messages.length === 0 && !loading && <div className="admin-empty">No messages yet.</div>}
            {messages.map((message) => (
              <article className={message.isRead ? "is-read" : ""} key={message._id}>
                <div className="admin-list__icon"><Mail size={20} /></div>
                <div className="admin-list__content">
                  <div><span>{message.email}</span><em>{new Date(message.createdAt).toLocaleDateString()}</em></div>
                  <h2>{message.name}</h2>
                  <p>{message.message}</p>
                </div>
                <div className="admin-list__actions">
                  {!message.isRead && (
                    <button onClick={() => updateMessage(message._id, "read")} aria-label="Mark as read"><CheckCircle2 size={17} /></button>
                  )}
                  <button onClick={() => updateMessage(message._id, "delete")} aria-label="Delete message"><Trash2 size={17} /></button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
