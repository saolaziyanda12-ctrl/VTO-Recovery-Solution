import { Search } from "lucide-react";
import { InputHTMLAttributes } from "react";

interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search",
  className = "",
  ...props
}: SearchBarProps) {
  return (
    <label className={`flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm ${className}`}>
      <Search size={18} className="text-gray-400" />
      <input
        {...props}
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border-0 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
      />
    </label>
  );
}
