"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [["Menu", "/menu"], ["Gallery", "/gallery"], ["Private events", "/events"], ["About", "/about"], ["Contact", "/contact"]];

export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className="flex flex-wrap justify-center gap-x-6 gap-y-1 font-ui text-xs uppercase tracking-[.18em] md:justify-start">
      {LINKS.map(([label, href]) => (
        <Link key={href} href={href} className={`border-b pb-0.5 transition-colors hover:text-base-content ${path === href ? "border-primary text-base-content" : "border-transparent text-info"}`}>{label}</Link>
      ))}
    </nav>
  );
}
