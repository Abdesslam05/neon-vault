import React from 'react';
import { Trash2, RefreshCw } from 'lucide-react';
import { useVault } from '../context/VaultContext';
import { formatDate } from '../utils/format';
import * as vaultService from '../services/vault';
import * as noteService from '../services/notes';
import useAuth from '../hooks/useAuth';

const Trash = () => {
  const { trash, noteTrash, restoreItem, restoreNote, refreshAll } = useVault();
  const { token } = useAuth();

  const hardDelete = async (id) => {
    await vaultService.hardDelete(id, token);
    refreshAll();
  };

  const hardDeleteNote = async (id) => {
    await noteService.hardDelete(id, token);
    refreshAll();
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Trash (auto purges in 30 days)</p>
        <button className="metal-button text-sm rounded-[14px]" type="button" onClick={refreshAll}>
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {trash.map((item) => (
          <div key={item._id} className="card space-y-2">
            <p className="font-semibold">{item.name}</p>
            <p className="text-xs text-white/60">Deleted {formatDate(item.deletedAt)}</p>
            <div className="flex gap-2">
              <button type="button" className="btn-primary rounded-[14px]" onClick={() => restoreItem(item._id)}>
                Restore
              </button>
              <button type="button" className="metal-button rounded-[14px]" onClick={() => hardDelete(item._id)}>
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        ))}
        {trash.length === 0 && <p className="text-white/60">Trash is empty.</p>}
      </div>

      <p className="font-semibold mt-6">Secure notes trash</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {noteTrash.map((note) => (
          <div key={note._id} className="card space-y-2">
            <p className="font-semibold">{note.title}</p>
            <p className="text-xs text-white/60">Deleted {formatDate(note.deletedAt)}</p>
            <div className="flex gap-2">
              <button type="button" className="btn-primary rounded-[14px]" onClick={() => restoreNote(note._id)}>
                Restore
              </button>
              <button type="button" className="metal-button rounded-[14px]" onClick={() => hardDeleteNote(note._id)}>
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        ))}
        {noteTrash.length === 0 && <p className="text-white/60">No deleted notes.</p>}
      </div>
    </div>
  );
};

export default Trash;
