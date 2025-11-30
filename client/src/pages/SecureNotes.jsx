import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import SecureNoteEditor from '../components/SecureNoteEditor/SecureNoteEditor';
import { useVault } from '../context/VaultContext';
import fuzzySearch from '../utils/fuzzySearch';
import Modal from '../components/Modal/Modal';
import useAuth from '../hooks/useAuth';
import * as noteService from '../services/notes';

const SecureNotes = ({ query }) => {
  const { notes, createNote, deleteNote, restoreNote } = useVault();
  const { token } = useAuth();
  const [view, setView] = useState(null);
  const [content, setContent] = useState('');
  const filtered = fuzzySearch(notes, query, ['title', 'tags']);

  const openNote = async (note) => {
    const decrypted = await noteService.content(note._id, token);
    setContent(decrypted);
    setView(note);
  };

  return (
    <div className="space-y-4">
      <SecureNoteEditor onSave={createNote} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((note) => (
          <div
            key={note._id}
            className="card cursor-pointer"
            onClick={() => openNote(note)}
          >
            <p className="font-semibold">{note.title}</p>
            <p className="text-xs text-white/60">
              Updated {new Date(note.updatedAt).toLocaleString()}
            </p>
            <div className="flex gap-2 mt-2">
              <button
                type="button"
                className="metal-button text-xs px-3 py-2 rounded-[14px]"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteNote(note._id);
                }}
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
              {note.isDeleted && (
                <button
                  type="button"
                  className="metal-button text-xs px-3 py-2 rounded-[14px]"
                  onClick={(e) => {
                    e.stopPropagation();
                    restoreNote(note._id);
                  }}
                >
                  Restore
                </button>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-white/60">No notes yet.</p>}
      </div>

      <Modal open={Boolean(view)} onClose={() => setView(null)} title={view?.title}>
        <p className="text-sm text-white/80 whitespace-pre-wrap">{content}</p>
      </Modal>
    </div>
  );
};

export default SecureNotes;
