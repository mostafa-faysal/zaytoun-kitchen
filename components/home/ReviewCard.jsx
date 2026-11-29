export default function ReviewCard({ review }) {
  return (
    <figure className="border border-base-300 bg-base-100 p-7">
      <div className="mb-3 text-primary" aria-label="5 stars">★★★★★</div>
      <blockquote className="mb-5 text-lg leading-relaxed">“{review.text}”</blockquote>
      <figcaption className="font-ui text-xs uppercase tracking-[.2em] text-info">{review.name} · {review.where}</figcaption>
    </figure>
  );
}
