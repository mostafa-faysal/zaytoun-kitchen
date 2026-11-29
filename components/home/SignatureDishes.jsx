import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Button from "@/components/common/Button";
import DishCard from "./DishCard";
import { SIGNATURE } from "@/lib/menuData";

export default function SignatureDishes() {
  return (
    <Container className="py-20">
      <SectionTitle kicker="Signatures" title="What people come back for">The dishes that stay on the menu all year.</SectionTitle>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {SIGNATURE.map((d) => <DishCard key={d.id} dish={d} />)}
      </div>
      <div className="mt-12 text-center"><Button href="/menu" variant="outline">View the full menu</Button></div>
    </Container>
  );
}
