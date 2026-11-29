import PageHead from "@/components/common/PageHead";
import Timeline from "@/components/story/Timeline";
import TeamGrid from "@/components/story/TeamGrid";

export const metadata = { title: "Our story | Zaytoun Kitchen (concept demo)" };

export default function StoryPage() {
  return (
    <>
      <PageHead kicker="About Zaytoun" title="A kitchen that grew out of a family table.">
        Zaytoun means olive. It is the tree that stood in the courtyard where the first recipes were cooked.
      </PageHead>
      <Timeline />
      <TeamGrid />
    </>
  );
}
