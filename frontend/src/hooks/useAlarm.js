import { useEffect, useRef, useCallback } from 'react'
import { nowHHMM, sessionEndHHMM } from '../utils/time'
import { playFallbackAlarm } from '../utils/audio'
import { loadSoundFromDB } from '../utils/db'
import axios from 'axios'

const API = 'http://127.0.0.1:4567'

export function useAlarm({ onAlarm, onMarkDone }) {
  const firedRef = useRef(new Set())
  const audioRef = useRef(null)

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
  }, [])

  const triggerAlarm = useCallback(async (todo, isSessionEnd) => {
    // 1. Show popup IMMEDIATELY — before anything else
    onAlarm({ todo, isSessionEnd })

    // 2. Then play sound
    const blob = await loadSoundFromDB()
    if (blob) {
      try {
        const url = URL.createObjectURL(blob)
        const audio = new Audio(url)
        audio.loop = true
        audio.volume = 1.0
        audioRef.current = audio
        await audio.play()
      } catch {
        playFallbackAlarm()
      }
    } else {
      playFallbackAlarm()
    }

    // 3. Browser notification
    if (Notification.permission === 'granted') {
      new Notification(
        isSessionEnd ? `Session ended: ${todo.task}` : `Task Due: ${todo.task}`,
        { body: isSessionEnd ? 'Your session has ended.' : `${todo.category} · ${todo.priority} priority` }
      )
    }
  }, [onAlarm])

  // Check every 10 seconds
  useEffect(() => {
    const check = async () => {
      const hhmm = nowHHMM()
      const res = await axios.get(`${API}/todos`)
      const todos = res.data

      for (const todo of todos) {
        if (todo.done) continue

        // Due time alarm
        const dueKey = `due_${todo.id}`
        if (todo.due_time && todo.due_time === hhmm && !firedRef.current.has(dueKey)) {
          firedRef.current.add(dueKey)
          if (!todo.duration_minutes) await onMarkDone(todo)
          await triggerAlarm(todo, false)
          return
        }

        // Session end alarm
        const endKey = `end_${todo.id}`
        const endTime = sessionEndHHMM(todo.due_time, todo.duration_minutes)
        if (endTime && endTime === hhmm && !firedRef.current.has(endKey)) {
          firedRef.current.add(endKey)
          await onMarkDone(todo)
          await triggerAlarm(todo, true)
          return
        }
      }
    }

    check()
    const id = setInterval(check, 10000)
    return () => clearInterval(id)
  }, [triggerAlarm, onMarkDone])

  return { stopAudio }
}

