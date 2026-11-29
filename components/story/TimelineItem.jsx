export default function TimelineItem({ year, title, text }) {
  return (
    <div className="grid grid-cols-[70px_1fr] gap-4 border-t border-base-300 py-8 md:grid-cols-[110px_1fr] md:gap-8">
      <b className="text-4xl font-normal italic text-primary">{year}</b>
      <div><h3 className="mb-2 text-2xl">{title}</h3><p className="text-base-content/80">{text}</p></div>
    </div>
  );
}
