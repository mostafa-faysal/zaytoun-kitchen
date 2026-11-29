import Kicker from "./Kicker";

export default function SectionTitle({ kicker, title, children, center = true }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      {kicker && <Kicker>{kicker}</Kicker>}
      <h2 className="mt-2 text-4xl leading-tight md:text-5xl">{title}</h2>
      {children && <p className={`mt-4 max-w-2xl text-info ${center ? "mx-auto" : ""}`}>{children}</p>}
    </div>
  );
}
