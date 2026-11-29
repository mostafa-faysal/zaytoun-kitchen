import PageHead from "@/components/common/PageHead";
import Container from "@/components/common/Container";
import MenuList from "@/components/menu/MenuList";

export const metadata = { title: "Menu | Zaytoun Kitchen (concept demo)" };

export default function MenuPage() {
  return (
    <>
      <PageHead kicker="Autumn menu" title="What we are cooking.">
        Prices in Egyptian pounds. Dishes are for sharing; order a few and let them arrive when they are ready.
      </PageHead>
      <MenuList />
      <Container className="pb-[6vw] font-ui text-sm text-info">Please tell us about allergies before ordering. Demo menu, fictional prices.</Container>
    </>
  );
}
