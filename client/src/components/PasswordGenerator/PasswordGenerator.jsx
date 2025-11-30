import React, { useEffect, useState } from 'react';
import { Wand2 } from 'lucide-react';
import generatePassword from '../../utils/passwordGenerator';
import useCopy from '../../hooks/useCopy';

const PasswordGenerator = ({ onGenerate }) => {
  const [length, setLength] = useState(16);
  const [useSymbols, setUseSymbols] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [password, setPassword] = useState('');
  const { copied, copy } = useCopy();

  const refresh = () => {
    const pwd = generatePassword({ length, useSymbols, useNumbers, useLower: true, useUpper: true });
    setPassword(pwd);
    onGenerate?.(pwd);
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, useSymbols, useNumbers]);

  return (
    <div className="card space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-semibold flex items-center gap-2">
          <Wand2 className="w-4 h-4" />
          Password generator
        </p>
        <button type="button" className="metal-button text-sm px-3 py-2 rounded-[14px]" onClick={refresh}>
          Regenerate
        </button>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 glass px-3 py-2 rounded-[18px] text-sm border border-[#1f1f23]">{password}</div>
        <button type="button" className="metal-button rounded-[14px]" onClick={() => copy(password)}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="space-y-2 text-sm">
        <label className="flex justify-between">
          Length
          <span className="pill">{length}</span>
        </label>
        <input
          type="range"
          min="8"
          max="32"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-white"
        />
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={useSymbols} onChange={(e) => setUseSymbols(e.target.checked)} />
          Symbols
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={useNumbers} onChange={(e) => setUseNumbers(e.target.checked)} />
          Numbers
        </label>
      </div>
    </div>
  );
};

export default PasswordGenerator;
