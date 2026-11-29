export default function TimelineItem({ year, title, text }) {
  return (
    <li className="grid gap-2 border-t border-base-300 py-8 md:grid-cols-[8rem_1fr]">
      <span className="font-ui text-sm uppercase tracking-[.2em] text-primary">{year}</span>
      <div><h3 className="mb-1 text-2xl">{title}</h3><p className="text-info">{text}</p></div>
    </li>
  );
}
