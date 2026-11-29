"use client";
import Field from "@/components/common/Field";
import TextInput from "@/components/common/TextInput";
import SelectInput from "@/components/common/SelectInput";
import Button from "@/components/common/Button";
import ErrorAlert from "@/components/common/ErrorAlert";
import { useCreateReservation } from "@/hooks/useCreateReservation";
import { useReservationStore } from "@/stores/useReservationStore";
import ReservationResult from "./ReservationResult";
import { TIMES } from "@/lib/menuData";

export default function ReservationForm() {
  const { confirmed, clear } = useReservationStore();
  const m = useCreateReservation();

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    m.mutate({ name: f.get("name"), phone: f.get("phone"), date: f.get("date"), time: f.get("time"), guests: Number(f.get("guests")) });
  }

  if (confirmed) return <ReservationResult data={confirmed} onReset={() => { clear(); m.reset(); }} />;
  const err = m.error?.response?.data ?? (m.isError ? { error: "Network error" } : null);
  return (
    <form onSubmit={onSubmit} className="grid gap-6">
      <Field label="Name"><TextInput name="name" required /></Field>
      <Field label="Phone"><TextInput name="phone" required inputMode="tel" /></Field>
      <Field label="Date"><TextInput name="date" type="date" required /></Field>
      <Field label="Time"><SelectInput name="time">{TIMES.map((t) => <option key={t}>{t}</option>)}</SelectInput></Field>
      <Field label="Guests"><SelectInput name="guests" defaultValue="2">{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n}</option>)}</SelectInput></Field>
      {err && <ErrorAlert error={err.error} details={err.details} />}
      <div><Button type="submit" disabled={m.isPending}>{m.isPending ? "Sending..." : "Request a table"}</Button></div>
    </form>
  );
}
