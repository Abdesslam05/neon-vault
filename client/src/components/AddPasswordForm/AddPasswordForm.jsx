import React, { useState } from 'react';
import { Eye, EyeOff, Copy } from 'lucide-react';
import PasswordGenerator from '../PasswordGenerator/PasswordGenerator';
import useCopy from '../../hooks/useCopy';

const defaultForm = {
  name: '',
  url: '',
  username: '',
  password: '',
  category: 'General',
  icon: '🔐',
};

const icons = ['🔐', '🛡️', '💼', '💳', '🏦', '🧠', '💻'];

const AddPasswordForm = ({ onSubmit, categories = [] }) => {
  const [form, setForm] = useState(defaultForm);
  const [showPassword, setShowPassword] = useState(false);
  const { copied, copy } = useCopy();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(form);
    setForm(defaultForm);
  };

  return (
    <div className="card space-y-4">
      <p className="font-semibold text-lg">Add password</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            className="input rounded-[18px]"
            placeholder="Label"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="input rounded-[18px]"
            placeholder="URL"
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
          />
          <input
            className="input rounded-[18px]"
            placeholder="Username / Email"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <div className="flex gap-2">
            <input
              className="input rounded-[18px]"
              placeholder="Password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button type="button" className="metal-button px-3 py-2 rounded-[14px]" onClick={() => setShowPassword((s) => !s)}>
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button type="button" className="metal-button px-3 py-2 rounded-[14px]" onClick={() => copy(form.password)}>
              <Copy className="w-4 h-4" />
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <select
            className="input rounded-[18px]"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {[...new Set(['General', ...categories])].map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
          <div className="flex items-center gap-2 flex-wrap">
            {icons.map((ic) => (
              <button
                type="button"
                key={ic}
                className={`icon-circle w-12 h-12 text-lg ${form.icon === ic ? 'ring-2 ring-[#d3d3d3]' : ''}`}
                onClick={() => setForm({ ...form, icon: ic })}
              >
                {ic}
              </button>
            ))}
          </div>
        </div>
        <button type="submit" className="btn-primary w-full rounded-[18px]">
          Save password
        </button>
      </form>
      <PasswordGenerator onGenerate={(pwd) => setForm((prev) => ({ ...prev, password: pwd }))} />
    </div>
  );
};

export default AddPasswordForm;
