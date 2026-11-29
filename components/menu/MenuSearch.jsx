"use client";
import { useMenuStore } from "@/stores/useMenuStore";

export default function MenuSearch() {
  const { query, setQuery } = useMenuStore();
  return (
    <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search dishes" aria-label="Search dishes" className="input w-full max-w-xs rounded-none border-base-300 bg-transparent font-ui text-sm" />
  );
}
