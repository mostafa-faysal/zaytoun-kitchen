export default function TeamMember({ initial, name, role }) {
  return (
    <div>
      <div className="mb-3.5 grid aspect-[4/5] place-items-center bg-gradient-to-br from-base-300 to-base-200 text-7xl italic text-primary">{initial}</div>
      <h3 className="text-2xl">{name}</h3>
      <small className="font-ui text-[.7rem] uppercase tracking-[.2em] text-info">{role}</small>
    </div>
  );
}
