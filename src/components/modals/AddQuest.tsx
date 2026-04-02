import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Quest } from '../../types';
import { ModalWrapper, ModalActions } from './AddDomain';

interface AddQuestProps {
  quest: Quest | null;
  domainId: string;
  onSave: (quest: Quest) => void;
  onClose: () => void;
}

export default function AddQuest({ quest, domainId, onSave, onClose }: AddQuestProps) {
  const [name, setName] = useState(quest?.name ?? '');
  const [xp, setXp] = useState(String(quest?.xp ?? 500));
  const [repeatable, setRepeatable] = useState(quest?.repeatable ?? false);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) {
      setError('Quest name is required.');
      return;
    }
    const xpNum = Number(xp);
    if (isNaN(xpNum) || xpNum < 1) {
      setError('XP must be a positive number.');
      return;
    }
    const saved: Quest = {
      id: quest?.id ?? uuidv4(),
      domainId,
      name: name.trim(),
      xp: xpNum,
      repeatable,
      completedAt: quest?.completedAt ?? [],
    };
    onSave(saved);
  };

  return (
    <ModalWrapper onClose={onClose}>
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <div className="text-xs tracking-widest font-mono" style={{ color: '#fbbf24' }}>
          {quest ? 'EDIT QUEST' : 'NEW QUEST'}
        </div>
        <span
          className="text-xs font-bold font-mono px-2 py-0.5 rounded"
          style={{
            backgroundColor: 'rgba(251, 191, 36, 0.15)',
            color: '#fbbf24',
            border: '1px solid rgba(251, 191, 36, 0.3)',
          }}
        >
          QUEST
        </span>
      </div>
      <h2 className="text-xl font-bold font-system mb-5" style={{ color: 'var(--text-primary)' }}>
        {quest ? 'Edit Quest' : 'Create Quest'}
      </h2>

      {/* Quest description note */}
      <div
        className="rounded-xl p-3 mb-4 text-xs border"
        style={{
          backgroundColor: 'rgba(251, 191, 36, 0.05)',
          borderColor: 'rgba(251, 191, 36, 0.2)',
          color: 'var(--text-secondary)',
        }}
      >
        ⚔️ Quests are milestone challenges that award significant EXP. Completing a quest triggers a dramatic system notification.
      </div>

      {/* Quest name */}
      <div className="mb-4">
        <label className="block text-xs font-mono mb-2" style={{ color: 'var(--text-secondary)' }}>
          QUEST NAME
        </label>
        <input
          type="text"
          value={name}
          onChange={e => { setName(e.target.value); setError(''); }}
          placeholder="e.g. Run a 5K, Read 10 books, Launch a project..."
          maxLength={80}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
          style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: `1px solid ${error && !name.trim() ? '#ef4444' : 'var(--border)'}`,
            color: 'var(--text-primary)',
          }}
          onFocus={e => (e.target.style.borderColor = '#fbbf24')}
          onBlur={e => (e.target.style.borderColor = 'var(--border)')}
        />
      </div>

      {/* XP reward */}
      <div className="mb-4">
        <label className="block text-xs font-mono mb-2" style={{ color: 'var(--text-secondary)' }}>
          XP REWARD
        </label>
        <div className="relative">
          <input
            type="number"
            value={xp}
            onChange={e => { setXp(e.target.value); setError(''); }}
            placeholder="500"
            min={1}
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 pr-16"
            style={{
              backgroundColor: 'rgba(255,255,255,0.05)',
              border: `1px solid var(--border)`,
              color: 'var(--text-primary)',
            }}
            onFocus={e => (e.target.style.borderColor = '#fbbf24')}
            onBlur={e => (e.target.style.borderColor = 'var(--border)')}
          />
          <div
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold font-mono"
            style={{ color: '#fbbf24' }}
          >
            EXP
          </div>
        </div>

        {/* Quick select buttons */}
        <div className="flex gap-2 mt-2">
          {[250, 500, 1000, 2000].map(val => (
            <button
              key={val}
              onClick={() => setXp(String(val))}
              className="flex-1 py-1.5 rounded-lg text-xs font-bold font-mono border transition-all active:scale-95"
              style={{
                backgroundColor: xp === String(val) ? 'rgba(251, 191, 36, 0.2)' : 'rgba(255,255,255,0.03)',
                borderColor: xp === String(val) ? 'rgba(251, 191, 36, 0.5)' : 'var(--border)',
                color: xp === String(val) ? '#fbbf24' : 'var(--text-secondary)',
              }}
            >
              {val}
            </button>
          ))}
        </div>
      </div>

      {/* Repeatable toggle */}
      <div className="mb-5">
        <button
          onClick={() => setRepeatable(!repeatable)}
          className="w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-150"
          style={{
            backgroundColor: repeatable ? 'rgba(124, 58, 237, 0.1)' : 'rgba(255,255,255,0.03)',
            borderColor: repeatable ? 'var(--accent-purple)' : 'var(--border)',
          }}
        >
          <div className="text-left">
            <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              Repeatable Quest
            </div>
            <div className="text-xs font-mono mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              Can be completed multiple times for EXP each time
            </div>
          </div>
          <div
            className="w-11 h-6 rounded-full relative transition-all duration-200 flex-shrink-0 ml-3"
            style={{ backgroundColor: repeatable ? 'var(--accent-purple)' : 'rgba(255,255,255,0.1)' }}
          >
            <div
              className="absolute top-0.5 w-5 h-5 rounded-full transition-all duration-200"
              style={{
                backgroundColor: 'white',
                left: repeatable ? 'calc(100% - 22px)' : '2px',
              }}
            />
          </div>
        </button>
      </div>

      {error && (
        <div className="mb-4 text-xs font-mono" style={{ color: '#ef4444' }}>{error}</div>
      )}

      <ModalActions onClose={onClose} onSave={handleSubmit} isEdit={!!quest} />
    </ModalWrapper>
  );
}
