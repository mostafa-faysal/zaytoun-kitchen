import PageHead from "@/components/common/PageHead";
import Timeline from "@/components/about/Timeline";
import TeamGrid from "@/components/about/TeamGrid";

export const metadata = { title: "About | Zaytoun Kitchen" };

export default function AboutPage() {
  return (<><PageHead kicker="Since 2016" title="Our story">One clay oven, twelve tables and a lot of charcoal.</PageHead><Timeline /><TeamGrid /></>);
}
