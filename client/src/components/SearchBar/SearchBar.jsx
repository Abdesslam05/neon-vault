import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ value, onChange, placeholder = 'Search vault...' }) => (
  <div className="flex items-center gap-3 w-full rounded-[24px] px-4 py-3 border border-[#1f1f23] bg-[#0f0f12] shadow-[0_12px_28px_rgba(0,0,0,0.35)]">
    <div className="icon-circle w-10 h-10">
      <Search className="w-4 h-4" />
    </div>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-transparent outline-none w-full text-sm placeholder-white/50"
      placeholder={placeholder}
    />
  </div>
);

export default SearchBar;
