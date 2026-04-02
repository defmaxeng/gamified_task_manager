import { useState, useEffect, useCallback } from 'react';
import { Domain, Task, Quest, HunterProfile } from './types';
import {
  getDomains, saveDomains,
  getTasks, saveTasks,
  getQuests, saveQuests,
  getProfile, saveProfile,
  updateStreak,
} from './store';
import { getRank, getTaskXP, isQuestCompleted } from './xp';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import DomainList from './components/DomainList';
import DomainDetail from './components/DomainDetail';
import BottomNav from './components/BottomNav';
import LevelUpOverlay from './components/LevelUpOverlay';
import QuestCompleteOverlay from './components/QuestCompleteOverlay';
import AddDomain from './components/modals/AddDomain';
import AddTask from './components/modals/AddTask';
import AddQuest from './components/modals/AddQuest';

export type Screen = 'dashboard' | 'domains' | 'domain-detail';

export interface LevelUpInfo {
  oldRank: string;
  newRank: string;
  color: string;
}

export interface QuestCompleteInfo {
  questName: string;
  xp: number;
}

export default function App() {
  const [profile, setProfile] = useState<HunterProfile>(() => getProfile());
  const [domains, setDomains] = useState<Domain[]>(() => getDomains());
  const [tasks, setTasks] = useState<Task[]>(() => getTasks());
  const [quests, setQuests] = useState<Quest[]>(() => getQuests());

  const [screen, setScreen] = useState<Screen>('dashboard');
  const [selectedDomainId, setSelectedDomainId] = useState<string | null>(null);

  const [levelUpInfo, setLevelUpInfo] = useState<LevelUpInfo | null>(null);
  const [questCompleteInfo, setQuestCompleteInfo] = useState<QuestCompleteInfo | null>(null);

  // Modal states
  const [showAddDomain, setShowAddDomain] = useState(false);
  const [editingDomain, setEditingDomain] = useState<Domain | null>(null);
  const [showAddTask, setShowAddTask] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showAddQuest, setShowAddQuest] = useState(false);
  const [editingQuest, setEditingQuest] = useState<Quest | null>(null);

  // Update streak on load
  useEffect(() => {
    const updated = updateStreak(profile);
    if (updated !== profile) {
      setProfile(updated);
      saveProfile(updated);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistProfile = useCallback((p: HunterProfile) => {
    setProfile(p);
    saveProfile(p);
  }, []);

  const persistDomains = useCallback((d: Domain[]) => {
    setDomains(d);
    saveDomains(d);
  }, []);

  const persistTasks = useCallback((t: Task[]) => {
    setTasks(t);
    saveTasks(t);
  }, []);

  const persistQuests = useCallback((q: Quest[]) => {
    setQuests(q);
    saveQuests(q);
  }, []);

  // Award XP and check for level up
  const awardXP = useCallback((xpAmount: number, domainId: string) => {
    setProfile(prev => {
      const oldRank = getRank(prev.totalXP);
      const newTotal = prev.totalXP + xpAmount;
      const newRank = getRank(newTotal);
      const updated = { ...prev, totalXP: newTotal };
      saveProfile(updated);
      if (newRank.name !== oldRank.name) {
        setLevelUpInfo({ oldRank: oldRank.name, newRank: newRank.name, color: newRank.color });
      }
      return updated;
    });

    setDomains(prev => {
      const updated = prev.map(d =>
        d.id === domainId ? { ...d, xp: d.xp + xpAmount } : d
      );
      saveDomains(updated);
      return updated;
    });
  }, []);

  // Complete a task
  const completeTask = useCallback((taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    const xp = getTaskXP(task.frequency, task.xpOverride);
    const now = new Date().toISOString();
    const updated = tasks.map(t => t.id === taskId ? { ...t, lastCompleted: now } : t);
    persistTasks(updated);
    awardXP(xp, task.domainId);
    // Update streak
    setProfile(prev => {
      const p = updateStreak(prev);
      saveProfile(p);
      return p;
    });
  }, [tasks, persistTasks, awardXP]);

  // Complete a quest
  const completeQuest = useCallback((questId: string) => {
    const quest = quests.find(q => q.id === questId);
    if (!quest) return;
    if (isQuestCompleted(quest)) return;
    const now = new Date().toISOString();
    const updated = quests.map(q =>
      q.id === questId
        ? { ...q, completedAt: [...(q.completedAt ?? []), now] }
        : q
    );
    persistQuests(updated);
    awardXP(quest.xp, quest.domainId);
    setQuestCompleteInfo({ questName: quest.name, xp: quest.xp });
    setProfile(prev => {
      const p = updateStreak(prev);
      saveProfile(p);
      return p;
    });
  }, [quests, persistQuests, awardXP]);

  // Domain CRUD
  const addDomain = useCallback((domain: Domain) => {
    persistDomains([...domains, domain]);
  }, [domains, persistDomains]);

  const updateDomain = useCallback((domain: Domain) => {
    persistDomains(domains.map(d => d.id === domain.id ? domain : d));
  }, [domains, persistDomains]);

  const deleteDomain = useCallback((domainId: string) => {
    persistDomains(domains.filter(d => d.id !== domainId));
    persistTasks(tasks.filter(t => t.domainId !== domainId));
    persistQuests(quests.filter(q => q.domainId !== domainId));
    if (selectedDomainId === domainId) {
      setScreen('domains');
      setSelectedDomainId(null);
    }
  }, [domains, tasks, quests, persistDomains, persistTasks, persistQuests, selectedDomainId]);

  // Task CRUD
  const addTask = useCallback((task: Task) => {
    persistTasks([...tasks, task]);
  }, [tasks, persistTasks]);

  const updateTask = useCallback((task: Task) => {
    persistTasks(tasks.map(t => t.id === task.id ? task : t));
  }, [tasks, persistTasks]);

  const deleteTask = useCallback((taskId: string) => {
    persistTasks(tasks.filter(t => t.id !== taskId));
  }, [tasks, persistTasks]);

  // Quest CRUD
  const addQuest = useCallback((quest: Quest) => {
    persistQuests([...quests, quest]);
  }, [quests, persistQuests]);

  const updateQuest = useCallback((quest: Quest) => {
    persistQuests(quests.map(q => q.id === quest.id ? quest : q));
  }, [quests, persistQuests]);

  const deleteQuest = useCallback((questId: string) => {
    persistQuests(quests.filter(q => q.id !== questId));
  }, [quests, persistQuests]);

  const navigateToDomain = useCallback((domainId: string) => {
    setSelectedDomainId(domainId);
    setScreen('domain-detail');
  }, []);

  // Onboarding
  if (!profile.onboardingDone) {
    return (
      <Onboarding
        onComplete={() => {
          const p = { ...profile, onboardingDone: true };
          persistProfile(p);
        }}
      />
    );
  }

  const selectedDomain = domains.find(d => d.id === selectedDomainId) ?? null;

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: 'var(--bg-base)' }}>
      {/* Main content */}
      <main className="flex-1 overflow-y-auto pb-20">
        {screen === 'dashboard' && (
          <Dashboard
            profile={profile}
            domains={domains}
            tasks={tasks}
            onCompleteTask={completeTask}
            onNavigateToDomain={navigateToDomain}
          />
        )}
        {screen === 'domains' && (
          <DomainList
            domains={domains}
            tasks={tasks}
            quests={quests}
            onNavigateToDomain={navigateToDomain}
            onAddDomain={() => { setEditingDomain(null); setShowAddDomain(true); }}
            onEditDomain={(d) => { setEditingDomain(d); setShowAddDomain(true); }}
            onDeleteDomain={deleteDomain}
          />
        )}
        {screen === 'domain-detail' && selectedDomain && (
          <DomainDetail
            domain={selectedDomain}
            tasks={tasks.filter(t => t.domainId === selectedDomain.id)}
            quests={quests.filter(q => q.domainId === selectedDomain.id)}
            onBack={() => setScreen('domains')}
            onCompleteTask={completeTask}
            onCompleteQuest={completeQuest}
            onAddTask={() => { setEditingTask(null); setShowAddTask(true); }}
            onEditTask={(t) => { setEditingTask(t); setShowAddTask(true); }}
            onDeleteTask={deleteTask}
            onAddQuest={() => { setEditingQuest(null); setShowAddQuest(true); }}
            onEditQuest={(q) => { setEditingQuest(q); setShowAddQuest(true); }}
            onDeleteQuest={deleteQuest}
            onEditDomain={() => { setEditingDomain(selectedDomain); setShowAddDomain(true); }}
          />
        )}
      </main>

      {/* Bottom nav */}
      <BottomNav screen={screen} onNavigate={setScreen} />

      {/* Modals */}
      {showAddDomain && (
        <AddDomain
          domain={editingDomain}
          onSave={(d) => {
            if (editingDomain) updateDomain(d);
            else addDomain(d);
            setShowAddDomain(false);
            setEditingDomain(null);
          }}
          onClose={() => { setShowAddDomain(false); setEditingDomain(null); }}
        />
      )}

      {showAddTask && selectedDomain && (
        <AddTask
          task={editingTask}
          domainId={selectedDomain.id}
          onSave={(t) => {
            if (editingTask) updateTask(t);
            else addTask(t);
            setShowAddTask(false);
            setEditingTask(null);
          }}
          onClose={() => { setShowAddTask(false); setEditingTask(null); }}
        />
      )}

      {showAddQuest && selectedDomain && (
        <AddQuest
          quest={editingQuest}
          domainId={selectedDomain.id}
          onSave={(q) => {
            if (editingQuest) updateQuest(q);
            else addQuest(q);
            setShowAddQuest(false);
            setEditingQuest(null);
          }}
          onClose={() => { setShowAddQuest(false); setEditingQuest(null); }}
        />
      )}

      {/* Overlays */}
      {levelUpInfo && (
        <LevelUpOverlay
          info={levelUpInfo}
          onDone={() => setLevelUpInfo(null)}
        />
      )}

      {questCompleteInfo && (
        <QuestCompleteOverlay
          info={questCompleteInfo}
          onDone={() => setQuestCompleteInfo(null)}
        />
      )}
    </div>
  );
}
