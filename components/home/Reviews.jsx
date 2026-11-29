import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import ReviewCard from "./ReviewCard";
import { REVIEWS } from "@/lib/menuData";

export default function Reviews() {
  return (
    <section className="bg-base-200 py-20">
      <Container>
        <SectionTitle kicker="Kind words" title="From our guests" />
        <div className="grid gap-6 md:grid-cols-3">{REVIEWS.map((r) => <ReviewCard key={r.name} review={r} />)}</div>
      </Container>
    </section>
  );
}
