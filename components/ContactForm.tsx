"use client";
import { useState } from "react";

type Status = "idle" | "sending" | "sent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      setError("Add your name, a valid email and a message of at least a sentence.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website: f.get("website") }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Could not send your message.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Could not send your message.");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="lede">
        Thank you. Your message is on its way and I will reply by email.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label className="field">
        <span>Name</span>
        <input name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required maxLength={200} />
      </label>
      <label className="field">
        <span>What are you building, and by when?</span>
        <textarea name="message" required maxLength={5000} />
      </label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error ? <p role="alert" style={{ color: "#f08a5e", margin: "0 0 16px", fontSize: 15 }}>{error}</p> : null}
      <button type="submit" className="btn" disabled={status === "sending"}>
        <span className="roll" data-label="Send message">{status === "sending" ? "Sending" : "Send message"}</span>
      </button>
    </form>
  );
}
