import { HOURS } from "@/lib/menuData";

export default function HoursTable() {
  return (
    <dl className="grid gap-1 font-ui text-sm">
      {HOURS.map(([d, h]) => (
        <div key={d} className="flex justify-between border-b border-base-300 py-2"><dt className="text-info">{d}</dt><dd>{h}</dd></div>
      ))}
    </dl>
  );
}
