"use client";
import { useState } from "react";
import Icon from "./Icons";

// Parkinson's + Postel's laws: one short field; spaces/capitals are cleaned up on submit.
export default function ContactForm({ to, placeholder, button, subject }) {
  const [v, setV] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const email = v.replace(/\s+/g, "").toLowerCase();
    location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Reply to: " + email)}`;
  };
  return (
    <form className="cform" onSubmit={submit}>
      <input type="text" inputMode="email" autoComplete="email" required value={v} onChange={(e) => setV(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
      <button className="btn" type="submit">{button}<Icon name="arrow" size={18} /></button>
    </form>
  );
}
