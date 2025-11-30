import React, { useState } from 'react';
import { ExternalLink, Copy, Eye, Trash2 } from 'lucide-react';
import useCopy from '../../hooks/useCopy';
import { formatDate } from '../../utils/format';

const ACCESS_KEY = 'xdrxdr2006';

const VaultCard = ({ item, onReveal, onDelete, onView }) => {
  const { copied, copy } = useCopy();
  const [secret, setSecret] = useState('••••••••');
  const [revealed, setRevealed] = useState(false);

  const requestKey = () => {
    const entered = window.prompt('Enter access key to view or copy this password:');
    if (entered === ACCESS_KEY) return true;
    // eslint-disable-next-line no-alert
    alert('Invalid key');
    return false;
  };

  const ensureSecret = async () => {
    if (revealed) return secret;
    if (!requestKey()) return null;
    const password = await onReveal(item._id);
    setSecret(password);
    setRevealed(true);
    onView?.(item, password);
    return password;
  };

  const reveal = async () => {
    await ensureSecret();
  };

  return (
    <div className="capsule-item">
      <div className="icon-circle">
        <span className="text-lg">{item.icon || '🔐'}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-base font-semibold leading-tight truncate">{item.name}</p>
        <p className="text-sm text-white/70 truncate">{item.username}</p>
        <p className="text-xs text-white/40 truncate">{item.url}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="pill text-xs px-3 py-1 rounded-full">{item.category}</span>
          <span className="text-xs text-white/50">Updated {formatDate(item.updatedAt)}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className="metal-button px-3 py-2 rounded-[16px]" onClick={reveal}>
          <Eye className="w-4 h-4" />
        </button>
        <button
          type="button"
          className="metal-button px-3 py-2 rounded-[16px]"
          onClick={async () => {
            const pwd = await ensureSecret();
            if (pwd) copy(pwd);
          }}
        >
          <Copy className="w-4 h-4" />
        </button>
        {item.url && (
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="metal-button px-3 py-2 rounded-[16px]"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
        <button
          type="button"
          className="metal-button px-3 py-2 rounded-[16px]"
          onClick={() => onDelete(item._id)}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default VaultCard;
