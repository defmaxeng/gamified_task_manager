import { Domain, Task, Quest } from '../types';
import { getRank, getXPProgress, getXPForNextRank, getTaskXP, isTaskCompleted, isQuestCompleted } from '../xp';

interface DomainDetailProps {
  domain: Domain;
  tasks: Task[];
  quests: Quest[];
  onBack: () => void;
  onCompleteTask: (taskId: string) => void;
  onCompleteQuest: (questId: string) => void;
  onAddTask: () => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onAddQuest: () => void;
  onEditQuest: (quest: Quest) => void;
  onDeleteQuest: (questId: string) => void;
  onEditDomain: () => void;
}

export default function DomainDetail({
  domain,
  tasks,
  quests,
  onBack,
  onCompleteTask,
  onCompleteQuest,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onAddQuest,
  onEditQuest,
  onDeleteQuest,
  onEditDomain,
}: DomainDetailProps) {
  const rank = getRank(domain.xp);
  const progress = getXPProgress(domain.xp);
  const nextXP = getXPForNextRank(domain.xp);

  const dailyTasks = tasks.filter(t => t.frequency === 'daily');
  const weeklyTasks = tasks.filter(t => t.frequency === 'weekly');
  const monthlyTasks = tasks.filter(t => t.frequency === 'monthly');

  return (
    <div className="pb-4">
      {/* Header banner */}
      <div
        className="px-4 pt-6 pb-6 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${rank.color}22, var(--bg-base))`,
          borderBottom: `1px solid ${rank.color}30`,
        }}
      >
        <div className="absolute inset-0 scanlines opacity-50" />
        <div className="relative z-10">
          {/* Back button */}
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm mb-4 transition-opacity active:opacity-60"
            style={{ color: 'var(--text-secondary)' }}
          >
            ← Back
          </button>

          <div className="flex items-start gap-4">
            {/* Domain emoji */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl border"
              style={{
                backgroundColor: `${rank.color}20`,
                borderColor: `${rank.color}50`,
                boxShadow: `0 0 20px ${rank.color}30`,
              }}
            >
              {domain.emoji}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h1
                  className="text-xl font-bold font-system"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {domain.name}
                </h1>
                <button
                  onClick={onEditDomain}
                  className="text-xs px-2 py-0.5 rounded transition-all active:scale-90"
                  style={{
                    color: 'var(--text-secondary)',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                  }}
                >
                  ✏️
                </button>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span
                  className="text-2xl font-bold font-system rank-pulse"
                  style={{ color: rank.color, textShadow: `0 0 10px ${rank.color}` }}
                >
                  {rank.name === 'National Level Hunter' ? 'NL' : rank.name} Rank
                </span>
              </div>

              {/* XP bar */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {domain.xp.toLocaleString()} EXP
                  </span>
                  {nextXP !== null ? (
                    <span style={{ color: rank.color }}>
                      {nextXP.toLocaleString()} needed
                    </span>
                  ) : (
                    <span style={{ color: rank.color }}>MAX RANK</span>
                  )}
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
        </div>
      </div>

      <div className="px-4 pt-4 space-y-6">
        {/* Tasks section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2
              className="text-sm font-bold tracking-widest font-system"
              style={{ color: 'var(--text-secondary)' }}
            >
              TASKS
            </h2>
            <button
              onClick={onAddTask}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-bold font-system transition-all active:scale-95"
              style={{
                backgroundColor: 'rgba(6, 182, 212, 0.1)',
                borderColor: 'rgba(6, 182, 212, 0.3)',
                color: 'var(--accent-cyan)',
              }}
            >
              + Add Task
            </button>
          </div>

          {tasks.length === 0 ? (
            <EmptyState
              icon="📋"
              message="No tasks yet. Add recurring tasks to earn EXP daily."
              action={{ label: 'Add Task', onClick: onAddTask }}
            />
          ) : (
            <div className="space-y-4">
              {dailyTasks.length > 0 && (
                <TaskGroup
                  label="Daily"
                  tasks={dailyTasks}
                  onComplete={onCompleteTask}
                  onEdit={onEditTask}
                  onDelete={onDeleteTask}
                />
              )}
              {weeklyTasks.length > 0 && (
                <TaskGroup
                  label="Weekly"
                  tasks={weeklyTasks}
                  onComplete={onCompleteTask}
                  onEdit={onEditTask}
                  onDelete={onDeleteTask}
                />
              )}
              {monthlyTasks.length > 0 && (
                <TaskGroup
                  label="Monthly"
                  tasks={monthlyTasks}
                  onComplete={onCompleteTask}
                  onEdit={onEditTask}
                  onDelete={onDeleteTask}
                />
              )}
            </div>
          )}
        </div>

        {/* Quests section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2
              className="text-sm font-bold tracking-widest font-system"
              style={{ color: 'var(--text-secondary)' }}
            >
              QUESTS
            </h2>
            <button
              onClick={onAddQuest}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-bold font-system transition-all active:scale-95"
              style={{
                backgroundColor: 'rgba(251, 191, 36, 0.1)',
                borderColor: 'rgba(251, 191, 36, 0.3)',
                color: 'var(--accent-gold)',
              }}
            >
              + Add Quest
            </button>
          </div>

          {quests.length === 0 ? (
            <EmptyState
              icon="⚔️"
              message="No quests yet. Create milestone challenges to earn bonus EXP."
              action={{ label: 'Add Quest', onClick: onAddQuest }}
            />
          ) : (
            <div className="space-y-3">
              {quests.map(quest => (
                <QuestCard
                  key={quest.id}
                  quest={quest}
                  onComplete={() => onCompleteQuest(quest.id)}
                  onEdit={() => onEditQuest(quest)}
                  onDelete={() => onDeleteQuest(quest.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Task group by frequency
interface TaskGroupProps {
  label: string;
  tasks: Task[];
  onComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function TaskGroup({ label, tasks, onComplete, onEdit, onDelete }: TaskGroupProps) {
  const freq = label.toLowerCase() as 'daily' | 'weekly' | 'monthly';
  const badgeClass = `badge-${freq}`;

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-xs px-2 py-0.5 rounded-full font-mono font-bold ${badgeClass}`}>
          {label}
        </span>
        <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border)' }} />
      </div>
      <div className="space-y-2">
        {tasks.map(task => {
          const completed = isTaskCompleted(task.lastCompleted, freq);
          const xp = getTaskXP(task.frequency, task.xpOverride);
          return (
            <div
              key={task.id}
              className="rounded-xl p-3 border flex items-center gap-3 transition-all duration-200"
              style={{
                backgroundColor: completed ? 'rgba(255,255,255,0.02)' : 'var(--bg-card)',
                borderColor: completed ? 'rgba(255,255,255,0.05)' : 'var(--border)',
                opacity: completed ? 0.6 : 1,
              }}
            >
              <button
                onClick={() => !completed && onComplete(task.id)}
                disabled={completed}
                className="w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 active:scale-90"
                style={{
                  borderColor: completed ? '#22c55e' : 'var(--accent-cyan)',
                  backgroundColor: completed ? 'rgba(34, 197, 94, 0.2)' : 'transparent',
                  cursor: completed ? 'default' : 'pointer',
                }}
              >
                {completed && (
                  <span className="text-xs" style={{ color: '#22c55e' }}>✓</span>
                )}
              </button>

              <div className="flex-1 min-w-0">
                <div
                  className="text-sm font-medium"
                  style={{
                    color: completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                    textDecoration: completed ? 'line-through' : 'none',
                  }}
                >
                  {task.name}
                </div>
                {completed && (
                  <div className="text-xs font-mono" style={{ color: '#22c55e' }}>
                    Complete ✓
                  </div>
                )}
              </div>

              <div
                className="text-xs font-bold font-mono px-2 py-1 rounded"
                style={{
                  backgroundColor: 'rgba(124, 58, 237, 0.1)',
                  color: 'var(--accent-purple)',
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                }}
              >
                +{xp}
              </div>

              <div className="flex gap-1">
                <button
                  onClick={() => onEdit(task)}
                  className="w-7 h-7 rounded flex items-center justify-center text-xs transition-all active:scale-90"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  ✏️
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete task "${task.name}"?`)) onDelete(task.id);
                  }}
                  className="w-7 h-7 rounded flex items-center justify-center text-xs transition-all active:scale-90"
                  style={{ color: '#ef4444' }}
                >
                  ✕
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Quest card with gold border
interface QuestCardProps {
  quest: Quest;
  onComplete: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

function QuestCard({ quest, onComplete, onEdit, onDelete }: QuestCardProps) {
  const completed = isQuestCompleted(quest);
  const completedCount = quest.completedAt?.length ?? 0;

  return (
    <div
      className="rounded-xl border relative overflow-hidden"
      style={{
        backgroundColor: completed ? 'rgba(251, 191, 36, 0.03)' : 'var(--bg-card)',
        borderColor: completed ? 'rgba(251, 191, 36, 0.2)' : '#fbbf24',
        boxShadow: completed ? 'none' : '0 0 10px rgba(251, 191, 36, 0.15)',
        opacity: completed ? 0.65 : 1,
      }}
    >
      {/* Gold shimmer top line */}
      {!completed && (
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: 'linear-gradient(90deg, transparent, #fbbf24, transparent)' }}
        />
      )}

      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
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
              {quest.repeatable && (
                <span
                  className="text-xs font-mono px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor: 'rgba(124, 58, 237, 0.1)',
                    color: 'var(--accent-purple)',
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                  }}
                >
                  REPEATABLE
                </span>
              )}
            </div>
            <div
              className="text-base font-bold mb-1"
              style={{ color: completed ? 'var(--text-secondary)' : 'var(--text-primary)' }}
            >
              {quest.name}
            </div>
            {quest.repeatable && completedCount > 0 && (
              <div
                className="text-xs font-mono"
                style={{ color: 'var(--text-secondary)' }}
              >
                Completed {completedCount}x
              </div>
            )}
          </div>

          <div className="flex flex-col items-end gap-2">
            <div
              className="text-sm font-bold font-mono"
              style={{ color: '#fbbf24' }}
            >
              +{quest.xp.toLocaleString()} EXP
            </div>
            <div className="flex gap-1">
              <button
                onClick={onEdit}
                className="w-7 h-7 rounded flex items-center justify-center text-xs transition-all active:scale-90"
                style={{ color: 'var(--text-secondary)' }}
              >
                ✏️
              </button>
              <button
                onClick={() => {
                  if (confirm(`Delete quest "${quest.name}"?`)) onDelete();
                }}
                className="w-7 h-7 rounded flex items-center justify-center text-xs transition-all active:scale-90"
                style={{ color: '#ef4444' }}
              >
                ✕
              </button>
            </div>
          </div>
        </div>

        {/* Complete button */}
        {(!completed || quest.repeatable) && (
          <button
            onClick={onComplete}
            className="mt-3 w-full py-2.5 rounded-lg text-sm font-bold tracking-wider font-system border transition-all duration-200 active:scale-95"
            style={{
              backgroundColor: 'rgba(251, 191, 36, 0.1)',
              borderColor: 'rgba(251, 191, 36, 0.4)',
              color: '#fbbf24',
            }}
          >
            ⚔️ COMPLETE QUEST
          </button>
        )}
        {completed && !quest.repeatable && (
          <div
            className="mt-3 w-full py-2 text-center text-sm font-mono rounded-lg"
            style={{
              backgroundColor: 'rgba(34, 197, 94, 0.05)',
              color: '#22c55e',
              border: '1px solid rgba(34, 197, 94, 0.2)',
            }}
          >
            ✓ QUEST COMPLETED
          </div>
        )}
      </div>
    </div>
  );
}

// Empty state
interface EmptyStateProps {
  icon: string;
  message: string;
  action: { label: string; onClick: () => void };
}

function EmptyState({ icon, message, action }: EmptyStateProps) {
  return (
    <div
      className="rounded-xl p-6 border text-center"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="text-3xl mb-2">{icon}</div>
      <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>{message}</p>
      <button
        onClick={action.onClick}
        className="px-4 py-2 rounded-lg border text-sm font-bold font-system transition-all active:scale-95"
        style={{
          backgroundColor: 'rgba(124, 58, 237, 0.1)',
          borderColor: 'var(--accent-purple)',
          color: 'var(--text-primary)',
        }}
      >
        {action.label}
      </button>
    </div>
  );
}
