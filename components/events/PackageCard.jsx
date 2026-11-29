import Photo from "@/components/common/Photo";
import Button from "@/components/common/Button";

export default function PackageCard({ pack }) {
  return (
    <article className="flex flex-col border border-base-300 bg-base-100">
      <Photo name={pack.img} alt={pack.name} className="aspect-[4/3] w-full" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl">{pack.name}</h3>
        <p className="mb-3 font-ui text-sm text-primary">{pack.price}</p>
        <p className="mb-5 flex-1 text-info">{pack.text}</p>
        <div><Button href="/reserve" variant="outline">Enquire</Button></div>
      </div>
    </article>
  );
}
