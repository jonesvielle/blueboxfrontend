import React from "react";
import { FaSearch } from "react-icons/fa";
import { IoHomeSharp, IoSearch } from "react-icons/io5";

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const TextInput: React.FC<TextInputProps> = ({
  value,
  onChange,
  placeholder = "Search...",
}) => {
  return (
    <div className="relative border-1 border-grayneutral w-full max-w-md bg-darksecondary  px-3 py-3 rounded-md flex flex-row gap-2">
      <IoSearch className=" h-5 w-5 text-grayneutral" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full  shadow-sm focus:outline-none focus:ring-0 focus:transparent text-sm color-grayneutral"
      />
    </div>
  );
};

export default TextInput;
