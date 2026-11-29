import Button from "@/components/common/Button";

export default function ReservationResult({ data, onReset }) {
  return (
    <div className="border border-secondary p-7">
      <h3 className="mb-2 text-3xl text-secondary">Table requested.</h3>
      <p>{data.name}, {data.guests} guest{data.guests > 1 ? "s" : ""}, {data.date} at {data.time}.</p>
      <p>Your code: <b className="text-primary">{data.code}</b> (look it up at <code className="font-ui text-sm">/api/reservations?code={data.code}</code>)</p>
      <p className="mb-4 font-ui text-xs text-info">Concept demo: stored in server memory only, nobody is expecting you.</p>
      <Button variant="outline" onClick={onReset}>Make another</Button>
    </div>
  );
}
