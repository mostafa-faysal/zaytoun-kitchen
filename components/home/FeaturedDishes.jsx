import { MENU, FEATURED_IDS } from "@/lib/menuData";
import Container from "@/components/common/Container";
import Kicker from "@/components/common/Kicker";
import DishCard from "./DishCard";

export default function FeaturedDishes() {
  const all = MENU.flatMap((s) => s.items.map((i) => ({ ...i, tag: s.section.toUpperCase() })));
  const picks = FEATURED_IDS.map((id) => all.find((i) => i.id === id));
  return (
    <Container className="pb-[8vw]">
      <Kicker>From the grill</Kicker>
      <div className="grid gap-px border border-base-300 bg-base-300 md:grid-cols-3">
        {picks.map((d, i) => <DishCard key={d.id} index={i + 1} tag={d.tag} name={d.name} note={d.note} price={d.price} />)}
      </div>
    </Container>
  );
}
