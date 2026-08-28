"use client";

import { Send } from "lucide-react";
import { useRef, useState } from "react";
import { apiRequest } from "../lib/api";

const initialForm = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [state, setState] = useState({ status: "idle", message: "" });
  const submitting = useRef(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current) return;
    if (
      form.name.trim().length < 2 ||
      !/^\S+@\S+\.\S+$/.test(form.email) ||
      form.message.trim().length < 10
    ) {
      setState({ status: "error", message: "Please complete each field with valid details." });
      return;
    }

    submitting.current = true;
    setState({ status: "loading", message: "Sending your message..." });
    try {
      await apiRequest("/contact", { method: "POST", body: JSON.stringify(form) });
      setForm(initialForm);
      setState({ status: "success", message: "Thanks - your message has been sent." });
    } catch (error) {
      let fallback = error.message;
      if (error.message.includes("not been connected")) {
        fallback = "The message service is being configured. Please email Adil directly for now.";
      } else if (["AbortError", "TimeoutError"].includes(error.name)) {
        fallback = "The server took too long to respond. Please try again or email Adil directly.";
      }
      setState({ status: "error", message: fallback });
    } finally {
      submitting.current = false;
    }
  };

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={state.status === "loading"}
    >
      <label>
        <span>Name</span>
        <input
          name="name"
          autoComplete="name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          placeholder="Your name"
          minLength={2}
          maxLength={80}
          required
        />
      </label>
      <label>
        <span>Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          placeholder="you@example.com"
          maxLength={160}
          required
        />
      </label>
      <label>
        <span>Message</span>
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          placeholder="Tell me about the opportunity or project."
          minLength={10}
          maxLength={2000}
          required
        />
      </label>
      <div className="form-footer">
        <p className={`form-status form-status--${state.status}`} aria-live="polite">
          {state.message}
        </p>
        <button
          className="button button--accent"
          type="submit"
          disabled={state.status === "loading"}
        >
          {state.status === "loading" ? "Sending..." : "Send message"}
          <Send size={17} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
