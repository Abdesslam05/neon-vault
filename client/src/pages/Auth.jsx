import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Auth = () => {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', masterPassword: '' });
  const [totp, setTotp] = useState('');
  const [needs2fa, setNeeds2fa] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register, loading } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    if (mode === 'login') {
      const res = await login({ ...form, totp });
      if (res?.require2FA) {
        setNeeds2fa(true);
        return;
      }
    } else {
      await register(form);
    }
    navigate(location.state?.from?.pathname || '/', { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="glass rounded-[32px] w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 overflow-hidden border border-[#1f1f23] shadow-[0_22px_70px_rgba(0,0,0,0.5)]">
        <div className="p-10 space-y-6 bg-gradient-to-br from-[#1a1a1f] via-[#0f0f12] to-[#0b0b0d]">
          <div className="icon-circle w-14 h-14">
            <span className="text-xl">🔒</span>
          </div>
          <h1 className="text-3xl font-bold">Neon Vault</h1>
          <p className="text-white/70">
            AES-256 encrypted vault with optional TOTP, soft-delete trash, and auto-lock.
          </p>
          <div className="grid grid-cols-2 gap-2 text-sm text-white/70">
            <span className="pill bg-white/5">AES-256-GCM</span>
            <span className="pill bg-white/5">JWT Auth</span>
            <span className="pill bg-white/5">Soft delete</span>
            <span className="pill bg-white/5">TOTP 2FA</span>
          </div>
        </div>
        <form onSubmit={submit} className="p-10 space-y-4 bg-[#0f0f12]">
          <div className="flex gap-2 bg-[#121215] p-1 rounded-[18px] border border-[#1f1f23]">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-2 rounded-[14px] ${mode === 'login' ? 'bg-[#1a1b1f]' : ''}`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 py-2 rounded-[14px] ${mode === 'register' ? 'bg-[#1a1b1f]' : ''}`}
            >
              Register
            </button>
          </div>

          {mode === 'register' && (
            <input
              className="input rounded-[16px]"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          )}
          <input
            className="input rounded-[16px]"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="input rounded-[16px]"
            placeholder="Master password"
            type="password"
            value={form.masterPassword}
            onChange={(e) => setForm({ ...form, masterPassword: e.target.value })}
          />
          {needs2fa && (
            <input
              className="input rounded-[16px]"
              placeholder="TOTP code"
              value={totp}
              onChange={(e) => setTotp(e.target.value)}
            />
          )}
          <button type="submit" className="btn-primary w-full rounded-[16px]" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;
