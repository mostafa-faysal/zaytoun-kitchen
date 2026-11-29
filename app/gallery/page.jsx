import PageHead from "@/components/common/PageHead";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata = { title: "Gallery | Zaytoun Kitchen" };

export default function GalleryPage() {
  return (<><PageHead kicker="Gallery" title="Food, fire and the room" /><GalleryGrid /></>);
}
