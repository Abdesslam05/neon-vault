import React from 'react';

const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass rounded-[28px] w-full max-w-xl p-6 space-y-4 border border-[#1f1f23] shadow-[0_18px_60px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between">
          <p className="font-semibold">{title}</p>
          <button type="button" className="metal-button px-3 py-2 rounded-[14px]" onClick={onClose}>
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;
