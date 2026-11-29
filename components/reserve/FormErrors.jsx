export default function FormErrors({ error, details }) {
  return (
    <div className="err">
      {error}
      {details && <ul>{details.map((d) => <li key={d}>{d}</li>)}</ul>}
    </div>
  );
}
