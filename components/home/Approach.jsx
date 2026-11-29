import Kicker from "@/components/common/Kicker";
import Container from "@/components/common/Container";

export default function Approach() {
  return (
    <Container className="grid gap-[6vw] py-[8vw] md:grid-cols-[5fr_6fr]">
      <div><Kicker>Our approach</Kicker><h2 className="text-[clamp(2.2rem,4.5vw,3.8rem)] leading-none">Few ingredients, cooked properly.</h2></div>
      <div className="space-y-4 text-base-content/80">
        <p>We buy vegetables from two farms in Fayoum and Beheira, lamb from a family in Marsa Matrouh, and fish from the morning market in Alexandria. If it is not in season, it is not on the plate.</p>
        <p>The menu changes with the weather. What stays is the oven in the middle of the room, and the bread that comes out of it every hour.</p>
      </div>
    </Container>
  );
}
