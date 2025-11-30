import React, { useState } from 'react';
import AddPasswordForm from '../components/AddPasswordForm/AddPasswordForm';
import VaultCard from '../components/VaultCard/VaultCard';
import Modal from '../components/Modal/Modal';
import { useVault } from '../context/VaultContext';
import useAuth from '../hooks/useAuth';
import fuzzySearch from '../utils/fuzzySearch';

const Vault = ({ query }) => {
  const { items, addItem, getPassword, removeItem } = useVault();
  const { user } = useAuth();
  const [view, setView] = useState(null);

  const filtered = fuzzySearch(items, query, ['name', 'username', 'url', 'category']);

  const openModal = (item, password) => {
    setView({ item, password });
  };

  return (
    <div className="space-y-4">
      <AddPasswordForm onSubmit={addItem} categories={user?.categories} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((item) => (
          <VaultCard
            key={item._id}
            item={item}
            onReveal={getPassword}
            onDelete={removeItem}
            onView={openModal}
          />
        ))}
        {filtered.length === 0 && <p className="text-white/60">No passwords found.</p>}
      </div>

      <Modal open={Boolean(view)} onClose={() => setView(null)} title={view?.item?.name}>
        {view && (
          <div className="space-y-3">
            <p className="text-sm text-white/70">Username: {view.item.username}</p>
            <div className="glass px-3 py-2 rounded-[18px] border border-[#1f1f23]">{view.password}</div>
            <a href={view.item.url} className="btn-primary rounded-[14px]" target="_blank" rel="noreferrer">
              Open site
            </a>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Vault;
