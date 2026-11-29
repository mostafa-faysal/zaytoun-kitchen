import FaqItem from "./FaqItem";
import { FAQ } from "@/lib/menuData";

export default function Faq() {
  return <div className="border-t border-base-300">{FAQ.map((f) => <FaqItem key={f.q} {...f} />)}</div>;
}
