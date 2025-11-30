import React from 'react';
import { ShieldCheck, TimerReset, Zap } from 'lucide-react';
import { useVault } from '../context/VaultContext';
import useAuth from '../hooks/useAuth';
import fuzzySearch from '../utils/fuzzySearch';
import VaultCard from '../components/VaultCard/VaultCard';

const Stat = ({ label, value, icon: Icon }) => (
  <div className="card">
    <div className="flex items-center gap-3">
      <div className="icon-circle w-12 h-12">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs text-white/60">{label}</p>
        <p className="text-xl font-semibold">{value}</p>
      </div>
    </div>
  </div>
);

const Dashboard = ({ query }) => {
  const { items, notes, getPassword, removeItem } = useVault();
  const { user } = useAuth();
  const filtered = fuzzySearch(items, query, ['name', 'username', 'url', 'category']).slice(0, 3);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white/60">Welcome back</p>
          <h1 className="text-3xl font-bold">Hi {user?.name}</h1>
        </div>
        <div className="pill">{user?.twoFactorEnabled ? '2FA On' : '2FA Off'}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Stat label="Vault items" value={items.length} icon={ShieldCheck} />
        <Stat label="Secure notes" value={notes.length} icon={TimerReset} />
        <Stat label="Trash" value={filtered.length} icon={Zap} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="font-semibold">Recent vault items</p>
          </div>
          {filtered.map((item) => (
            <VaultCard key={item._id} item={item} onReveal={getPassword} onDelete={removeItem} />
          ))}
          {filtered.length === 0 && (
            <p className="text-white/60 text-sm">No passwords yet. Add your first one in Vault.</p>
          )}
        </div>
        <div className="card space-y-3">
          <p className="font-semibold">Secure notes</p>
          {notes.slice(0, 3).map((note) => (
            <div key={note._id} className="glass rounded-[20px] p-3 border border-[#1f1f23]">
              <p className="font-semibold">{note.title}</p>
              <p className="text-xs text-white/60">Updated {new Date(note.updatedAt).toLocaleString()}</p>
            </div>
          ))}
          {notes.length === 0 && <p className="text-white/60 text-sm">No notes saved yet.</p>}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
