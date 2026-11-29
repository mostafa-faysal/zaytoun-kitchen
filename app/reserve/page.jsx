import PageHead from "@/components/common/PageHead";
import Container from "@/components/common/Container";
import ReservationForm from "@/components/reserve/ReservationForm";
import VisitFacts from "@/components/reserve/VisitFacts";

export const metadata = { title: "Visit | Zaytoun Kitchen (concept demo)" };

export default function ReservePage() {
  return (
    <>
      <PageHead kicker="Visit & reserve" title="Come hungry." />
      <Container className="grid gap-[7vw] pb-[8vw] pt-[2vw] md:grid-cols-[6fr_5fr]"><ReservationForm /><VisitFacts /></Container>
    </>
  );
}
