function FactHeading({ children }) {
  return <h3 className="mb-1.5 mt-6 text-xl italic text-primary">{children}</h3>;
}

export default function VisitFacts() {
  return (
    <div className="text-base-content/80">
      <FactHeading>Hours</FactHeading>
      <table className="w-full font-ui text-[.95rem]"><tbody>
        <tr className="border-b border-base-300"><td className="py-2">Saturday to Thursday</td><td className="py-2 text-right text-info">12:00 to 00:00</td></tr>
        <tr className="border-b border-base-300"><td className="py-2">Friday</td><td className="py-2 text-right text-info">13:00 to 00:00</td></tr>
      </tbody></table>
      <FactHeading>Address</FactHeading>
      <p>12 Sample Street, Zamalek, Cairo.<br />Valet parking at the door.</p>
      <FactHeading>Groups</FactHeading>
      <p>For parties over eight, call us and we will set a long table.</p>
    </div>
  );
}
