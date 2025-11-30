import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useAuthContext } from './AuthContext';
import * as vaultService from '../services/vault';
import * as noteService from '../services/notes';

const VaultContext = createContext();

export const VaultProvider = ({ children }) => {
  const { token } = useAuthContext();
  const [items, setItems] = useState([]);
  const [trash, setTrash] = useState([]);
  const [notes, setNotes] = useState([]);
  const [noteTrash, setNoteTrash] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      refreshAll();
    } else {
      setItems([]);
      setNotes([]);
      setTrash([]);
      setNoteTrash([]);
    }
  }, [token]);

  const refreshAll = async () => {
    setLoading(true);
    try {
      const [vaultRes, noteRes, trashRes, noteTrashRes] = await Promise.all([
        vaultService.list(token),
        noteService.list(token),
        vaultService.trash(token),
        noteService.trash(token),
      ]);
      setItems(vaultRes);
      setNotes(noteRes);
      setTrash(trashRes);
      setNoteTrash(noteTrashRes);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (payload) => {
    const created = await vaultService.create(payload, token);
    setItems((prev) => [created, ...prev]);
    return created;
  };

  const updateItem = async (id, payload) => {
    const updated = await vaultService.update(id, payload, token);
    setItems((prev) => prev.map((item) => (item._id === id ? updated : item)));
    return updated;
  };

  const removeItem = async (id) => {
    await vaultService.softDelete(id, token);
    setItems((prev) => prev.filter((item) => item._id !== id));
    setTrash(await vaultService.trash(token));
  };

  const restoreItem = async (id) => {
    const restored = await vaultService.restore(id, token);
    setTrash((prev) => prev.filter((item) => item._id !== id));
    setItems((prev) => [restored, ...prev]);
    return restored;
  };

  const getPassword = (id) => vaultService.reveal(id, token);

  const createNote = async (payload) => {
    const created = await noteService.create(payload, token);
    setNotes((prev) => [created, ...prev]);
    return created;
  };

  const updateNote = async (id, payload) => {
    const updated = await noteService.update(id, payload, token);
    setNotes((prev) => prev.map((note) => (note._id === id ? updated : note)));
    return updated;
  };

  const deleteNote = async (id) => {
    await noteService.softDelete(id, token);
    setNotes((prev) => prev.filter((note) => note._id !== id));
    setNoteTrash(await noteService.trash(token));
  };

  const restoreNote = async (id) => {
    const restored = await noteService.restore(id, token);
    setNotes((prev) => [restored, ...prev]);
    setNoteTrash((prev) => prev.filter((note) => note._id !== id));
    return restored;
  };

  const value = useMemo(
    () => ({
      items,
      trash,
      notes,
      loading,
      refreshAll,
      addItem,
      updateItem,
      removeItem,
      restoreItem,
      getPassword,
      createNote,
      updateNote,
      deleteNote,
      restoreNote,
      noteTrash,
    }),
    [items, trash, notes, noteTrash, loading],
  );

  return <VaultContext.Provider value={value}>{children}</VaultContext.Provider>;
};

export const useVault = () => useContext(VaultContext);
