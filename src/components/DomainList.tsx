import { Domain, Task, Quest } from '../types';
import { getRank, getXPProgress } from '../xp';

interface DomainListProps {
  domains: Domain[];
  tasks: Task[];
  quests: Quest[];
  onNavigateToDomain: (domainId: string) => void;
  onAddDomain: () => void;
  onEditDomain: (domain: Domain) => void;
  onDeleteDomain: (domainId: string) => void;
}

export default function DomainList({
  domains,
  tasks,
  quests,
  onNavigateToDomain,
  onAddDomain,
  onEditDomain,
  onDeleteDomain,
}: DomainListProps) {
  return (
    <div className="px-4 pt-6 pb-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div
            className="text-xs tracking-widest font-mono mb-1"
            style={{ color: 'var(--accent-cyan)' }}
          >
            REGISTRY
          </div>
          <h1
            className="text-2xl font-bold font-system"
            style={{ color: 'var(--text-primary)' }}
          >
            Domains
          </h1>
        </div>
        <button
          onClick={onAddDomain}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-bold font-system transition-all duration-200 active:scale-95"
          style={{
            backgroundColor: 'rgba(124, 58, 237, 0.15)',
            borderColor: 'var(--accent-purple)',
            color: 'var(--text-primary)',
            boxShadow: '0 0 10px rgba(124, 58, 237, 0.2)',
          }}
        >
          <span>+</span>
          <span>New</span>
        </button>
      </div>

      {/* Domain list */}
      {domains.length === 0 ? (
        <div
          className="rounded-xl p-8 border text-center mt-8"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="text-4xl mb-3">🗺️</div>
          <div
            className="text-base font-bold mb-2 font-system"
            style={{ color: 'var(--text-primary)' }}
          >
            No Domains Yet
          </div>
          <p
            className="text-sm mb-4"
            style={{ color: 'var(--text-secondary)' }}
          >
            Create your first Domain to begin organizing your life's quests.
          </p>
          <button
            onClick={onAddDomain}
            className="px-6 py-3 rounded-lg border text-sm font-bold font-system transition-all duration-200"
            style={{
              backgroundColor: 'rgba(124, 58, 237, 0.15)',
              borderColor: 'var(--accent-purple)',
              color: 'var(--text-primary)',
            }}
          >
            Create Domain
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {domains.map(domain => {
            const rank = getRank(domain.xp);
            const progress = getXPProgress(domain.xp);
            const domainTasks = tasks.filter(t => t.domainId === domain.id);
            const domainQuests = quests.filter(q => q.domainId === domain.id);

            return (
              <div
                key={domain.id}
                className="rounded-xl border relative overflow-hidden"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
              >
                {/* Background accent */}
                <div
                  className="absolute inset-0 opacity-3"
                  style={{ background: `linear-gradient(135deg, ${rank.color}11, transparent 60%)` }}
                />

                <div className="relative z-10 p-4">
                  <div className="flex items-start gap-3">
                    {/* Emoji avatar */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 border"
                      style={{
                        backgroundColor: `${rank.color}15`,
                        borderColor: `${rank.color}40`,
                      }}
                    >
                      {domain.emoji}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0" onClick={() => onNavigateToDomain(domain.id)}>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="text-lg font-bold font-system"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {domain.name}
                        </span>
                        <span
                          className="text-xs font-bold font-system px-1.5 py-0.5 rounded"
                          style={{
                            color: rank.color,
                            backgroundColor: `${rank.color}20`,
                            border: `1px solid ${rank.color}50`,
                          }}
                        >
                          {rank.name === 'National Level Hunter' ? 'NL' : rank.name}
                        </span>
                      </div>

                      <div
                        className="text-xs font-mono mb-2"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {domain.xp.toLocaleString()} EXP · {domainTasks.length} tasks · {domainQuests.length} quests
                      </div>

                      {/* XP bar */}
                      <div
                        className="h-1.5 rounded-full overflow-hidden"
                        style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
                      >
                        <div
                          className="h-full rounded-full xp-bar-fill"
                          style={{
                            width: `${progress * 100}%`,
                            background: `linear-gradient(90deg, ${rank.color}88, ${rank.color})`,
                            boxShadow: `0 0 6px ${rank.color}`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-1 flex-shrink-0">
                      <button
                        onClick={() => onEditDomain(domain)}
                        className="w-8 h-8 rounded flex items-center justify-center text-sm transition-all active:scale-90"
                        style={{
                          backgroundColor: 'rgba(124, 58, 237, 0.1)',
                          color: 'var(--accent-purple)',
                        }}
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete "${domain.name}"? All tasks and quests in this domain will also be deleted.`)) {
                            onDeleteDomain(domain.id);
                          }
                        }}
                        className="w-8 h-8 rounded flex items-center justify-center text-sm transition-all active:scale-90"
                        style={{
                          backgroundColor: 'rgba(239, 68, 68, 0.1)',
                          color: '#ef4444',
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>

                  {/* Enter button */}
                  <button
                    onClick={() => onNavigateToDomain(domain.id)}
                    className="mt-3 w-full py-2 rounded-lg text-xs font-bold tracking-widest font-system border transition-all duration-200 active:scale-95"
                    style={{
                      backgroundColor: 'transparent',
                      borderColor: `${rank.color}40`,
                      color: rank.color,
                    }}
                  >
                    ENTER DOMAIN →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
