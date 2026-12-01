import { useState } from 'react'
import './App.css'

const notes = [
  'Small progress is still progress.',
  'Protect the next 25 minutes.',
  'One clear task beats ten open tabs.',
]

export default function App() {
  const [minutes, setMinutes] = useState(25)
  const [sessions, setSessions] = useState(0)
  const [noteIndex, setNoteIndex] = useState(0)

  function changeMinutes(amount) {
    setMinutes((current) => Math.min(60, Math.max(5, current + amount)))
  }

  function completeSession() {
    setSessions((current) => current + 1)
    setNoteIndex((current) => (current + 1) % notes.length)
  }

  return (
    <main>
      <header className="topbar">
        <a href="../index.html" aria-label="Return to coursework">FOCUS / PULSE</a>
        <span>SESSION {sessions + 1}</span>
      </header>
      <section className="studio">
        <div className="counter-panel" aria-label="Focus timer">
          <p className="eyebrow">Today&apos;s focus window</p>
          <div className="time" aria-live="polite">{minutes}<small>MIN</small></div>
          <div className="controls">
            <button type="button" onClick={() => changeMinutes(-5)} aria-label="Decrease by 5 minutes">−5</button>
            <button type="button" className="complete" onClick={completeSession}>Complete session</button>
            <button type="button" onClick={() => changeMinutes(5)} aria-label="Increase by 5 minutes">+5</button>
          </div>
        </div>
        <aside>
          <p className="eyebrow">Momentum</p>
          <strong>{sessions}</strong>
          <span>{sessions === 1 ? 'session complete' : 'sessions complete'}</span>
          <blockquote aria-live="polite">“{notes[noteIndex]}”</blockquote>
        </aside>
      </section>
    </main>
  )
}
