import Photo from "@/components/common/Photo";
import Kicker from "@/components/common/Kicker";
import Button from "@/components/common/Button";

export default function ChefSplit() {
  return (
    <section className="grid bg-base-200 md:grid-cols-2">
      <div className="flex flex-col justify-center px-[6vw] py-16">
        <Kicker>Chef Karim Saleh</Kicker>
        <h2 className="mb-4 text-4xl md:text-5xl">Fire, bread and patience</h2>
        <p className="mb-6 max-w-[48ch] text-info">Karim grew up cooking beside his grandmother in Alexandria. He opened Zaytoun with one rule: cook what you would serve at home, and do it over real fire. Today his team still lights the charcoal at ten every morning.</p>
        <div><Button href="/about" variant="outline">Our story</Button></div>
      </div>
      <Photo name="chef" alt="Chef at the grill" className="h-[460px] w-full md:h-full" />
    </section>
  );
}
