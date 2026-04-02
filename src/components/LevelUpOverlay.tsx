import { useEffect, useState } from 'react';
import { LevelUpInfo } from '../App';

interface LevelUpOverlayProps {
  info: LevelUpInfo;
  onDone: () => void;
}

const LEVEL_UP_MESSAGES = [
  'You have become stronger. The System acknowledges your growth.',
  'A new power awakens within you. Rise, Hunter.',
  'The System has deemed you worthy. Ascend.',
  'Your dedication has been recognized. The gates open further.',
  'The weak fall. The strong rise. You have risen.',
];

export default function LevelUpOverlay({ info, onDone }: LevelUpOverlayProps) {
  const [phase, setPhase] = useState<'in' | 'show' | 'out'>('in');
  const message = LEVEL_UP_MESSAGES[Math.floor(Math.random() * LEVEL_UP_MESSAGES.length)];

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('show'), 400);
    const t2 = setTimeout(() => setPhase('out'), 3200);
    const t3 = setTimeout(() => onDone(), 3700);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center ${
        phase === 'out' ? 'overlay-out' : 'overlay-in'
      }`}
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.95)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Background particles / grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(124, 58, 237, 0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124, 58, 237, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px',
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, ${info.color}20 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-8 text-center">
        {/* System alert label */}
        <div
          className="text-xs tracking-widest font-mono mb-4 px-3 py-1 rounded border"
          style={{
            color: 'var(--accent-cyan)',
            borderColor: 'rgba(6, 182, 212, 0.3)',
            backgroundColor: 'rgba(6, 182, 212, 0.08)',
          }}
        >
          ⚡ SYSTEM NOTIFICATION ⚡
        </div>

        {/* LEVEL UP text */}
        <div
          className="text-6xl font-bold font-system mb-2"
          style={{
            color: '#fbbf24',
            textShadow: '0 0 20px #fbbf24, 0 0 40px #fbbf24, 0 0 80px #fbbf24',
            letterSpacing: '0.1em',
          }}
        >
          LEVEL UP
        </div>

        {/* Separator */}
        <div
          className="w-32 h-px mb-6"
          style={{ background: 'linear-gradient(90deg, transparent, #fbbf24, transparent)' }}
        />

        {/* Old → New rank */}
        <div className="flex items-center gap-4 mb-6">
          <div
            className="text-3xl font-bold font-system"
            style={{ color: 'var(--text-secondary)' }}
          >
            {info.oldRank === 'National Level Hunter' ? 'NL' : info.oldRank}
          </div>
          <div
            className="text-2xl"
            style={{ color: '#fbbf24' }}
          >
            →
          </div>
          <div
            className="text-4xl font-bold font-system rank-pulse"
            style={{
              color: info.color,
              textShadow: `0 0 15px ${info.color}, 0 0 30px ${info.color}`,
            }}
          >
            {info.newRank === 'National Level Hunter' ? 'NL' : info.newRank}
          </div>
        </div>

        {/* New rank full name */}
        {info.newRank === 'National Level Hunter' && (
          <div
            className="text-lg font-bold font-system mb-4 glow-red"
            style={{ color: '#ef4444' }}
          >
            National Level Hunter
          </div>
        )}

        {/* Rank label */}
        <div
          className="text-sm font-mono tracking-widest mb-6 px-4 py-1.5 rounded border"
          style={{
            color: info.color,
            borderColor: `${info.color}50`,
            backgroundColor: `${info.color}10`,
          }}
        >
          {info.newRank === 'National Level Hunter' ? 'NATIONAL LEVEL HUNTER' : `${info.newRank}-RANK HUNTER`}
        </div>

        {/* Message */}
        <div
          className="text-base italic max-w-xs leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          "{message}"
        </div>

        {/* Bottom decoration */}
        <div className="mt-8 flex items-center gap-2">
          <div className="w-8 h-px" style={{ backgroundColor: '#fbbf24' }} />
          <span className="text-xs font-mono" style={{ color: '#fbbf24' }}>THE SYSTEM</span>
          <div className="w-8 h-px" style={{ backgroundColor: '#fbbf24' }} />
        </div>
      </div>
    </div>
  );
}
