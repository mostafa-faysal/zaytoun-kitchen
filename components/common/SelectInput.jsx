export default function SelectInput({ children, ...props }) {
  return <select {...props} className="select w-full border-0 border-b border-info bg-transparent px-0 font-display text-lg normal-case tracking-normal text-base-content focus:border-primary focus:outline-0">{children}</select>;
}
