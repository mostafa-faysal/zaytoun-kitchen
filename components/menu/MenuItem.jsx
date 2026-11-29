export default function MenuItem({ name, note, price }) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-x-5 border-b border-base-300 py-4">
      <h3 className="text-[1.35rem] leading-tight">{name}</h3>
      <span className="text-primary">{price}</span>
      <p className="col-start-1 text-[.92rem] leading-snug text-info">{note}</p>
    </div>
  );
}
