import React, { useState } from 'react';
import useAuth from '../hooks/useAuth';
import * as settingsService from '../services/settings';

const Categories = () => {
  const { user, token, setUser } = useAuth();
  const [name, setName] = useState('');

  const addCategory = async (e) => {
    e.preventDefault();
    if (!name) return;
    const categories = [...(user?.categories || []), name];
    const updated = await settingsService.updateSettings({ categories }, token);
    setUser({ ...user, categories: updated.categories });
    setName('');
  };

  return (
    <div className="space-y-3">
      <div className="card">
        <p className="font-semibold mb-3">Categories</p>
        <div className="flex flex-wrap gap-2">
          {(user?.categories || []).map((cat) => (
            <span key={cat} className="pill bg-white/5">
              {cat}
            </span>
          ))}
        </div>
      </div>
      <form onSubmit={addCategory} className="card flex gap-2">
        <input
          className="input"
          placeholder="Add category"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="btn-primary whitespace-nowrap">
          Add
        </button>
      </form>
    </div>
  );
};

export default Categories;
