import Link from "next/link";

export default function Brand() {
  return (
    <Link href="/" className="pl-[.35em] text-center text-3xl tracking-[.35em]">
      ZAYTOUN
      <i className="mt-0.5 block font-ui text-[.62rem] not-italic tracking-[.5em] text-primary">KITCHEN · CAIRO</i>
    </Link>
  );
}
