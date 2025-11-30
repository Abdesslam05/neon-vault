import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  KeyRound,
  FolderTree,
  StickyNote,
  ShieldCheck,
  Settings,
  Database,
  Trash2,
  LogOut,
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/vault', label: 'Vault', icon: KeyRound },
  { to: '/categories', label: 'Categories', icon: FolderTree },
  { to: '/notes', label: 'Notes', icon: StickyNote },
  { to: '/tools', label: 'Security Tools', icon: ShieldCheck },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/backups', label: 'Backups', icon: Database },
  { to: '/trash', label: 'Trash', icon: Trash2 },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  return (
    <aside className="glass fixed left-4 top-4 bottom-4 w-64 rounded-[28px] p-5 hidden lg:flex flex-col gap-4 nav-shell">
      <div className="flex items-center gap-3">
        <div className="icon-circle">
          <KeyRound className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs text-white/60">Neon Vault</p>
          <p className="font-semibold">{user?.name || 'Guest'}</p>
        </div>
      </div>
      <nav className="flex-1 space-y-2">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-pill ${isActive ? 'border-white/10 shadow-[0_12px_28px_rgba(0,0,0,0.55)]' : 'text-white/80'}`
              }
            >
              <div className="icon-circle w-10 h-10">
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
      <button
        type="button"
        onClick={() => {
          logout();
          navigate('/login');
        }}
        className="metal-button w-full justify-center"
      >
        <LogOut className="w-4 h-4" />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
