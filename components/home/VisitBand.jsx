import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import MapBlock from "@/components/contact/MapBlock";
import HoursTable from "@/components/contact/HoursTable";

export default function VisitBand() {
  return (
    <Container className="grid gap-10 py-20 md:grid-cols-2">
      <MapBlock />
      <div className="flex flex-col justify-center">
        <h2 className="mb-4 text-4xl">Come hungry</h2>
        <p className="mb-2 text-info">12 Sample Street, Zamalek, Cairo</p>
        <HoursTable />
        <div className="mt-6"><Button href="/reserve">Reserve a table</Button></div>
      </div>
    </Container>
  );
}
