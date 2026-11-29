import Link from "next/link";
import Photo from "@/components/common/Photo";
import SectionTitle from "@/components/common/SectionTitle";
import Container from "@/components/common/Container";

const PICKS = ["room", "fire", "baklava3", "mezze", "chops", "terrace"];

export default function GalleryStrip() {
  return (
    <Container className="py-20">
      <SectionTitle kicker="Gallery" title="A look inside" />
      <div className="grid grid-cols-2 gap-2 md:grid-cols-6">
        {PICKS.map((n) => <Photo key={n} name={n} alt="" className="aspect-square w-full" />)}
      </div>
      <p className="mt-6 text-center font-ui text-xs uppercase tracking-[.2em]"><Link href="/gallery" className="border-b border-primary pb-0.5">See more photos</Link></p>
    </Container>
  );
}
