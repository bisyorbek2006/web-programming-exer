import { useState } from 'react'
import './App.css'

const blank = { name: '', email: '', track: '', level: '', message: '', consent: false }

export default function App() {
  const [values, setValues] = useState(blank)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, type, checked, value } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Enter a valid email address.'
    if (!values.track) nextErrors.track = 'Choose a field.'
    if (!values.level) nextErrors.level = 'Choose your experience level.'
    if (values.message.length > 280) nextErrors.message = 'Keep your note within 280 characters.'
    if (!values.consent) nextErrors.consent = 'Confirm the course information is correct.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setSubmitted(true)
  }

  function resetForm() {
    setValues(blank)
    setErrors({})
    setSubmitted(false)
  }

  return (
    <main>
      <header className="brandbar">
        <a href="../index.html">FIELDNOTES / LEARNING</a>
        <span>COURSE APPLICATION</span>
      </header>
      <section className="registration">
        <aside className="manifesto">
          <p>New cohort · Autumn</p>
          <h1>Make room for a <em>new skill.</em></h1>
          <div className="issue">ISSUE <strong>13.1</strong></div>
        </aside>
        <section className="form-panel" aria-labelledby="form-title">
          <header>
            <p>Admission form</p>
            <h2 id="form-title">Tell us about your path.</h2>
          </header>
          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" value={values.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} />
              {errors.name && <span className="error">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" value={values.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="track">Area of study</label>
                <select id="track" name="track" value={values.track} onChange={handleChange} aria-invalid={Boolean(errors.track)}>
                  <option value="">Choose one</option>
                  <option>Accessible interfaces</option>
                  <option>React development</option>
                  <option>Creative web design</option>
                </select>
                {errors.track && <span className="error">{errors.track}</span>}
              </div>
              <fieldset className="level">
                <legend>Experience</legend>
                {['New', 'Some', 'Advanced'].map((level) => (
                  <label key={level}>
                    <input type="radio" name="level" value={level} checked={values.level === level} onChange={handleChange} />
                    {level}
                  </label>
                ))}
                {errors.level && <span className="error">{errors.level}</span>}
              </fieldset>
            </div>
            <div className="field">
              <div className="label-row"><label htmlFor="message">A short note</label><span>{values.message.length}/280</span></div>
              <textarea id="message" name="message" value={values.message} onChange={handleChange} rows="3" />
              {errors.message && <span className="error">{errors.message}</span>}
            </div>
            <label className="consent">
              <input type="checkbox" name="consent" checked={values.consent} onChange={handleChange} />
              I confirm the details above are ready to submit.
            </label>
            {errors.consent && <span className="error consent-error">{errors.consent}</span>}
            {submitted && <p className="success" role="status">Application prepared successfully.</p>}
            <div className="actions">
              <button type="submit">Submit application</button>
              <button type="button" className="reset" onClick={resetForm}>Reset</button>
            </div>
          </form>
        </section>
      </section>
    </main>
  )
}
