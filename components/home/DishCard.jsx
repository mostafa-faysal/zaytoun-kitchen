import Photo from "@/components/common/Photo";

export default function DishCard({ dish }) {
  return (
    <article className="group">
      <div className="overflow-hidden"><Photo name={dish.img} alt={dish.name} className="aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-105" /></div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl">{dish.name}</h3>
        <span className="font-ui text-sm text-primary">EGP {dish.price}</span>
      </div>
      <p className="text-sm text-info">{dish.note}</p>
    </article>
  );
}
