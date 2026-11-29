import Link from "next/link";

export default function Brand() {
  return (
    <Link href="/" className="pl-[.35em] text-center text-xl tracking-[.3em] md:text-3xl md:tracking-[.35em]">
      ZAYTOUN
      <i className="mt-0.5 hidden font-ui text-[.62rem] not-italic tracking-[.5em] text-primary md:block">KITCHEN · CAIRO</i>
    </Link>
  );
}
