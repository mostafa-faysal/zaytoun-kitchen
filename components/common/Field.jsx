export default function Field({ label, children }) {
  return (
    <label className="grid gap-2 font-ui text-[.7rem] uppercase tracking-[.25em] text-info">
      {label}
      {children}
    </label>
  );
}
