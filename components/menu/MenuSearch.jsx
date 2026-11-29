import TextInput from "@/components/common/TextInput";

export default function MenuSearch({ value, onChange }) {
  return (
    <div className="max-w-lg">
      <TextInput placeholder="Search the menu (calls /api/menu?q=...)" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
