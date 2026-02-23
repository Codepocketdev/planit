import { Settings, X, Upload, AlarmClock, Timer } from 'lucide-react'
import { saveSoundToDB } from '../utils/db'
import { nowHHMM } from '../utils/time'

export default function SettingsPanel({ theme, cycleSpeed, customSoundName, onCycleSpeedChange, onSoundUpload, onTestAlarm, onTestSession, onClose }) {
  const handleUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    await saveSoundToDB(file)
    onSoundUpload(file.name)
  }

  const s = {
    panel: { position: 'fixed', top: 0, right: 0, bottom: 0, width: '85%', maxWidth: 340, background: theme.surface, borderLeft: `1px solid ${theme.border}`, padding: 24, zIndex: 200, overflowY: 'auto' },
    title: { fontSize: '1.1rem', fontWeight: 'bold', color: theme.primary, marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    label: { color: theme.subtext, fontSize: '0.75rem', marginBottom: 6, marginTop: 18, letterSpacing: 1.5 },
    row: { background: theme.card, borderRadius: 8, padding: '12px 14px', border: `1px solid ${theme.border}` },
    uploadBtn: { width: '100%', padding: '10px', borderRadius: 8, border: `1px dashed ${theme.border}`, background: 'none', color: theme.text, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: '0.9rem', boxSizing: 'border-box' },
    speedBtns: { display: 'flex', gap: 8, flexWrap: 'wrap' },
    speedBtn: (val) => ({ padding: '8px 14px', borderRadius: 8, border: 'none', background: cycleSpeed === val ? theme.primary : theme.card, color: cycleSpeed === val ? '#fff' : theme.text, cursor: 'pointer', fontSize: '0.85rem' }),
  }

  return (
    <div style={s.panel}>
      <div style={s.title}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Settings size={18} /> Settings
        </span>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: theme.text, cursor: 'pointer' }}>
          <X size={20} />
        </button>
      </div>

      <div style={s.label}>ALARM SOUND</div>
      <div style={s.row}>
        <label style={{ cursor: 'pointer', display: 'block' }}>
          <div style={s.uploadBtn}>
            <Upload size={16} />
            {customSoundName || 'Upload alarm sound'}
          </div>
          <input type="file" accept="audio/*" onChange={handleUpload} style={{ display: 'none' }} />
        </label>
        {customSoundName && (
          <div style={{ fontSize: '0.75rem', color: theme.subtext, marginTop: 8 }}>
            Current: {customSoundName}
          </div>
        )}
        <div style={{ fontSize: '0.72rem', color: theme.subtext, marginTop: 6 }}>
          MP3, WAV, OGG supported. Falls back to built-in tone if none set.
        </div>
      </div>

      <div style={s.label}>COLOR CYCLE SPEED</div>
      <div style={s.row}>
        <div style={s.speedBtns}>
          {[
            { label: 'Fast', val: 300 },
            { label: 'Medium', val: 700 },
            { label: 'Normal', val: 1000 },
            { label: 'Slow', val: 2000 },
            { label: 'Very Slow', val: 3000 },
          ].map(opt => (
            <button key={opt.val} style={s.speedBtn(opt.val)} onClick={() => onCycleSpeedChange(opt.val)}>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div style={s.label}>TEST ALARMS</div>
      <div style={s.row}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            style={{ ...s.uploadBtn, borderStyle: 'solid', borderColor: theme.primary, color: theme.primary }}
            onClick={() => { onTestAlarm(); onClose() }}
          >
            <AlarmClock size={16} /> Test Due Alarm
          </button>
          <button
            style={{ ...s.uploadBtn, borderStyle: 'solid', borderColor: '#f7931a', color: '#f7931a' }}
            onClick={() => { onTestSession(); onClose() }}
          >
            <Timer size={16} /> Test Session End
          </button>
        </div>
      </div>
    </div>
  )
}

