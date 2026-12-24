"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
const LINKS = [["Experience", "/#experience"], ["Skills", "/#skills"], ["Pipeline", "/#pipeline"], ["Blog", "/blog"], ["Contact", "/#contact"]];
export default function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k);
    document.body.style.overflow = open ? "hidden" : "";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <header className="nav">
      <div className="nav-in">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>malik.ahmad</Link>
        <nav className={`links${open ? " open" : ""}`} aria-label="Main">
          {LINKS.map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{t}</Link>)}
        </nav>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(o => !o)}><span /><span /><span /></button>
      </div>
    </header>
  );
}
