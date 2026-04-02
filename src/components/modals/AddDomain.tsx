import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Domain } from '../../types';

interface AddDomainProps {
  domain: Domain | null;
  onSave: (domain: Domain) => void;
  onClose: () => void;
}

const EMOJI_OPTIONS = [
  '💪','🧠','📚','💰','❤️','🏃','🎨','🎵','🌱','🏠',
  '🤝','✈️','⚔️','🎯','💡','🔬','🍎','🧘','🎮','🌍',
];

export default function AddDomain({ domain, onSave, onClose }: AddDomainProps) {
  const [name, setName] = useState(domain?.name ?? '');
  const [emoji, setEmoji] = useState(domain?.emoji ?? '💪');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) {
      setError('Domain name is required.');
      return;
    }
    const saved: Domain = {
      id: domain?.id ?? uuidv4(),
      name: name.trim(),
      emoji,
      xp: domain?.xp ?? 0,
      createdAt: domain?.createdAt ?? new Date().toISOString(),
    };
    onSave(saved);
  };

  return (
    <ModalWrapper onClose={onClose}>
      <div className="text-xs tracking-widest font-mono mb-1" style={{ color: 'var(--accent-cyan)' }}>
        {domain ? 'EDIT DOMAIN' : 'NEW DOMAIN'}
      </div>
      <h2 className="text-xl font-bold font-system mb-5" style={{ color: 'var(--text-primary)' }}>
        {domain ? 'Edit Domain' : 'Create Domain'}
      </h2>

      {/* Emoji picker */}
      <div className="mb-4">
        <label className="block text-xs font-mono mb-2" style={{ color: 'var(--text-secondary)' }}>
          ICON
        </label>
        <div className="grid grid-cols-10 gap-1">
          {EMOJI_OPTIONS.map(e => (
            <button
              key={e}
              onClick={() => setEmoji(e)}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all duration-150 active:scale-90"
              style={{
                backgroundColor: emoji === e ? 'rgba(124, 58, 237, 0.3)' : 'rgba(255,255,255,0.05)',
                border: emoji === e ? '1px solid var(--accent-purple)' : '1px solid transparent',
              }}
            >
              {e}
            </button>
          ))}
        </div>
        {/* Current emoji display */}
        <div className="mt-2 flex items-center gap-2">
          <span className="text-2xl">{emoji}</span>
          <span className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>Selected</span>
        </div>
      </div>

      {/* Name input */}
      <div className="mb-5">
        <label className="block text-xs font-mono mb-2" style={{ color: 'var(--text-secondary)' }}>
          DOMAIN NAME
        </label>
        <input
          type="text"
          value={name}
          onChange={e => { setName(e.target.value); setError(''); }}
          placeholder="e.g. Fitness, Career, Learning..."
          maxLength={40}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
          style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: `1px solid ${error ? '#ef4444' : 'var(--border)'}`,
            color: 'var(--text-primary)',
          }}
          onFocus={e => (e.target.style.borderColor = 'var(--accent-purple)')}
          onBlur={e => (e.target.style.borderColor = error ? '#ef4444' : 'var(--border)')}
        />
        {error && (
          <div className="text-xs mt-1" style={{ color: '#ef4444' }}>{error}</div>
        )}
      </div>

      <ModalActions onClose={onClose} onSave={handleSubmit} isEdit={!!domain} />
    </ModalWrapper>
  );
}

// Shared modal wrapper
export function ModalWrapper({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center modal-backdrop"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-md rounded-t-2xl sm:rounded-2xl p-5 border"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border)',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Shared modal action buttons
export function ModalActions({
  onClose,
  onSave,
  isEdit,
}: {
  onClose: () => void;
  onSave: () => void;
  isEdit: boolean;
}) {
  return (
    <div className="flex gap-3">
      <button
        onClick={onClose}
        className="flex-1 py-3 rounded-xl text-sm font-bold font-system border transition-all active:scale-95"
        style={{
          backgroundColor: 'transparent',
          borderColor: 'var(--border)',
          color: 'var(--text-secondary)',
        }}
      >
        CANCEL
      </button>
      <button
        onClick={onSave}
        className="flex-1 py-3 rounded-xl text-sm font-bold font-system border transition-all active:scale-95"
        style={{
          backgroundColor: 'rgba(124, 58, 237, 0.2)',
          borderColor: 'var(--accent-purple)',
          color: 'var(--text-primary)',
          boxShadow: '0 0 15px rgba(124, 58, 237, 0.3)',
        }}
      >
        {isEdit ? 'SAVE CHANGES' : 'CREATE'}
      </button>
    </div>
  );
}
