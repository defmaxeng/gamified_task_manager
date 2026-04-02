import { Screen } from '../App';

interface BottomNavProps {
  screen: Screen;
  onNavigate: (screen: Screen) => void;
}

export default function BottomNav({ screen, onNavigate }: BottomNavProps) {
  const tabs: { id: Screen; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: '⚔️' },
    { id: 'domains', label: 'Domains', icon: '🗺️' },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 flex border-t"
      style={{
        backgroundColor: 'rgba(10, 10, 15, 0.95)',
        backdropFilter: 'blur(12px)',
        borderColor: 'var(--border)',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.5)',
      }}
    >
      {tabs.map(tab => {
        const isActive = screen === tab.id || (screen === 'domain-detail' && tab.id === 'domains');
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className="flex-1 relative flex flex-col items-center justify-center py-3 gap-1 transition-all duration-200"
            style={{ minHeight: '56px' }}
          >
            <span className="text-xl">{tab.icon}</span>
            <span
              className="text-xs font-mono tracking-widest transition-colors duration-200"
              style={{
                color: isActive ? 'var(--accent-purple)' : 'var(--text-secondary)',
                fontSize: '10px',
              }}
            >
              {tab.label.toUpperCase()}
            </span>
            {isActive && (
              <div
                className="absolute bottom-0 w-12 h-0.5 rounded-t"
                style={{ backgroundColor: 'var(--accent-purple)' }}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
