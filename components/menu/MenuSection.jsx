import MenuItem from "./MenuItem";

export default function MenuSection({ title, items }) {
  return (
    <div>
      <h2 className="border-b border-primary pb-2.5 pt-10 font-ui text-[.78rem] font-normal uppercase tracking-[.3em] text-primary">{title}</h2>
      {items.map((i) => <MenuItem key={i.id} {...i} />)}
    </div>
  );
}
