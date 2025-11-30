import React, { useState } from 'react';
import PasswordGenerator from '../components/PasswordGenerator/PasswordGenerator';
import * as authService from '../services/auth';

const Tools = () => {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(null);

  const check = async () => {
    const res = await authService.strength(password);
    setStrength(res);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <PasswordGenerator onGenerate={setPassword} />
      <div className="card space-y-3">
        <p className="font-semibold">Password strength checker</p>
        <input
          className="input rounded-[14px]"
          placeholder="Enter password to check"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="button" className="btn-primary rounded-[14px]" onClick={check}>
          Check strength
        </button>
        {strength && (
          <div className="glass rounded-[16px] p-3 text-sm space-y-1 border border-[#1f1f23]">
            <p>Score: {strength.score}</p>
            <p>Label: {strength.label}</p>
            <p className="text-white/60">Tips: {strength.suggestions.join(', ')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tools;
