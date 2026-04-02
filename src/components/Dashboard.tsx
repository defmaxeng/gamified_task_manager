import { Domain, Task, HunterProfile } from '../types';
import { getRank, getXPProgress, getXPForNextRank, isTaskCompleted } from '../xp';

interface DashboardProps {
  profile: HunterProfile;
  domains: Domain[];
  tasks: Task[];
  onCompleteTask: (taskId: string) => void;
  onNavigateToDomain: (domainId: string) => void;
}

export default function Dashboard({
  profile,
  domains,
  tasks,
  onCompleteTask,
  onNavigateToDomain,
}: DashboardProps) {
  const rank = getRank(profile.totalXP);
  const progress = getXPProgress(profile.totalXP);
  const nextXP = getXPForNextRank(profile.totalXP);

  // Today's pending daily tasks across all domains
  const pendingDailies = tasks.filter(
    t => t.frequency === 'daily' && !isTaskCompleted(t.lastCompleted, 'daily')
  );

  const getDomainName = (domainId: string) => {
    return domains.find(d => d.id === domainId)?.name ?? 'Unknown';
  };
  const getDomainEmoji = (domainId: string) => {
    return domains.find(d => d.id === domainId)?.emoji ?? '📌';
  };

  return (
    <div className="px-4 pt-6 pb-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div
            className="text-xs tracking-widest font-mono mb-1"
            style={{ color: 'var(--accent-cyan)' }}
          >
            SYSTEM STATUS
          </div>
          <h1
            className="text-2xl font-bold font-system"
            style={{ color: 'var(--text-primary)' }}
          >
            Hunter Dashboard
          </h1>
        </div>
        <div className="flex flex-col items-end">
          <div
            className="text-xs font-mono mb-1"
            style={{ color: 'var(--text-secondary)' }}
          >
            STREAK
          </div>
          <div className="flex items-center gap-1">
            <span className="text-lg">🔥</span>
            <span
              className="text-xl font-bold font-system"
              style={{ color: 'var(--accent-gold)' }}
            >
              {profile.streak}
            </span>
          </div>
        </div>
      </div>

      {/* Rank Card */}
      <div
        className="rounded-xl p-5 border relative overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: rank.color,
          boxShadow: `0 0 20px ${rank.color}22`,
        }}
      >
        {/* Background glow */}
        <div
          className="absolute inset-0 opacity-5"
          style={{ background: `radial-gradient(ellipse at top left, ${rank.color}, transparent 70%)` }}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div
                className="text-xs tracking-widest font-mono mb-1"
                style={{ color: 'var(--text-secondary)' }}
              >
                HUNTER RANK
              </div>
              <div
                className="text-5xl font-bold font-system rank-pulse"
                style={{ color: rank.color, textShadow: `0 0 15px ${rank.color}` }}
              >
                {rank.name === 'National Level Hunter' ? 'NL' : rank.name}
              </div>
              {rank.name === 'National Level Hunter' && (
                <div
                  className="text-xs font-mono mt-1"
                  style={{ color: rank.color }}
                >
                  National Level Hunter
                </div>
              )}
            </div>
            <div className="text-right">
              <div
                className="text-xs font-mono mb-1"
                style={{ color: 'var(--text-secondary)' }}
              >
                TOTAL EXP
              </div>
              <div
                className="text-2xl font-bold font-system"
                style={{ color: 'var(--text-primary)' }}
              >
                {profile.totalXP.toLocaleString()}
              </div>
              {nextXP !== null && (
                <div
                  className="text-xs font-mono"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  / {nextXP.toLocaleString()} EXP
                </div>
              )}
            </div>
          </div>

          {/* XP Progress Bar */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span style={{ color: 'var(--text-secondary)' }}>Progress to next rank</span>
              <span style={{ color: rank.color }}>
                {nextXP !== null ? `${Math.round(progress * 100)}%` : 'MAX'}
              </span>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
            >
              <div
                className="h-full rounded-full xp-bar-fill"
                style={{
                  width: `${progress * 100}%`,
                  background: `linear-gradient(90deg, ${rank.color}88, ${rank.color})`,
                  boxShadow: `0 0 8px ${rank.color}`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Today's Dailies */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2
            className="text-sm font-bold tracking-widest font-system"
            style={{ color: 'var(--text-secondary)' }}
          >
            TODAY'S DAILY QUESTS
          </h2>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded"
            style={{
              backgroundColor: 'rgba(6, 182, 212, 0.1)',
              color: 'var(--accent-cyan)',
              border: '1px solid rgba(6, 182, 212, 0.3)',
            }}
          >
            {pendingDailies.length} pending
          </span>
        </div>

        {pendingDailies.length === 0 ? (
          <div
            className="rounded-xl p-6 border text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="text-3xl mb-2">✅</div>
            <div
              className="text-sm font-mono"
              style={{ color: 'var(--text-secondary)' }}
            >
              All daily tasks complete. Outstanding performance, Hunter.
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {pendingDailies.map(task => (
              <DailyTaskCard
                key={task.id}
                task={task}
                domainName={getDomainName(task.domainId)}
                domainEmoji={getDomainEmoji(task.domainId)}
                onComplete={() => onCompleteTask(task.id)}
                onNavigateToDomain={() => onNavigateToDomain(task.domainId)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Domain overview mini cards */}
      {domains.length > 0 && (
        <div>
          <h2
            className="text-sm font-bold tracking-widest font-system mb-3"
            style={{ color: 'var(--text-secondary)' }}
          >
            DOMAINS
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {domains.map(domain => {
              const domainRank = getRank(domain.xp);
              const domainProgress = getXPProgress(domain.xp);
              return (
                <button
                  key={domain.id}
                  onClick={() => onNavigateToDomain(domain.id)}
                  className="rounded-xl p-3 border text-left card-hover"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{domain.emoji}</span>
                    <span
                      className="text-xs font-bold font-system"
                      style={{ color: domainRank.color }}
                    >
                      {domainRank.name === 'National Level Hunter' ? 'NL' : domainRank.name}
                    </span>
                  </div>
                  <div
                    className="text-sm font-medium truncate mb-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {domain.name}
                  </div>
                  <div
                    className="h-1 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
                  >
                    <div
                      className="h-full rounded-full xp-bar-fill"
                      style={{
                        width: `${domainProgress * 100}%`,
                        background: `linear-gradient(90deg, ${domainRank.color}88, ${domainRank.color})`,
                      }}
                    />
                  </div>
                  <div
                    className="text-xs font-mono mt-1"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {domain.xp.toLocaleString()} EXP
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

interface DailyTaskCardProps {
  task: Task;
  domainName: string;
  domainEmoji: string;
  onComplete: () => void;
  onNavigateToDomain: () => void;
}

function DailyTaskCard({ task, domainName, domainEmoji, onComplete, onNavigateToDomain }: DailyTaskCardProps) {
  return (
    <div
      className="rounded-xl p-4 border flex items-center gap-3"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border)',
      }}
    >
      <button
        onClick={onComplete}
        className="w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 active:scale-90"
        style={{
          borderColor: 'var(--accent-cyan)',
          backgroundColor: 'transparent',
        }}
      >
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: 'transparent' }}
        />
      </button>

      <div className="flex-1 min-w-0" onClick={onNavigateToDomain}>
        <div
          className="text-sm font-medium truncate"
          style={{ color: 'var(--text-primary)' }}
        >
          {task.name}
        </div>
        <div
          className="text-xs font-mono flex items-center gap-1 mt-0.5"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span>{domainEmoji}</span>
          <span>{domainName}</span>
        </div>
      </div>

      <div
        className="text-xs font-bold font-mono px-2 py-1 rounded"
        style={{
          backgroundColor: 'rgba(6, 182, 212, 0.1)',
          color: 'var(--accent-cyan)',
          border: '1px solid rgba(6, 182, 212, 0.2)',
        }}
      >
        +50 EXP
      </div>
    </div>
  );
}
