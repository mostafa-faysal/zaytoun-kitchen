// One place for every photo. Files live in /public/img.
export default function Photo({ name, alt = "", className = "", eager = false }) {
  return <img src={`/img/${name}.jpg`} alt={alt} loading={eager ? "eager" : "lazy"} className={`object-cover ${className}`} />;
}
