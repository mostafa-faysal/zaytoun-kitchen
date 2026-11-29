import Container from "@/components/common/Container";
import Kicker from "@/components/common/Kicker";

export default function Intro() {
  return (
    <Container className="max-w-3xl py-20 text-center">
      <Kicker>The original room</Kicker>
      <p className="text-2xl leading-relaxed md:text-3xl">Zaytoun is a neighbourhood restaurant for slow lunches and long dinners. A charcoal grill, a clay oven and a menu that follows the season, with the dishes our grandmothers made and a few we invented.</p>
    </Container>
  );
}
