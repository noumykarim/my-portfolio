"use client";
import { useEffect } from "react";

export default function Effects() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = document.querySelector(".nav");
    const blobs = [...document.querySelectorAll(".blob")];
    const line = document.querySelector(".process");
    const deps = [...document.querySelectorAll("[data-depth]")];
    const onScroll = () => {
      const y = scrollY;
      nav && nav.classList.toggle("scrolled", y > 24); // sticky nav shrinks on scroll
      if (!reduce) blobs.forEach((b, i) => (b.style.transform = `translateY(${y * (0.2 + i * 0.05)}px)`)); // parallax at ~0.2x
      if (line) { // goal-gradient: progress line fills while scrolling
        const r = line.getBoundingClientRect();
        line.style.setProperty("--p", Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height)));
      }
    };
    const onMove = (e) => {
      if (reduce) return;
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      deps.forEach((el) => (el.style.translate = `${x * el.dataset.depth}px ${y * el.dataset.depth}px`));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointermove", onMove);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { removeEventListener("scroll", onScroll); removeEventListener("pointermove", onMove); io.disconnect(); };
  }, []);
  return null;
}
