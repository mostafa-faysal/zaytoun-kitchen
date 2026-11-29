const ITEMS = ["Charcoal grill", "Baladi bread baked hourly", "Local farms only", "Open daily until midnight"];

export default function Band() {
  return (
    <div className="flex flex-wrap justify-between gap-3 border-y border-base-300 px-[5vw] py-5 font-ui text-xs uppercase tracking-[.2em] text-info">
      {ITEMS.map((t) => <span key={t}>{t}</span>)}
    </div>
  );
}
