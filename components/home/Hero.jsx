import Kicker from "@/components/common/Kicker";
import Button from "@/components/common/Button";
import Container from "@/components/common/Container";
import LeafArch from "./LeafArch";

export default function Hero() {
  return (
    <Container className="grid items-end gap-[5vw] py-[7vw] md:grid-cols-[7fr_5fr]">
      <div>
        <Kicker>Modern Egyptian kitchen · since 2016</Kicker>
        <h1 className="text-[clamp(3.2rem,9vw,8rem)] font-normal italic leading-[1.02]">Fire, bread &amp; <em className="text-primary">olive</em> oil.</h1>
        <p className="my-6 max-w-[34ch] text-info">Grandmother's recipes, cooked over charcoal and wood in a room that smells like Friday lunch. Twelve tables, one open kitchen.</p>
        <Button href="/reserve">Book a table</Button>
        <Button href="/menu" variant="ghost">See the menu →</Button>
      </div>
      <LeafArch />
    </Container>
  );
}
