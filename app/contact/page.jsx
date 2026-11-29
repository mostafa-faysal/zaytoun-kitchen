import PageHead from "@/components/common/PageHead";
import Container from "@/components/common/Container";
import MapBlock from "@/components/contact/MapBlock";
import HoursTable from "@/components/contact/HoursTable";
import Faq from "@/components/contact/Faq";

export const metadata = { title: "Contact | Zaytoun Kitchen" };

export default function ContactPage() {
  return (
    <>
      <PageHead kicker="Find us" title="Visit Zaytoun" />
      <Container className="grid gap-10 md:grid-cols-2">
        <MapBlock />
        <div>
          <p className="mb-1">12 Sample Street, Zamalek, Cairo</p>
          <p className="mb-6 text-info">+20 000 000 0000 · hello@zaytoun.example</p>
          <HoursTable />
        </div>
      </Container>
      <Container className="max-w-3xl pt-20"><h2 className="mb-6 text-3xl">Good to know</h2><Faq /></Container>
    </>
  );
}
