import { useState } from 'react';

const useCopy = () => {
  const [copied, setCopied] = useState(false);

  const copy = async (text) => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return { copied, copy };
};

export default useCopy;
