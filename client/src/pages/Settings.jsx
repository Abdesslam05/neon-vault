import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import * as settingsService from '../services/settings';
import * as authService from '../services/auth';

const Settings = () => {
  const { user, token, setUser } = useAuth();
  const [autoLock, setAutoLock] = useState(user?.autoLockMinutes || 10);
  const [retention, setRetention] = useState(user?.trashRetentionDays || 30);
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [twoFA, setTwoFA] = useState(null);
  const [verifyToken, setVerifyToken] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setAutoLock(user?.autoLockMinutes || 10);
    setRetention(user?.trashRetentionDays || 30);
  }, [user]);

  const save = async () => {
    const updated = await settingsService.updateSettings(
      { autoLockMinutes: autoLock, trashRetentionDays: retention },
      token,
    );
    setUser({ ...user, ...updated });
    setMessage('Preferences saved');
  };

  const changePassword = async (e) => {
    e.preventDefault();
    await settingsService.changeMasterPassword(passwords, token);
    setPasswords({ currentPassword: '', newPassword: '' });
    setMessage('Master password updated');
  };

  const enable2fa = async () => {
    const res = await authService.enable2fa(token);
    setTwoFA(res);
  };

  const verify2FA = async () => {
    await authService.verify2fa(token, { token: verifyToken });
    setUser({ ...user, twoFactorEnabled: true });
    setMessage('2FA enabled');
    setTwoFA(null);
  };

  return (
    <div className="space-y-4">
      {message && <div className="pill bg-white/10">{message}</div>}
      <div className="card space-y-3">
        <p className="font-semibold">Security</p>
        <label className="text-sm">
          Auto-lock (minutes)
          <input
            className="input mt-1 rounded-[14px]"
            type="number"
            value={autoLock}
            min="1"
            onChange={(e) => setAutoLock(Number(e.target.value))}
          />
        </label>
        <label className="text-sm">
          Trash retention (days)
          <input
            className="input mt-1 rounded-[14px]"
            type="number"
            value={retention}
            min="1"
            onChange={(e) => setRetention(Number(e.target.value))}
          />
        </label>
        <button className="btn-primary rounded-[14px]" type="button" onClick={save}>
          Save preferences
        </button>
      </div>

      <div className="card space-y-3">
        <p className="font-semibold">Master password</p>
        <form onSubmit={changePassword} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            className="input rounded-[14px]"
            type="password"
            placeholder="Current password"
            value={passwords.currentPassword}
            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
          />
          <input
            className="input rounded-[14px]"
            type="password"
            placeholder="New password"
            value={passwords.newPassword}
            onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
          />
          <button className="btn-primary col-span-full rounded-[14px]" type="submit">
            Update master password
          </button>
        </form>
      </div>

      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <p className="font-semibold">TOTP 2FA</p>
          <span className="pill">{user?.twoFactorEnabled ? 'Enabled' : 'Disabled'}</span>
        </div>
        {!user?.twoFactorEnabled && (
          <>
            <button className="btn-primary rounded-[14px]" type="button" onClick={enable2fa}>
              Generate secret
            </button>
            {twoFA && (
              <div className="space-y-2 text-sm">
                <p className="text-white/70">Secret: {twoFA.secret}</p>
                <input
                  className="input rounded-[14px]"
                  placeholder="Enter 2FA code to verify"
                  value={verifyToken}
                  onChange={(e) => setVerifyToken(e.target.value)}
                />
                <button className="btn-primary rounded-[14px]" type="button" onClick={verify2FA}>
                  Verify 2FA
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Settings;
