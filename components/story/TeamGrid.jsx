import { TEAM } from "@/lib/menuData";
import Container from "@/components/common/Container";
import Kicker from "@/components/common/Kicker";
import TeamMember from "./TeamMember";

export default function TeamGrid() {
  return (
    <Container className="pb-[8vw]">
      <Kicker>The people (fictional)</Kicker>
      <div className="grid gap-8 md:grid-cols-3">{TEAM.map((p) => <TeamMember key={p.name} {...p} />)}</div>
    </Container>
  );
}
