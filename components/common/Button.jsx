import Link from "next/link";

const BASE = "btn rounded-none border-0 font-ui text-xs font-normal uppercase tracking-[.2em]";
const VARIANTS = {
  solid: "bg-base-content text-base-100 px-8 hover:bg-primary",
  ghost: "btn-ghost text-base-content hover:text-primary",
  outline: "btn-outline btn-primary px-6",
};

export default function Button({ href, children, variant = "solid", className = "", ...rest }) {
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`;
  if (href) return <Link href={href} className={cls} {...rest}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}
