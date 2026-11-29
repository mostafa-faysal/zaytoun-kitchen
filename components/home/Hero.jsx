import Photo from "@/components/common/Photo";
import Button from "@/components/common/Button";

export default function Hero() {
  return (
    <section className="relative h-[640px] w-full overflow-hidden bg-neutral">
      <Photo name="hero" eager alt="Dining room at Zaytoun Kitchen" className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />
      <div className="relative z-10 flex h-full flex-col items-center justify-end px-[5vw] pb-16 text-center text-white">
        <span className="mb-3 font-ui text-xs uppercase tracking-[.4em]">Zamalek · Cairo</span>
        <h1 className="max-w-3xl text-5xl font-normal leading-[1.05] md:text-7xl">Egyptian food, cooked over fire.</h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/reserve" className="!bg-white !text-neutral hover:!bg-primary hover:!text-white">Reserve a table</Button>
          <Button href="/menu" variant="outline" className="!border-white !text-white hover:!bg-white hover:!text-neutral">See the menu</Button>
        </div>
      </div>
    </section>
  );
}
