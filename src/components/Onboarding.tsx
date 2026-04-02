import { useState } from 'react';

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [phase, setPhase] = useState<'intro' | 'ready'>('intro');

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center scanlines"
      style={{ backgroundColor: 'var(--bg-base)' }}
    >
      {/* Background grid effect */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(124, 58, 237, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124, 58, 237, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-8 text-center max-w-sm">
        {phase === 'intro' ? (
          <>
            {/* System icon */}
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center mb-8 border-2"
              style={{
                borderColor: 'var(--accent-purple)',
                boxShadow: '0 0 30px rgba(124, 58, 237, 0.5), 0 0 60px rgba(124, 58, 237, 0.2)',
                backgroundColor: 'rgba(124, 58, 237, 0.1)',
              }}
            >
              <span className="text-4xl">⚔️</span>
            </div>

            {/* Title */}
            <div
              className="text-xs tracking-widest mb-2 font-mono"
              style={{ color: 'var(--accent-cyan)' }}
            >
              SYSTEM INITIALIZING...
            </div>
            <h1
              className="text-5xl font-bold mb-4 glow-purple font-system"
              style={{ color: 'var(--text-primary)' }}
            >
              SYSTEM
            </h1>
            <div
              className="w-16 h-px mb-6"
              style={{ backgroundColor: 'var(--accent-purple)' }}
            />

            {/* Message boxes */}
            <div className="space-y-3 mb-8 w-full">
              <MessageBox delay={0}>
                An unknown System has detected you.
              </MessageBox>
              <MessageBox delay={300}>
                Your potential has been assessed.
              </MessageBox>
              <MessageBox delay={600}>
                You have been chosen to rise.
              </MessageBox>
            </div>

            <button
              onClick={() => setPhase('ready')}
              className="w-full py-4 text-lg font-bold tracking-widest font-system rounded border transition-all duration-200"
              style={{
                backgroundColor: 'rgba(124, 58, 237, 0.15)',
                borderColor: 'var(--accent-purple)',
                color: 'var(--text-primary)',
                boxShadow: '0 0 20px rgba(124, 58, 237, 0.3)',
              }}
            >
              ACKNOWLEDGE
            </button>
          </>
        ) : (
          <>
            <div
              className="text-6xl mb-6 rank-pulse"
              style={{ color: 'var(--accent-gold)' }}
            >
              ★
            </div>
            <div
              className="text-xs tracking-widest mb-3 font-mono"
              style={{ color: 'var(--accent-cyan)' }}
            >
              SYSTEM MESSAGE
            </div>
            <h2
              className="text-2xl font-bold mb-6 glow-purple font-system"
              style={{ color: 'var(--text-primary)' }}
            >
              The System has chosen you.
            </h2>
            <p
              className="text-sm leading-relaxed mb-3"
              style={{ color: 'var(--text-secondary)' }}
            >
              Complete Quests. Earn EXP. Rise through the Ranks.
            </p>
            <p
              className="text-sm leading-relaxed mb-8"
              style={{ color: 'var(--text-secondary)' }}
            >
              Your journey from <span style={{ color: 'var(--rank-e)' }}>E-Rank</span> to{' '}
              <span style={{ color: 'var(--rank-national)' }}>National Level Hunter</span> begins now.
            </p>

            {/* Rank preview */}
            <div className="flex items-center gap-2 mb-8">
              {['E', 'D', 'C', 'B', 'A', 'S'].map((r, i) => (
                <div
                  key={r}
                  className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold font-system border"
                  style={{
                    borderColor: ['#94a3b8','#22d3ee','#34d399','#a78bfa','#f472b6','#fbbf24'][i],
                    color: ['#94a3b8','#22d3ee','#34d399','#a78bfa','#f472b6','#fbbf24'][i],
                    backgroundColor: 'rgba(0,0,0,0.3)',
                  }}
                >
                  {r}
                </div>
              ))}
              <div className="text-xs" style={{ color: 'var(--rank-national)' }}>→ NL</div>
            </div>

            <button
              onClick={onComplete}
              className="w-full py-4 text-lg font-bold tracking-widest font-system rounded border transition-all duration-200 active:scale-95"
              style={{
                backgroundColor: 'rgba(124, 58, 237, 0.2)',
                borderColor: 'var(--accent-purple)',
                color: 'var(--text-primary)',
                boxShadow: '0 0 20px rgba(124, 58, 237, 0.4)',
              }}
            >
              BEGIN YOUR ASCENT
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function MessageBox({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <div
      className="rounded p-3 text-sm text-left border"
      style={{
        backgroundColor: 'rgba(124, 58, 237, 0.08)',
        borderColor: 'var(--border)',
        color: 'var(--text-secondary)',
        animationDelay: `${delay}ms`,
      }}
    >
      <span
        className="mr-2 text-xs font-mono"
        style={{ color: 'var(--accent-cyan)' }}
      >
        [SYSTEM]
      </span>
      {children}
    </div>
  );
}
