import Brand from "./Brand";
import NavLinks from "./NavLinks";
import TopStrip from "./TopStrip";
import Button from "@/components/common/Button";

export default function Header() {
  return (
    <>
      <TopStrip />
      <header className="sticky top-0 z-30 grid grid-cols-1 items-center justify-items-center gap-3 border-b border-base-300 bg-base-100/95 px-[5vw] py-4 backdrop-blur md:grid-cols-[1fr_auto_1fr] md:justify-items-stretch">
        <div className="order-2 md:order-1"><NavLinks /></div>
        <div className="order-1 md:order-2"><Brand /></div>
        <div className="order-3 md:justify-self-end"><Button href="/reserve" variant="solid">Reserve a table</Button></div>
      </header>
    </>
  );
}
