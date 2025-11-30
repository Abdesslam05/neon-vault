import React from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import SearchBar from '../SearchBar/SearchBar';
import useAuth from '../../hooks/useAuth';

const TopBar = ({ query, onSearch }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-4 z-10 flex flex-col gap-4 lg:flex-row lg:items-center">
      <SearchBar value={query} onChange={onSearch} />
      <div className="flex items-center gap-3">
        <button type="button" className="metal-button px-3 py-2 rounded-[18px]">
          <Bell className="w-5 h-5" />
        </button>
        <div className="glass px-4 py-3 rounded-[22px] flex items-center gap-3 border border-[#1f1f23] shadow-[0_12px_28px_rgba(0,0,0,0.35)]">
          <div className="icon-circle w-10 h-10 text-sm font-semibold">
            {user?.name?.[0] || '?'}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs text-white/60">{user?.email}</p>
            <p className="text-sm font-semibold">{user?.name}</p>
          </div>
          <ChevronDown className="w-4 h-4 text-white/60" />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
