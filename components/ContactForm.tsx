"use client";
import { useState } from "react";
import { profile } from "@/lib/site";

/** First pass: composes an email in the visitor's mail app. Replaced by a server route later. */
export function ContactForm() {
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return; // honeypot
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      setError("Add your name, a valid email and a message of at least a sentence.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label className="field">
        <span>Name</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="field">
        <span>What are you building, and by when?</span>
        <textarea name="message" required />
      </label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error ? <p role="alert" style={{ color: "#f08a5e", margin: "0 0 16px", fontSize: 15 }}>{error}</p> : null}
      <button type="submit" className="btn">
        <span className="roll" data-label="Send message">Send message</span>
      </button>
    </form>
  );
}
