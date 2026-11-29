"use client";
import { useMenuStore } from "@/stores/useMenuStore";

export default function MenuTabs({ sections }) {
  const { category, setCategory } = useMenuStore();
  const tabs = [{ slug: "all", section: "All" }, ...sections];
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => (
        <button key={t.slug} onClick={() => setCategory(t.slug)} className={`border px-4 py-2 font-ui text-xs uppercase tracking-[.18em] transition-colors ${category === t.slug ? "border-neutral bg-neutral text-neutral-content" : "border-base-300 text-info hover:border-neutral"}`}>{t.section}</button>
      ))}
    </div>
  );
}
