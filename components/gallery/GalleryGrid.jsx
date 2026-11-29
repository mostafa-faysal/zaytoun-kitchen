import Photo from "@/components/common/Photo";
import Container from "@/components/common/Container";
import { GALLERY } from "@/lib/menuData";

export default function GalleryGrid() {
  return (
    <Container>
      <div className="columns-2 gap-3 md:columns-3">
        {GALLERY.map((n) => <Photo key={n} name={n} alt="" className="mb-3 w-full break-inside-avoid" />)}
      </div>
    </Container>
  );
}
