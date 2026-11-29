"use client";
import { useEffect, useState } from "react";
import { useMenuStore } from "@/stores/useMenuStore";
import { useMenu } from "@/hooks/useMenu";
import Container from "@/components/common/Container";
import MenuSearch from "./MenuSearch";
import MenuSection from "./MenuSection";

export default function MenuList() {
  const { query, setQuery } = useMenuStore();
  const [debounced, setDebounced] = useState("");
  useEffect(() => { const t = setTimeout(() => setDebounced(query), 250); return () => clearTimeout(t); }, [query]);
  const { data, isLoading, isError } = useMenu(debounced);

  return (
    <>
      <Container><MenuSearch value={query} onChange={setQuery} /></Container>
      <Container className="grid items-start gap-x-[7vw] pb-[6vw] pt-[2vw] md:grid-cols-2">
        {isLoading && <p className="font-ui text-sm text-info">Loading the menu...</p>}
        {isError && <p className="font-ui text-sm text-error">Could not load the menu.</p>}
        {data?.sections.length === 0 && <p className="font-ui text-sm text-info">Nothing matches "{debounced}".</p>}
        {data?.sections.map((s) => <MenuSection key={s.section} title={s.section} items={s.items} />)}
      </Container>
    </>
  );
}
