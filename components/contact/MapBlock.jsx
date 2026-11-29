// Stylised map placeholder (no third-party map script on a demo).
export default function MapBlock() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden border border-base-300 bg-base-200">
      <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(#d9cbb0 1px,transparent 1px),linear-gradient(90deg,#d9cbb0 1px,transparent 1px)", backgroundSize: "48px 48px" }} />
      <div className="absolute left-[-5%] top-[55%] h-3 w-[110%] -rotate-6 bg-base-300" />
      <div className="absolute left-[40%] top-[-5%] h-[110%] w-3 rotate-12 bg-base-300" />
      <div className="absolute left-[46%] top-[40%] flex flex-col items-center">
        <span className="h-6 w-6 rounded-full border-4 border-base-100 bg-primary shadow" />
        <span className="mt-2 bg-base-100 px-3 py-1 font-ui text-xs uppercase tracking-[.2em]">Zaytoun</span>
      </div>
    </div>
  );
}
