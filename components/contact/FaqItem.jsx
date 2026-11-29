export default function FaqItem({ q, a }) {
  return (
    <div className="collapse collapse-plus rounded-none border-b border-base-300">
      <input type="checkbox" aria-label={q} />
      <div className="collapse-title text-xl">{q}</div>
      <div className="collapse-content text-info"><p>{a}</p></div>
    </div>
  );
}
