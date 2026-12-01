import { useState } from 'react'
import './App.css'

const initialTasks = [
  { id: 1, title: 'Sketch the homepage direction', done: true },
  { id: 2, title: 'Review component patterns', done: false },
  { id: 3, title: 'Prepare Friday demo', done: false },
]

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [draft, setDraft] = useState('')
  const completed = tasks.filter((task) => task.done).length
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0

  function addTask(event) {
    event.preventDefault()
    const title = draft.trim()
    if (!title) return
    setTasks((current) => [...current, { id: Date.now(), title, done: false }])
    setDraft('')
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task))
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <main>
      <aside className="rail">
        <a className="mark" href="../index.html" aria-label="Return to coursework">NS</a>
        <span>12.2</span>
      </aside>
      <section className="workspace">
        <header>
          <div>
            <p className="eyebrow">Monday / Personal board</p>
            <h1>Today&apos;s work</h1>
          </div>
          <div className="progress" aria-label={`${progress}% of tasks complete`}>
            <strong>{progress}%</strong>
            <div><span style={{ width: `${progress}%` }} /></div>
          </div>
        </header>
        <form onSubmit={addTask} className="task-form">
          <label htmlFor="task">New task</label>
          <div>
            <input id="task" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="What needs attention?" />
            <button type="submit">Add task</button>
          </div>
        </form>
        <div className="summary">
          <span>{tasks.length} open items</span>
          <span>{completed} completed</span>
        </div>
        <ul className="task-list" aria-label="Task list">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? 'done' : ''}>
              <button className="check" type="button" onClick={() => toggleTask(task.id)} aria-label={`${task.done ? 'Mark incomplete' : 'Complete'}: ${task.title}`}>
                {task.done ? '✓' : ''}
              </button>
              <span className="task-title">{task.title}</span>
              <button className="delete" type="button" onClick={() => deleteTask(task.id)} aria-label={`Delete ${task.title}`}>×</button>
            </li>
          ))}
        </ul>
        {!tasks.length && <p className="empty">The board is clear. Add a task to begin.</p>}
      </section>
    </main>
  )
}
