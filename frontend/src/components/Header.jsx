import { ListTodo, Settings, Palette } from 'lucide-react'

export default function Header({ theme, doneCount, totalCount, onSettingsClick, onThemeClick }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: theme.primary, display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width="28" height="28" viewBox="0 0 512 512" fill="none">
            <defs>
              <linearGradient id="header-icon" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e94560"/>
                <stop offset="50%" stopColor="#f7931a"/>
                <stop offset="100%" stopColor="#9b59b6"/>
              </linearGradient>
            </defs>
            <rect width="512" height="512" rx="120" fill="url(#header-icon)"/>
            <polyline points="128,256 224,368 384,176" stroke="white" strokeWidth="52" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
          PlanIt
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={onSettingsClick}
            style={{ background: theme.surface, border: `1px solid ${theme.border}`, color: theme.text, padding: '8px 12px', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <Settings size={15} />
          </button>
          <button
            onClick={onThemeClick}
            style={{ background: theme.surface, border: `1px solid ${theme.border}`, color: theme.text, padding: '8px 12px', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <Palette size={15} />
          </button>
        </div>
      </div>
      <div style={{ color: theme.subtext, fontSize: '0.82rem', marginBottom: 22 }}>
        {doneCount}/{totalCount} tasks completed
      </div>
    </div>
  )
}

