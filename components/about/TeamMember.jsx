import Photo from "@/components/common/Photo";

export default function TeamMember({ member }) {
  return (
    <div>
      <Photo name={member.img} alt={member.name} className="mb-4 aspect-[4/5] w-full" />
      <h3 className="text-2xl">{member.name}</h3>
      <p className="font-ui text-xs uppercase tracking-[.2em] text-info">{member.role}</p>
    </div>
  );
}
