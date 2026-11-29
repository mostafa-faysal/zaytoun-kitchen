import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import FullBleed from "@/components/home/FullBleed";
import SignatureDishes from "@/components/home/SignatureDishes";
import ChefSplit from "@/components/home/ChefSplit";
import GalleryStrip from "@/components/home/GalleryStrip";
import Reviews from "@/components/home/Reviews";
import VisitBand from "@/components/home/VisitBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <FullBleed name="mezze" caption="Mezze board for two" />
      <SignatureDishes />
      <ChefSplit />
      <GalleryStrip />
      <Reviews />
      <VisitBand />
    </>
  );
}
