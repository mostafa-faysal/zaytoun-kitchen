export default function DishCard({ index, tag, name, note, price }) {
  return (
    <article className="card rounded-none bg-base-100 p-8">
      <small className="font-ui text-[.7rem] tracking-[.25em] text-secondary">{String(index).padStart(2, "0")} · {tag}</small>
      <h3 className="my-2.5 text-3xl leading-tight">{name}</h3>
      <p className="text-[.95rem] text-info">{note}</p>
      <b className="mt-3.5 block font-normal text-primary">EGP {price}</b>
    </article>
  );
}
