import MenuItem from "./MenuItem";

export default function MenuSection({ section }) {
  return (
    <section id={section.slug} className="scroll-mt-32">
      <h2 className="mb-2 mt-12 text-4xl italic">{section.section}</h2>
      <ul>{section.items.map((i) => <MenuItem key={i.id} item={i} />)}</ul>
    </section>
  );
}
