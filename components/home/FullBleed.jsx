import Photo from "@/components/common/Photo";

export default function FullBleed({ name, caption }) {
  return (
    <figure className="relative">
      <Photo name={name} alt={caption} className="h-[520px] w-full" />
      <figcaption className="absolute bottom-5 left-[5vw] bg-base-100 px-4 py-2 font-ui text-xs uppercase tracking-[.2em]">{caption}</figcaption>
    </figure>
  );
}
