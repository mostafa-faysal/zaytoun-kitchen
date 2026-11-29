// Underline-style input used by every form in the site.
export default function TextInput(props) {
  return <input {...props} className="input w-full border-0 border-b border-info bg-transparent px-0 font-display text-lg normal-case tracking-normal text-base-content focus:border-primary focus:outline-0" />;
}
