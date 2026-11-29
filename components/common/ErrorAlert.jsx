export default function ErrorAlert({ error, details }) {
  return (
    <div role="alert" className="alert alert-error alert-outline rounded-none font-ui text-sm">
      <div>{error}{details && <ul className="ml-4 mt-1 list-disc">{details.map((d) => <li key={d}>{d}</li>)}</ul>}</div>
    </div>
  );
}
