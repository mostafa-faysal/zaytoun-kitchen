import Brand from "./Brand";
import NavLinks from "./NavLinks";
import TopStrip from "./TopStrip";
import MobileMenu from "./MobileMenu";
import Button from "@/components/common/Button";

export default function Header() {
  return (
    <>
      <TopStrip />
      <header className="sticky top-0 z-30 border-b border-base-300 bg-base-100/95 backdrop-blur">
        <div className="relative flex items-center justify-between gap-2 px-[5vw] py-2 md:grid md:grid-cols-[1fr_auto_1fr] md:py-4">
          <div className="order-2 hidden md:order-1 md:block"><NavLinks /></div>
          <div className="order-1 md:order-2"><Brand /></div>
          <div className="order-3 flex items-center gap-1 md:justify-self-end">
            <Button href="/reserve" variant="solid" className="btn-sm px-4 tracking-[.12em] md:btn-md md:px-8 md:tracking-[.2em]"><span className="md:hidden">Reserve</span><span className="hidden md:inline">Reserve a table</span></Button>
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
