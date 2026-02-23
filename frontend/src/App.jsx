import { useState, useEffect, useCallback } from 'react'
import { themes } from './constants/themes'
import { useTodos } from './hooks/useTodos'
import { useAlarm } from './hooks/useAlarm'
import { nowHHMM } from './utils/time'

import SplashScreen from './components/SplashScreen'
import Header from './components/Header'
import AddTodoCard from './components/AddTodoCard'
import TodoList from './components/TodoList'
import ThemePanel from './components/ThemePanel'
import SettingsPanel from './components/SettingsPanel'
import AlarmModal from './components/AlarmModal'

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [themeName, setThemeName] = useState(() => localStorage.getItem('theme') || 'midnight')
  const [filter, setFilter] = useState('all')
  const [showThemes, setShowThemes] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [alarmModal, setAlarmModal] = useState(null)
  const [cycleSpeed, setCycleSpeed] = useState(() => parseInt(localStorage.getItem('cycleSpeed') || '1000'))
  const [customSoundName, setCustomSoundName] = useState(() => localStorage.getItem('customSoundName') || '')

  const theme = themes[themeName]
  const { todos, fetchTodos, addTodo, toggleDone, markDone, deleteTodo } = useTodos()

  const { stopAudio } = useAlarm({
    onAlarm: (alarm) => setAlarmModal(alarm),
    onMarkDone: markDone,
  })

  useEffect(() => { fetchTodos() }, [fetchTodos])

  useEffect(() => {
    document.body.style.background = theme.bg
    document.body.style.margin = '0'
    document.body.style.padding = '0'
  }, [theme])

  useEffect(() => { Notification.requestPermission() }, [])

  const changeTheme = (name) => {
    setThemeName(name)
    localStorage.setItem('theme', name)
    document.body.style.background = themes[name].bg
    setShowThemes(false)
  }

  const saveCycleSpeed = (val) => {
    setCycleSpeed(val)
    localStorage.setItem('cycleSpeed', String(val))
  }

  const dismissAlarm = () => {
    stopAudio()
    setAlarmModal(null)
  }

  const snoozeAlarm = (minutes) => {
    stopAudio()
    setAlarmModal(null)
  }

  const handleTestAlarm = () => {
    setAlarmModal({
      todo: { task: 'Test Task', due_time: nowHHMM(), category: 'general', priority: 'high', duration_minutes: null },
      isSessionEnd: false,
    })
  }

  const handleTestSession = () => {
    setAlarmModal({
      todo: { task: 'Deep Work Session', due_time: '09:00', category: 'work', priority: 'high', duration_minutes: 60 },
      isSessionEnd: true,
    })
  }

  const doneCount = todos.filter(t => t.done).length

  return (
    <>
      {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}

      {alarmModal && (
        <AlarmModal
          alarm={alarmModal}
          onDismiss={dismissAlarm}
          onSnooze={snoozeAlarm}
          cycleSpeed={cycleSpeed}
        />
      )}

      {showSettings && (
        <SettingsPanel
          theme={theme}
          cycleSpeed={cycleSpeed}
          customSoundName={customSoundName}
          onCycleSpeedChange={saveCycleSpeed}
          onSoundUpload={(name) => {
            setCustomSoundName(name)
            localStorage.setItem('customSoundName', name)
          }}
          onTestAlarm={handleTestAlarm}
          onTestSession={handleTestSession}
          onClose={() => setShowSettings(false)}
        />
      )}

      <div style={{ minHeight: '100vh', background: theme.bg, color: theme.text, fontFamily: 'Arial, sans-serif', transition: 'all 0.3s' }}>
        <div style={{ maxWidth: 540, margin: '0 auto', padding: '24px 16px' }}>

          <Header
            theme={theme}
            doneCount={doneCount}
            totalCount={todos.length}
            onSettingsClick={() => { setShowSettings(!showSettings); setShowThemes(false) }}
            onThemeClick={() => { setShowThemes(!showThemes); setShowSettings(false) }}
          />

          {showThemes && (
            <ThemePanel
              currentTheme={themeName}
              onChangeTheme={changeTheme}
            />
          )}

          <AddTodoCard
            theme={theme}
            onAdd={addTodo}
          />

          <TodoList
            todos={todos}
            theme={theme}
            filter={filter}
            onFilterChange={setFilter}
            onToggle={toggleDone}
            onDelete={deleteTodo}
          />

        </div>
      </div>
    </>
  )
}

