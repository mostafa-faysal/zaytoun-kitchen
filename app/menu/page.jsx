import PageHead from "@/components/common/PageHead";
import MenuList from "@/components/menu/MenuList";

export const metadata = { title: "Menu | Zaytoun Kitchen" };

export default function MenuPage() {
  return (
    <>
      <PageHead kicker="Lunch and dinner" title="The menu">Served all day. The menu changes with the month, so some dishes come and go.</PageHead>
      <MenuList />
    </>
  );
}
