import Container from "@/components/common/Container";
import PackageCard from "./PackageCard";
import { PACKAGES } from "@/lib/menuData";

export default function PackageList() {
  return (
    <Container>
      <div className="grid gap-6 md:grid-cols-3">{PACKAGES.map((p) => <PackageCard key={p.name} pack={p} />)}</div>
    </Container>
  );
}
