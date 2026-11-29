import Link from "next/link";
import DemoBanner from "./DemoBanner";
import FooterColumn from "./FooterColumn";

export default function Footer() {
  return (
    <footer className="mx-auto grid max-w-7xl gap-8 border-t border-base-300 px-[5vw] pb-8 pt-12 font-ui text-sm leading-7 text-info md:grid-cols-[2fr_1fr_1fr]">
      <FooterColumn title="Zaytoun Kitchen">Modern Egyptian cooking over charcoal and wood.<br /><Link className="underline hover:text-primary" href="/api-docs">API playground</Link></FooterColumn>
      <FooterColumn title="Find us">12 Sample Street<br />Zamalek, Cairo<br />+20 000 000 0000</FooterColumn>
      <FooterColumn title="Open">Daily 12:00 to 00:00<br />Fridays from 13:00</FooterColumn>
      <DemoBanner />
    </footer>
  );
}
