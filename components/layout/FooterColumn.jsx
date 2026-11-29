export default function FooterColumn({ title, children }) {
  return (
    <div>
      <h4 className="mb-2.5 text-[.72rem] font-normal uppercase tracking-[.2em] text-base-content">{title}</h4>
      {children}
    </div>
  );
}
