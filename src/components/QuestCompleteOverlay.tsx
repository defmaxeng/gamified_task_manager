import { useEffect, useState } from 'react';
import { QuestCompleteInfo } from '../App';

interface QuestCompleteOverlayProps {
  info: QuestCompleteInfo;
  onDone: () => void;
}

export default function QuestCompleteOverlay({ info, onDone }: QuestCompleteOverlayProps) {
  const [phase, setPhase] = useState<'in' | 'out'>('in');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('out'), 2800);
    const t2 = setTimeout(() => onDone(), 3300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center ${
        phase === 'out' ? 'overlay-out' : 'overlay-in'
      }`}
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.93)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(251, 191, 36, 0.12) 0%, transparent 65%)',
        }}
      />

      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(251, 191, 36, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(251, 191, 36, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-8 text-center">
        {/* Icon */}
        <div
          className="text-5xl mb-4"
          style={{ filter: 'drop-shadow(0 0 10px #fbbf24)' }}
        >
          ⚔️
        </div>

        {/* QUEST COMPLETE */}
        <div
          className="text-4xl font-bold font-system mb-2"
          style={{
            color: '#fbbf24',
            textShadow: '0 0 15px #fbbf24, 0 0 30px #fbbf24',
            letterSpacing: '0.08em',
          }}
        >
          QUEST COMPLETE
        </div>

        {/* Divider */}
        <div
          className="w-24 h-px mb-5"
          style={{ background: 'linear-gradient(90deg, transparent, #fbbf24, transparent)' }}
        />

        {/* Quest name */}
        <div
          className="text-lg font-bold mb-4 max-w-xs"
          style={{ color: 'var(--text-primary)' }}
        >
          {info.questName}
        </div>

        {/* XP reward */}
        <div
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border mb-6"
          style={{
            backgroundColor: 'rgba(251, 191, 36, 0.1)',
            borderColor: 'rgba(251, 191, 36, 0.4)',
            boxShadow: '0 0 15px rgba(251, 191, 36, 0.2)',
          }}
        >
          <span className="text-2xl">⭐</span>
          <span
            className="text-2xl font-bold font-system"
            style={{ color: '#fbbf24' }}
          >
            +{info.xp.toLocaleString()} EXP
          </span>
        </div>

        {/* Message */}
        <div
          className="text-sm font-mono italic"
          style={{ color: 'var(--text-secondary)' }}
        >
          The System acknowledges your achievement.
        </div>

        {/* Bottom decoration */}
        <div className="mt-6 flex items-center gap-2">
          <div className="w-6 h-px" style={{ backgroundColor: '#fbbf24' }} />
          <span className="text-xs font-mono" style={{ color: 'rgba(251, 191, 36, 0.6)' }}>QUEST LOG UPDATED</span>
          <div className="w-6 h-px" style={{ backgroundColor: '#fbbf24' }} />
        </div>
      </div>
    </div>
  );
}
