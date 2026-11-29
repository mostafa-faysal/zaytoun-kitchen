"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [["Home", "/"], ["Menu", "/menu"], ["Our story", "/story"], ["Visit", "/reserve"]];

export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className="flex flex-wrap justify-center gap-5 font-ui text-xs uppercase tracking-[.18em] md:justify-start md:gap-6">
      {LINKS.map(([label, href]) => (
        <Link key={href} href={href} className={`border-b pb-0.5 transition-colors hover:text-base-content ${path === href ? "border-primary text-base-content" : "border-transparent text-info"}`}>{label}</Link>
      ))}
    </nav>
  );
}
