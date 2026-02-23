import { useState, useCallback } from 'react'
import axios from 'axios'

const API = 'http://127.0.0.1:4567'

export function useTodos() {
  const [todos, setTodos] = useState([])

  const fetchTodos = useCallback(async () => {
    const res = await axios.get(`${API}/todos`)
    setTodos(res.data)
    return res.data
  }, [])

  const addTodo = useCallback(async ({ task, category, priority, dueTime, duration }) => {
    if (!task.trim()) return
    await axios.post(`${API}/todos`, {
      task,
      category,
      priority,
      due_time: dueTime || null,
      duration_minutes: duration ? parseInt(duration) : null,
    })
    await fetchTodos()
  }, [fetchTodos])

  const toggleDone = useCallback(async (todo) => {
    await axios.put(`${API}/todos/${todo.id}`, { done: !todo.done })
    await fetchTodos()
  }, [fetchTodos])

  const markDone = useCallback(async (todo) => {
    await axios.put(`${API}/todos/${todo.id}`, { done: true })
    await fetchTodos()
  }, [fetchTodos])

  const deleteTodo = useCallback(async (id) => {
    await axios.delete(`${API}/todos/${id}`)
    await fetchTodos()
  }, [fetchTodos])

  return { todos, fetchTodos, addTodo, toggleDone, markDone, deleteTodo }
}

