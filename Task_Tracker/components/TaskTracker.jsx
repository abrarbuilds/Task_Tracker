'use client'

import { useEffect, useMemo, useState } from 'react'
import Header from './Header'
import TaskStats from './TaskStats'
import FilterButtons from './FilterButtons'
import TaskForm from './TaskForm'
import TaskList from './TaskList'
import Footer from './Footer'

const defaultTasks = [
  {
    id: 1,
    title: 'Learn Next.js components',
    description: 'Split the task tracker into reusable UI components.',
    completed: false,
    priority: 'High',
  },
  {
    id: 2,
    title: 'Explore open source repositories',
    description: 'Find three interesting repositories in your domain.',
    completed: true,
    priority: 'Medium',
  },
  {
    id: 3,
    title: 'Build the Task Tracker UI',
    description: 'Use state, props, conditional rendering, and lists.',
    completed: false,
    priority: 'Low',
  },
]

const STORAGE_KEY = 'task-tracker-tasks'

export default function TaskTracker() {
  const [tasks, setTasks] = useState(defaultTasks)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        setTasks(JSON.parse(saved))
      } catch (error) {
        console.error('Unable to parse tasks from localStorage', error)
      }
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount

  const filteredTasks = useMemo(() => {
    if (filter === 'completed') return tasks.filter((task) => task.completed)
    if (filter === 'pending') return tasks.filter((task) => !task.completed)
    return tasks
  }, [tasks, filter])

  const handleAddTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      title: taskData.title.trim(),
      description: taskData.description.trim(),
      priority: taskData.priority,
      completed: false,
    }

    setTasks((currentTasks) => [newTask, ...currentTasks])
    setFilter('all')
  }

  const handleToggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const handleDeleteTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  return (
    <section className="tracker">
      <Header />

      <div className="top-panel">
        <TaskStats total={tasks.length} completed={completedCount} pending={pendingCount} />
        <FilterButtons filter={filter} setFilter={setFilter} />
      </div>

      <TaskForm onAddTask={handleAddTask} />
      <TaskList tasks={filteredTasks} onToggleTask={handleToggleTask} onDeleteTask={handleDeleteTask} />
      <Footer />
    </section>
  )
}
