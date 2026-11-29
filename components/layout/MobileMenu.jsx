"use client";
import { useState } from "react";
import Link from "next/link";
import { LINKS } from "./links";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-9 place-items-center">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6">{open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}</svg>
      </button>
      {open && (
        <nav className="absolute inset-x-0 top-full border-b border-base-300 bg-base-100 px-[5vw] py-3 font-ui text-xs uppercase tracking-[.18em]">
          {LINKS.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-base-200 py-3 last:border-0">{label}</Link>)}
        </nav>
      )}
    </div>
  );
}
