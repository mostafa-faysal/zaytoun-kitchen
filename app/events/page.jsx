import PageHead from "@/components/common/PageHead";
import PackageList from "@/components/events/PackageList";

export const metadata = { title: "Private events | Zaytoun Kitchen" };

export default function EventsPage() {
  return (<><PageHead kicker="Private dining" title="Celebrate with us">Birthdays, family lunches and company dinners. Pick a package, we will plan the rest with you.</PageHead><PackageList /></>);
}
