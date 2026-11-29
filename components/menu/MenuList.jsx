"use client";
import { useMenu } from "@/hooks/useMenu";
import { useMenuStore } from "@/stores/useMenuStore";
import Container from "@/components/common/Container";
import MenuSearch from "./MenuSearch";
import MenuTabs from "./MenuTabs";
import MenuSection from "./MenuSection";

export default function MenuList() {
  const { query, category } = useMenuStore();
  const { data, isLoading, isError } = useMenu(query.trim());
  const sections = data?.sections ?? [];
  const shown = category === "all" ? sections : sections.filter((s) => s.slug === category);
  return (
    <Container className="max-w-5xl">
      <div className="sticky top-[88px] z-20 -mx-[5vw] flex flex-wrap items-center justify-between gap-4 border-b border-base-300 bg-base-100/95 px-[5vw] py-4 backdrop-blur">
        <MenuTabs sections={sections} />
        <MenuSearch />
      </div>
      {isLoading && <p className="py-10 text-info">Loading the menu...</p>}
      {isError && <p className="py-10 text-error">The menu could not load. Please refresh.</p>}
      {data && shown.length === 0 && <p className="py-10 text-info">No dish matches that search.</p>}
      {shown.map((s) => <MenuSection key={s.slug} section={s} />)}
      <p className="mt-10 font-ui text-xs text-info">Prices in EGP. Tell your server about any allergies.</p>
    </Container>
  );
}
