import { TIMELINE } from "@/lib/menuData";
import TimelineItem from "./TimelineItem";

export default function Timeline() {
  return <section className="mx-auto max-w-4xl px-[5vw] pb-[6vw] pt-[2vw]">{TIMELINE.map((t) => <TimelineItem key={t.year} {...t} />)}</section>;
}
