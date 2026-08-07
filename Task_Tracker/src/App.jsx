import { useEffect, useMemo, useState } from 'react'
import './App.css'

const starterTasks = [
  { id: 1, title: 'Map the first release', description: 'Turn the product idea into three focused milestones.', priority: 'High', completed: false },
  { id: 2, title: 'Review open source projects', description: 'Find two useful examples and note what makes them work.', priority: 'Medium', completed: true },
  { id: 3, title: 'Schedule a deep work block', description: 'Protect 90 minutes for the most important task this week.', priority: 'Low', completed: false },
]

function Header() {
  return <header className="app-header"><div className="brand-mark" aria-hidden="true">✓</div><div><p className="eyebrow">Personal workspace</p><p className="brand-name">Taskly</p></div><div className="date-label">Thursday, August 7</div></header>
}

function TaskStats({ total, completed, pending }) {
  return <section className="stats" aria-label="Task statistics"><div><span className="stat-number">{total}</span><span className="stat-label">Total tasks</span></div><div><span className="stat-number">{completed}</span><span className="stat-label">Completed</span></div><div><span className="stat-number">{pending}</span><span className="stat-label">Pending</span></div></section>
}

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Medium')

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim()) return
    onAdd({ title: title.trim(), description: description.trim(), priority })
    setTitle('')
    setDescription('')
    setPriority('Medium')
  }

  return <form className="task-form" onSubmit={handleSubmit}><div className="form-heading"><div><p className="eyebrow">Make room for progress</p><h2>Add a new task</h2></div><span className="form-icon" aria-hidden="true">+</span></div><label>Task title<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs your attention?" /></label><label>Description <span>(optional)</span><textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Add a little context..." rows="3" /></label><div className="form-row"><label>Priority<select value={priority} onChange={(event) => setPriority(event.target.value)}><option>High</option><option>Medium</option><option>Low</option></select></label><button className="primary-button" type="submit">Add task <span aria-hidden="true">→</span></button></div></form>
}

function FilterButtons({ activeFilter, onChange, counts }) {
  return <div className="filters" role="group" aria-label="Filter tasks">{['All', 'Pending', 'Completed'].map((filter) => <button key={filter} className={activeFilter === filter ? 'filter-button active' : 'filter-button'} onClick={() => onChange(filter)} type="button">{filter}<span>{counts[filter]}</span></button>)}</div>
}

function TaskCard({ task, onToggle, onDelete }) {
  return <article className={task.completed ? 'task-card completed' : 'task-card'}><button className="check-button" type="button" onClick={() => onToggle(task.id)} aria-label={task.completed ? `Mark ${task.title} as pending` : `Mark ${task.title} as completed`} aria-pressed={task.completed}>{task.completed ? '✓' : ''}</button><div className="task-content"><div className="task-topline"><h3>{task.title}</h3><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span></div><p>{task.description || 'No description added.'}</p><span className={task.completed ? 'status done' : 'status'}>{task.completed ? 'Completed' : 'In progress'}</span></div><button className="delete-button" type="button" onClick={() => onDelete(task.id)} aria-label={`Delete ${task.title}`}>Delete</button></article>
}

function App() {
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('taskly-tasks')) || starterTasks } catch { return starterTasks }
  })
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => { localStorage.setItem('taskly-tasks', JSON.stringify(tasks)) }, [tasks])

  const counts = useMemo(() => ({ All: tasks.length, Completed: tasks.filter((task) => task.completed).length, Pending: tasks.filter((task) => !task.completed).length }), [tasks])
  const visibleTasks = tasks.filter((task) => activeFilter === 'All' || (activeFilter === 'Completed' ? task.completed : !task.completed))

  function addTask(task) { setTasks((current) => [{ ...task, id: Date.now(), completed: false }, ...current]) }
  function toggleTask(id) { setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task)) }
  function deleteTask(id) { setTasks((current) => current.filter((task) => task.id !== id)) }

  return <main className="app-shell"><Header /><section className="intro"><div><p className="eyebrow">Thursday focus</p><h1>Make progress<br /><em>feel visible.</em></h1></div><p className="intro-copy">A quiet place for the work that matters.<br />One clear step at a time.</p></section><TaskStats total={counts.All} completed={counts.Completed} pending={counts.Pending} /><div className="workspace"><TaskForm onAdd={addTask} /><section className="task-section"><div className="section-heading"><div><p className="eyebrow">Your queue</p><h2>Tasks</h2></div><FilterButtons activeFilter={activeFilter} onChange={setActiveFilter} counts={counts} /></div><div className="task-list">{visibleTasks.length ? visibleTasks.map((task) => <TaskCard key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />) : <div className="empty-state"><span>✓</span><h3>Nothing here yet</h3><p>Try another filter or add a new task.</p></div>}</div></section></div><footer><span>Taskly</span><span>Small steps. Real momentum.</span></footer></main>
}

export default App
