import Link from "next/link";
import DemoBanner from "./DemoBanner";
import FooterColumn from "./FooterColumn";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-[5vw] pb-8 pt-14 font-ui text-sm leading-7 text-info md:grid-cols-4">
        <FooterColumn title="Zaytoun Kitchen">Modern Egyptian cooking over charcoal and wood, in the middle of Zamalek.</FooterColumn>
        <FooterColumn title="Visit">12 Sample Street<br />Zamalek, Cairo<br />+20 000 000 0000</FooterColumn>
        <FooterColumn title="Open">Sat to Thu 12:00 to 00:00<br />Friday 13:00 to 00:30</FooterColumn>
        <FooterColumn title="Explore">
          <Link className="block hover:text-primary" href="/menu">Menu</Link>
          <Link className="block hover:text-primary" href="/events">Private events</Link>
          <Link className="block hover:text-primary" href="/reserve">Reserve a table</Link>
        </FooterColumn>
        <DemoBanner />
      </div>
    </footer>
  );
}
