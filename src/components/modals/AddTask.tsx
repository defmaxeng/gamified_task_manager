import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Task } from '../../types';
import { ModalWrapper, ModalActions } from './AddDomain';

interface AddTaskProps {
  task: Task | null;
  domainId: string;
  onSave: (task: Task) => void;
  onClose: () => void;
}

type Frequency = 'daily' | 'weekly' | 'monthly';

const FREQ_OPTIONS: { value: Frequency; label: string; xp: number; description: string }[] = [
  { value: 'daily', label: 'Daily', xp: 50, description: 'Resets at midnight' },
  { value: 'weekly', label: 'Weekly', xp: 150, description: 'Resets on Monday' },
  { value: 'monthly', label: 'Monthly', xp: 400, description: 'Resets on the 1st' },
];

export default function AddTask({ task, domainId, onSave, onClose }: AddTaskProps) {
  const [name, setName] = useState(task?.name ?? '');
  const [frequency, setFrequency] = useState<Frequency>(task?.frequency ?? 'daily');
  const [useXpOverride, setUseXpOverride] = useState(task?.xpOverride !== undefined);
  const [xpOverride, setXpOverride] = useState(String(task?.xpOverride ?? ''));
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) {
      setError('Task name is required.');
      return;
    }
    if (useXpOverride && (isNaN(Number(xpOverride)) || Number(xpOverride) < 1)) {
      setError('XP override must be a positive number.');
      return;
    }
    const saved: Task = {
      id: task?.id ?? uuidv4(),
      domainId,
      name: name.trim(),
      frequency,
      xpOverride: useXpOverride ? Number(xpOverride) : undefined,
      lastCompleted: task?.lastCompleted,
    };
    onSave(saved);
  };

  return (
    <ModalWrapper onClose={onClose}>
      <div className="text-xs tracking-widest font-mono mb-1" style={{ color: 'var(--accent-cyan)' }}>
        {task ? 'EDIT TASK' : 'NEW TASK'}
      </div>
      <h2 className="text-xl font-bold font-system mb-5" style={{ color: 'var(--text-primary)' }}>
        {task ? 'Edit Task' : 'Create Task'}
      </h2>

      {/* Task name */}
      <div className="mb-4">
        <label className="block text-xs font-mono mb-2" style={{ color: 'var(--text-secondary)' }}>
          TASK NAME
        </label>
        <input
          type="text"
          value={name}
          onChange={e => { setName(e.target.value); setError(''); }}
          placeholder="e.g. Morning workout, Read 30 minutes..."
          maxLength={60}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
          style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: `1px solid ${error && !name.trim() ? '#ef4444' : 'var(--border)'}`,
            color: 'var(--text-primary)',
          }}
          onFocus={e => (e.target.style.borderColor = 'var(--accent-purple)')}
          onBlur={e => (e.target.style.borderColor = 'var(--border)')}
        />
      </div>

      {/* Frequency */}
      <div className="mb-4">
        <label className="block text-xs font-mono mb-2" style={{ color: 'var(--text-secondary)' }}>
          FREQUENCY
        </label>
        <div className="space-y-2">
          {FREQ_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => setFrequency(opt.value)}
              className="w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-150"
              style={{
                backgroundColor: frequency === opt.value ? `rgba(124, 58, 237, 0.15)` : 'rgba(255,255,255,0.03)',
                borderColor: frequency === opt.value ? 'var(--accent-purple)' : 'var(--border)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: frequency === opt.value ? 'var(--accent-purple)' : 'var(--text-secondary)' }}
                >
                  {frequency === opt.value && (
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: 'var(--accent-purple)' }}
                    />
                  )}
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    {opt.label}
                  </div>
                  <div className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                    {opt.description}
                  </div>
                </div>
              </div>
              <div
                className={`text-xs font-bold font-mono px-2 py-0.5 rounded badge-${opt.value}`}
              >
                +{opt.xp} EXP
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* XP Override */}
      <div className="mb-5">
        <div className="flex items-center gap-3 mb-2">
          <button
            onClick={() => setUseXpOverride(!useXpOverride)}
            className="w-5 h-5 rounded border-2 flex items-center justify-center transition-all"
            style={{
              borderColor: useXpOverride ? 'var(--accent-purple)' : 'var(--border)',
              backgroundColor: useXpOverride ? 'rgba(124, 58, 237, 0.3)' : 'transparent',
            }}
          >
            {useXpOverride && <span className="text-xs" style={{ color: 'white' }}>✓</span>}
          </button>
          <label
            className="text-xs font-mono cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
            onClick={() => setUseXpOverride(!useXpOverride)}
          >
            CUSTOM XP OVERRIDE
          </label>
        </div>
        {useXpOverride && (
          <input
            type="number"
            value={xpOverride}
            onChange={e => { setXpOverride(e.target.value); setError(''); }}
            placeholder="e.g. 100"
            min={1}
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
            style={{
              backgroundColor: 'rgba(255,255,255,0.05)',
              border: `1px solid var(--border)`,
              color: 'var(--text-primary)',
            }}
            onFocus={e => (e.target.style.borderColor = 'var(--accent-purple)')}
            onBlur={e => (e.target.style.borderColor = 'var(--border)')}
          />
        )}
      </div>

      {error && (
        <div className="mb-4 text-xs font-mono" style={{ color: '#ef4444' }}>{error}</div>
      )}

      <ModalActions onClose={onClose} onSave={handleSubmit} isEdit={!!task} />
    </ModalWrapper>
  );
}
