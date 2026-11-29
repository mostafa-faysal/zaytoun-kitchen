import Photo from "@/components/common/Photo";

export default function MenuItem({ item }) {
  return (
    <li className="flex gap-5 border-b border-base-300 py-5">
      <Photo name={item.img} alt={item.name} className="h-24 w-24 shrink-0 md:h-28 md:w-28" />
      <div className="flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="text-xl">{item.name}</h3>
          <span className="mb-1 flex-1 border-b border-dotted border-base-300" />
          <span className="font-ui text-sm text-primary">{item.price}</span>
        </div>
        <p className="text-sm text-info">{item.note}</p>
        {item.signature && <span className="mt-2 inline-block font-ui text-[.65rem] uppercase tracking-[.2em] text-secondary">Signature</span>}
      </div>
    </li>
  );
}
