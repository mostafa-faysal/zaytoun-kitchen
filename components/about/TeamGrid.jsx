import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import TeamMember from "./TeamMember";
import { TEAM } from "@/lib/menuData";

export default function TeamGrid() {
  return (
    <Container className="py-20">
      <SectionTitle kicker="The kitchen" title="Who cooks for you" />
      <div className="grid gap-8 md:grid-cols-3">{TEAM.map((m) => <TeamMember key={m.name} member={m} />)}</div>
    </Container>
  );
}
