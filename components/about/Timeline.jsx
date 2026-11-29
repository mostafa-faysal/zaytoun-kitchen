import Container from "@/components/common/Container";
import TimelineItem from "./TimelineItem";
import { TIMELINE } from "@/lib/menuData";

export default function Timeline() {
  return <Container className="max-w-4xl"><ul>{TIMELINE.map((t) => <TimelineItem key={t.year} {...t} />)}</ul></Container>;
}
