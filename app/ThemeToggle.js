"use client";
import { useEffect, useState } from "react";
import Icon from "./Icons";

export default function ThemeToggle() {
  const [t, setT] = useState("dark");
  useEffect(() => setT(document.documentElement.dataset.theme || "dark"), []);
  const flip = () => {
    const n = t === "dark" ? "light" : "dark";
    setT(n); document.documentElement.dataset.theme = n;
    try { localStorage.setItem("theme", n); } catch {}
  };
  return (
    <button type="button" className="theme" onClick={flip} aria-label={`Switch to ${t === "dark" ? "light" : "dark"} mode`}>
      <Icon name={t === "dark" ? "sun" : "moon"} size={20} />
    </button>
  );
}
