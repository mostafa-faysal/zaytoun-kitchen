import PageHead from "@/components/common/PageHead";
import Container from "@/components/common/Container";
import ApiTester from "@/components/common/ApiTester";

export const metadata = { title: "API | Zaytoun Kitchen (concept demo)" };

export default function ApiDocsPage() {
  return (
    <>
      <PageHead kicker="Developers" title="The API behind this site.">Real Next.js route handlers. Press Try it to call them live.</PageHead>
      <Container className="grid gap-4 pb-[8vw]">
        <ApiTester path="/api/menu" />
        <ApiTester path="/api/menu?q=lamb" />
        <ApiTester method="POST" path="/api/reservations" body={{ name: "Sample Guest", phone: "0100000000", date: "2030-01-01", time: "19:00", guests: 4 }} />
        <ApiTester method="POST" path="/api/reservations" body={{ name: "", phone: "1", date: "bad", time: "03:00", guests: 20 }} />
      </Container>
    </>
  );
}
