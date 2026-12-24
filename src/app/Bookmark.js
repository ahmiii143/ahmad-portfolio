"use client";
import { useEffect, useState } from "react";
export default function Bookmark({ slug }) {
  const [on, setOn] = useState(false);
  useEffect(() => { try { setOn(JSON.parse(localStorage.getItem("saved-posts") || "[]").includes(slug)); } catch {} }, [slug]);
  const toggle = (e) => {
    e.preventDefault(); e.stopPropagation();
    try {
      const s = new Set(JSON.parse(localStorage.getItem("saved-posts") || "[]"));
      if (s.has(slug)) s.delete(slug); else s.add(slug);
      localStorage.setItem("saved-posts", JSON.stringify([...s]));
      setOn(s.has(slug));
    } catch {}
  };
  return (
    <button className={`pc-save${on ? " on" : ""}`} onClick={toggle} aria-label={on ? "Remove bookmark" : "Bookmark this post"} aria-pressed={on}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" /></svg>
    </button>
  );
}
