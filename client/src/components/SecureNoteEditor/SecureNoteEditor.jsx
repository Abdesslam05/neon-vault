import React, { useState } from 'react';

const SecureNoteEditor = ({ onSave }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave({ title, content });
    setTitle('');
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Add secure note</p>
        <button type="submit" className="btn-primary rounded-[14px]">
          Save
        </button>
      </div>
      <input
        className="input rounded-[16px]"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="input min-h-[140px] resize-none rounded-[16px]"
        placeholder="Encrypted content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
    </form>
  );
};

export default SecureNoteEditor;
