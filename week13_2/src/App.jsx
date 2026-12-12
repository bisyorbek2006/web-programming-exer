import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { projects } from './data.js'
import './App.css'

function AssignmentChecklist() {
  return (
    <section className="page-section" aria-labelledby="checklist-title">
      <p className="eyebrow">Week 13.2 assignments</p>
      <h1 id="checklist-title">Assignment Checklist</h1>
      <nav className="assignment-checklist" aria-label="Assignment parts">
        <Link to="/multi-step-registration"><span>Part A</span><strong>Multi-Step Registration</strong></Link>
        <Link to="/student-profile-editor"><span>Part B</span><strong>Student Profile Editor</strong></Link>
        <Link to="/study-guide"><span>Part C</span><strong>Study Guide</strong></Link>
        <Link to="/video-lecture"><span>Part D</span><strong>Video Lecture</strong></Link>
      </nav>
    </section>
  )
}

function MultiStepRegistration() {
  const blank = {
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: '',
    newsletter: false,
  }
  const [form, setForm] = useState(blank)
  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[name]
      return next
    })
    setSubmitted(false)
  }

  function handleBlur(event) {
    const { name } = event.target
    const stepErrors = validateStep(step)
    setErrors((current) => {
      const next = { ...current }
      if (stepErrors[name]) next[name] = stepErrors[name]
      else delete next[name]
      return next
    })
  }

  function validateStep(currentStep) {
    const nextErrors = {}
    if (currentStep === 1) {
      if (!form.name.trim()) nextErrors.name = 'Name is required.'
      else if (form.name.trim().length < 2) nextErrors.name = 'Name must be at least 2 characters.'
      if (!form.email.trim()) nextErrors.email = 'Email is required.'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.'
    }
    if (currentStep === 2) {
      if (!form.username.trim()) nextErrors.username = 'Username is required.'
      else if (/\s/.test(form.username)) nextErrors.username = 'Username cannot contain spaces.'
      else if (form.username.trim().length < 3) nextErrors.username = 'Username must be at least 3 characters.'
      if (form.password.length < 8) nextErrors.password = 'Password must be at least 8 characters.'
      if (!form.confirmPassword) nextErrors.confirmPassword = 'Confirm your password.'
      else if (form.confirmPassword !== form.password) nextErrors.confirmPassword = 'Passwords must match.'
    }
    if (currentStep === 3 && !form.role) nextErrors.role = 'Choose a role.'
    return nextErrors
  }

  function validateForStep(currentStep) {
    return Object.keys(validateStep(currentStep)).length === 0
  }

  function goNext(event) {
    event.preventDefault()
    const nextErrors = validateStep(step)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setStep((current) => Math.min(3, current + 1))
  }

  function goPrevious() {
    setErrors({})
    setStep((current) => Math.max(1, current - 1))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateStep(3)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      console.log(form)
      setSubmitted(true)
    }
  }

  return (
    <section className="page-section assignment-page" aria-labelledby="registration-title">
      <p className="eyebrow">Part A · Code Challenge</p>
      <h1 id="registration-title">Multi-Step Registration</h1>
      <p className="assignment-step-status" aria-live="polite">Step {step} of 3</p>
      <form className="assignment-form" onSubmit={step === 3 ? handleSubmit : goNext} noValidate>
        {step === 1 && (
          <fieldset>
            <legend>Personal Info</legend>
            <label htmlFor="registration-name">Name</label>
            <input id="registration-name" name="name" value={form.name} onChange={handleChange} onBlur={handleBlur} required aria-required="true" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'registration-name-error' : undefined} />
            {errors.name && <span className="field-error" id="registration-name-error">{errors.name}</span>}

            <label htmlFor="registration-email">Email</label>
            <input id="registration-email" name="email" type="email" value={form.email} onChange={handleChange} onBlur={handleBlur} required aria-required="true" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'registration-email-error' : undefined} />
            {errors.email && <span className="field-error" id="registration-email-error">{errors.email}</span>}
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend>Account</legend>
            <label htmlFor="registration-username">Username</label>
            <input id="registration-username" name="username" value={form.username} onChange={handleChange} onBlur={handleBlur} required aria-required="true" aria-invalid={Boolean(errors.username)} aria-describedby={errors.username ? 'registration-username-error' : undefined} />
            {errors.username && <span className="field-error" id="registration-username-error">{errors.username}</span>}

            <label htmlFor="registration-password">Password</label>
            <input id="registration-password" name="password" type="password" value={form.password} onChange={handleChange} onBlur={handleBlur} required aria-required="true" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'registration-password-error' : undefined} />
            {errors.password && <span className="field-error" id="registration-password-error">{errors.password}</span>}

            <label htmlFor="registration-confirm-password">Confirm Password</label>
            <input id="registration-confirm-password" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} onBlur={handleBlur} required aria-required="true" aria-invalid={Boolean(errors.confirmPassword)} aria-describedby={errors.confirmPassword ? 'registration-confirm-error' : undefined} />
            {errors.confirmPassword && <span className="field-error" id="registration-confirm-error">{errors.confirmPassword}</span>}
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend>Preferences & Review</legend>
            <fieldset className="radio-fieldset">
              <legend>Role</legend>
              {['Student', 'TA', 'Instructor'].map((role) => (
                <label className="choice-label" key={role} htmlFor={`role-${role}`}>
                  <input id={`role-${role}`} name="role" type="radio" value={role} checked={form.role === role} onChange={handleChange} required aria-required="true" aria-invalid={Boolean(errors.role)} aria-describedby={errors.role ? 'registration-role-error' : undefined} />
                  {role}
                </label>
              ))}
            </fieldset>
            {errors.role && <span className="field-error" id="registration-role-error">{errors.role}</span>}

            <label className="choice-label checkbox-label" htmlFor="registration-newsletter">
              <input id="registration-newsletter" name="newsletter" type="checkbox" checked={form.newsletter} onChange={handleChange} />
              Subscribe to newsletter
            </label>

            <div className="review-summary" aria-label="Read-only registration review">
              <h2>Read-only review</h2>
              <p><strong>Name:</strong> {form.name}</p>
              <p><strong>Email:</strong> {form.email}</p>
              <p><strong>Username:</strong> {form.username}</p>
              <p><strong>Password:</strong> {form.password ? '••••••••' : 'Not set'}</p>
              <p><strong>Confirm Password:</strong> {form.confirmPassword ? 'Matches password' : 'Not set'}</p>
              <p><strong>Role:</strong> {form.role || 'Not selected'}</p>
              <p><strong>Newsletter:</strong> {form.newsletter ? 'Subscribed' : 'Not subscribed'}</p>
            </div>
          </fieldset>
        )}

        <div className="form-actions">
          {step > 1 && <button className="secondary-button" type="button" onClick={goPrevious}>Previous</button>}
          <button className="primary-button" type="submit" disabled={!validateForStep(step)}>
            {step === 3 ? 'Submit' : 'Next'}
          </button>
        </div>
        {submitted && <p className="success" role="status">Registration submitted. Check the browser console.</p>}
      </form>
    </section>
  )
}

function Layout() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="Bisyorbek portfolio home">
          BISYORBEK <span>· PORTFOLIO</span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/multi-step-registration">Registration</NavLink>
          <NavLink to="/student-profile-editor">Profile</NavLink>
          <NavLink to="/study-guide">Study Guide (Ex. 1-3)</NavLink>
          <NavLink to="/video-lecture">Video Lecture Challenge</NavLink>
          <NavLink to="/assignment-checklist">Assignment Checklist</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <span>Made by Bisyorbek · Learning one project at a time.</span>
        <a href="https://github.com/bisyorbek2006/web-programming-exer" target="_blank" rel="noreferrer">View repository ↗</a>
      </footer>
    </div>
  )
}

function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div>
          <p className="eyebrow">Web programming · Learning by building</p>
          <h1 id="home-title">Hello, I’m <em>Bisyorbek.</em></h1>
          <p className="hero-copy">I’m a web programming student exploring how thoughtful design and code come together. This portfolio collects projects built while learning the web.</p>
          <div className="hero-actions">
            <Link className="primary-button" to="/projects">Explore projects</Link>
            <Link className="text-link" to="/about">Meet the developer</Link>
          </div>
        </div>
        <div className="monogram" aria-label="Bisyorbek initials">BB</div>
      </section>
      <section className="home-feature">
        <p className="eyebrow">Current focus</p>
        <h2>From semantic HTML to routed React experiences.</h2>
        <Link className="text-link" to="/projects">Browse all coursework →</Link>
      </section>
    </>
  )
}

function About() {
  return (
    <section className="page-section about-page" aria-labelledby="about-title">
      <div>
        <p className="eyebrow">A little about me</p>
        <h1 id="about-title">Curious by nature.<br />Building for the web.</h1>
      </div>
      <div className="about-copy">
        <p>I’m learning to make the web <strong>useful, accessible, and enjoyable</strong>. My coursework has moved from semantic HTML and responsive CSS to JavaScript interactions, controlled forms, and React routing.</p>
        <p>I learn through small projects that turn technical concepts into complete experiences.</p>
        <div className="skills" aria-label="Skills explored">
          {['HTML', 'CSS', 'JavaScript', 'Accessibility', 'React', 'React Router'].map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = (searchParams.get('q') || searchParams.get('search') || '').trim()
  const normalizedQuery = query.toLowerCase()
  const visibleProjects = projects.filter((project) => {
    if (!normalizedQuery) return true
    return [
      project.title,
      project.week,
      project.summary,
      project.description,
      ...project.technologies,
    ].some((value) => typeof value === 'string' && value.toLowerCase().includes(normalizedQuery))
  })

  function handleSearch(event) {
    const nextQuery = event.target.value
    if (nextQuery) {
      setSearchParams({ q: nextQuery })
    } else {
      setSearchParams({})
    }
  }

  function clearSearch() {
    setSearchParams({})
  }

  return (
    <section className="page-section" aria-labelledby="projects-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Selected coursework</p>
          <h1 id="projects-title">Projects</h1>
        </div>
        <p>Small weekly exercises that helped me practice real interface patterns.</p>
      </div>
      <div className="project-search" role="search">
        <label htmlFor="project-search">Filter projects</label>
        <div className="project-search-controls">
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={handleSearch}
            placeholder="Search by title or technology"
          />
          {query && <button type="button" onClick={clearSearch}>Clear</button>}
        </div>
        <p aria-live="polite">{visibleProjects.length} of {projects.length} projects</p>
      </div>
      <div className="project-grid">
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <span className="week-tag">{project.week}</span>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <Link className="card-link" to={`/projects/${project.id}`}>View project details →</Link>
          </article>
        ))}
      </div>
      {visibleProjects.length === 0 && (
        <div className="no-project-results">
          <p>No projects match “{query}”.</p>
          <button type="button" onClick={clearSearch}>Show all projects</button>
        </div>
      )}
    </section>
  )
}

function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find((item) => item.id === id)

  if (!project) {
    return (
      <section className="page-section not-found" aria-labelledby="missing-project-title">
        <p className="eyebrow">Unknown project</p>
        <h1 id="missing-project-title">That project could not be found.</h1>
        <button className="primary-button" type="button" onClick={() => navigate('/projects')}>Back to projects</button>
      </section>
    )
  }

  return (
    <section className="page-section project-detail" aria-labelledby="project-title">
      <button className="back-link" type="button" onClick={() => navigate('/projects')}>← All projects</button>
      <p className="eyebrow">{project.week}</p>
      <h1 id="project-title">{project.title}</h1>
      <p className="detail-lede">{project.description}</p>
      <div className="tech-list" aria-label="Technologies used">
        {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
      </div>
      <div className="detail-actions">
        <a className="primary-button" href={project.liveUrl}>Try the project</a>
        <a className="secondary-button" href={project.sourceUrl} target="_blank" rel="noreferrer">View source</a>
      </div>
    </section>
  )
}

function Contact() {
  const blank = { name: '', email: '', message: '' }
  const [values, setValues] = useState(blank)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    console.log('Portfolio contact submission:', values)
    setSubmitted(true)
  }

  return (
    <section className="page-section contact-page" aria-labelledby="contact-title">
      <div>
        <p className="eyebrow">Get in touch</p>
        <h1 id="contact-title">Let’s start a conversation.</h1>
        <p>Use this form to prepare a message. Submissions are logged to the browser console.</p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={values.name} onChange={handleChange} required />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={values.email} onChange={handleChange} required />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="5" value={values.message} onChange={handleChange} required />
        <button type="submit">Send message</button>
        {submitted && <p className="success" role="status">Submission logged to the console.</p>}
      </form>
    </section>
  )
}

function NotFound() {
  return (
    <section className="page-section not-found" aria-labelledby="not-found-title">
      <p className="eyebrow">404</p>
      <h1 id="not-found-title">This page does not exist.</h1>
      <Link className="primary-button" to="/">Return home</Link>
    </section>
  )
}

function StudentProfileEditor() {
  const photoInputRef = useRef(null)
  const blank = {
    name: '',
    studentId: '',
    major: '',
    year: '',
    bio: '',
    photo: '',
  }
  const [profile, setProfile] = useState(blank)
  const [errors, setErrors] = useState({})
  const [skillInput, setSkillInput] = useState('')
  const [skills, setSkills] = useState([])
  const [preview, setPreview] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const photoUrl = profile.photo
    return () => {
      if (photoUrl?.startsWith('blob:') && typeof URL.revokeObjectURL === 'function') {
        URL.revokeObjectURL(photoUrl)
      }
    }
  }, [profile.photo])

  function handleChange(event) {
    const { name, value } = event.target
    let nextValue = value
    if (name === 'studentId') nextValue = value.replace(/\D/g, '').slice(0, 10)
    if (name === 'bio') nextValue = value.slice(0, 200)
    setProfile((current) => ({ ...current, [name]: nextValue }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setPreview(null)
    setSubmitted(false)
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0]
    if (!file) {
      setProfile((current) => ({ ...current, photo: '' }))
      setPreview(null)
      setSubmitted(false)
      return
    }
    if (!file.type.startsWith('image/')) {
      setErrors((current) => ({ ...current, photo: 'Choose an image file.' }))
      event.target.value = ''
      setPreview(null)
      setSubmitted(false)
      return
    }
    if (typeof URL.createObjectURL === 'function') {
      setProfile((current) => ({ ...current, photo: URL.createObjectURL(file) }))
      setErrors((current) => ({ ...current, photo: undefined }))
      setPreview(null)
      return
    }
    const reader = new FileReader()
    reader.onload = () => setProfile((current) => ({ ...current, photo: String(reader.result) }))
    reader.readAsDataURL(file)
    setErrors((current) => ({ ...current, photo: undefined }))
    setPreview(null)
  }

  function validateProfile() {
    const nextErrors = {}
    if (!profile.name.trim()) nextErrors.name = 'Name is required.'
    if (!profile.studentId.trim()) nextErrors.studentId = 'Student ID is required.'
    else if (!/^\d{10}$/.test(profile.studentId)) nextErrors.studentId = 'Student ID must be exactly 10 digits.'
    if (!profile.major) nextErrors.major = 'Major is required.'
    if (!profile.year) nextErrors.year = 'Year is required.'
    if (!profile.bio.trim()) nextErrors.bio = 'Bio is required.'
    else if (profile.bio.length >= 200) nextErrors.bio = 'Bio must be under 200 characters.'
    if (!profile.photo) nextErrors.photo = 'A photo is required.'
    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateProfile()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setPreview({ ...profile, skills })
      setSubmitted(true)
      console.log('Student profile:', { ...profile, skills })
    } else {
      setPreview(null)
      setSubmitted(false)
    }
  }

  function addSkill(event) {
    if (event.key !== 'Enter') return
    event.preventDefault()
    const skill = skillInput.trim()
    if (skill && !skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      setSkills((current) => [...current, skill])
      setPreview(null)
      setSubmitted(false)
    }
    setSkillInput('')
  }

  function removeSkill(skill) {
    setSkills((current) => current.filter((item) => item !== skill))
    setPreview(null)
    setSubmitted(false)
  }

  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpper())
    .join('')

  return (
    <section className="page-section assignment-page" aria-labelledby="profile-editor-title">
      <p className="eyebrow">Part B · Homework</p>
      <h1 id="profile-editor-title">Student Profile Editor</h1>
      <form className="assignment-form profile-form" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Profile details</legend>
          <label htmlFor="profile-name">Name</label>
          <input id="profile-name" name="name" value={profile.name} onChange={handleChange} required aria-required="true" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'profile-name-error' : undefined} />
          {errors.name && <span className="field-error" id="profile-name-error">{errors.name}</span>}

          <label htmlFor="profile-student-id">Student ID</label>
          <input id="profile-student-id" name="studentId" inputMode="numeric" maxLength={10} pattern="[0-9]{10}" value={profile.studentId} onChange={handleChange} required aria-required="true" aria-invalid={Boolean(errors.studentId)} aria-describedby={errors.studentId ? 'profile-id-error' : undefined} />
          {errors.studentId && <span className="field-error" id="profile-id-error">{errors.studentId}</span>}

          <label htmlFor="profile-major">Major</label>
          <select id="profile-major" name="major" value={profile.major} onChange={handleChange} required aria-required="true" aria-invalid={Boolean(errors.major)} aria-describedby={errors.major ? 'profile-major-error' : undefined}>
            <option value="">Choose a major</option>
            <option>Computer Science</option>
            <option>Software Engineering</option>
            <option>Information Technology</option>
            <option>Data Science</option>
            <option>Web Programming</option>
          </select>
          {errors.major && <span className="field-error" id="profile-major-error">{errors.major}</span>}

          <fieldset className="radio-fieldset">
            <legend>Year</legend>
            {[1, 2, 3, 4].map((year) => (
              <label className="choice-label" key={year} htmlFor={`profile-year-${year}`}>
                <input id={`profile-year-${year}`} name="year" type="radio" value={String(year)} checked={profile.year === String(year)} onChange={handleChange} required aria-required="true" aria-invalid={Boolean(errors.year)} aria-describedby={errors.year ? 'profile-year-error' : undefined} />
                Year {year}
              </label>
            ))}
          </fieldset>
          {errors.year && <span className="field-error" id="profile-year-error">{errors.year}</span>}

          <label htmlFor="profile-bio">Bio</label>
          <textarea id="profile-bio" name="bio" rows="5" maxLength={200} value={profile.bio} onChange={handleChange} required aria-required="true" aria-invalid={Boolean(errors.bio)} aria-describedby={`profile-bio-counter${errors.bio ? ' profile-bio-error' : ''}`} />
          <span className="bio-counter" id="profile-bio-counter" aria-live="polite">{profile.bio.length} / 200</span>
          {errors.bio && <span className="field-error" id="profile-bio-error">{errors.bio}</span>}

          <label htmlFor="profile-photo">Photo</label>
          <input ref={photoInputRef} id="profile-photo" name="photo" type="file" accept="image/*" onChange={handlePhotoChange} required aria-required="true" aria-invalid={Boolean(errors.photo)} aria-describedby={errors.photo ? 'profile-photo-error' : undefined} />
          {errors.photo && <span className="field-error" id="profile-photo-error">{errors.photo}</span>}
          {profile.photo && <img className="photo-preview" src={profile.photo} alt="Selected profile preview" />}

          <label htmlFor="profile-skills">Skills (press Enter to add)</label>
          <input id="profile-skills" name="skillInput" value={skillInput} onChange={(event) => setSkillInput(event.target.value)} onKeyDown={addSkill} />
          <div className="skill-tags" aria-label="Profile skills">
            {skills.map((skill) => (
              <span className="skill-tag" key={skill}>
                {skill}
                <button type="button" onClick={() => removeSkill(skill)} aria-label={`Remove ${skill}`}>x</button>
              </span>
            ))}
          </div>
          <button className="primary-button" type="submit">Create Profile Preview</button>
        </fieldset>
      </form>

      {submitted && <p className="success" role="status">Profile preview created.</p>}

      {preview && (
        <article className="profile-preview-card" aria-labelledby="profile-preview-title">
          {preview.photo ? <img src={preview.photo} alt={`${preview.name}'s profile photo`} /> : <div className="profile-avatar" aria-label={`${preview.name} initials`}>{initials}</div>}
          <h2 id="profile-preview-title">Profile Preview</h2>
          <p><strong>Name:</strong> {preview.name}</p>
          <p><strong>Student ID:</strong> {preview.studentId}</p>
          <p><strong>Year:</strong> {preview.year}</p>
          <p><strong>Major:</strong> {preview.major}</p>
          <p><strong>Bio:</strong> {preview.bio}</p>
          {preview.skills.length > 0 && <p><strong>Skills:</strong> {preview.skills.join(', ')}</p>}
        </article>
      )}
    </section>
  )
}

function StudentProfilePlaceholder() {
  return (
    <section className="page-section assignment-page" aria-labelledby="profile-placeholder-title">
      <p className="eyebrow">Part B · Homework</p>
      <h1 id="profile-placeholder-title">Student Profile Editor</h1>
      <p>Implementation in progress.</p>
    </section>
  )
}

function StudyGuidePlaceholder() {
  const [counterText, setCounterText] = useState('')
  const [contact, setContact] = useState({ name: '', email: '', message: '' })
  const [contactErrors, setContactErrors] = useState({})
  const [contactSuccess, setContactSuccess] = useState('')
  const skillOptions = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python']
  const [selectedSkills, setSelectedSkills] = useState([])

  function handleCounterChange(event) {
    setCounterText(event.target.value.slice(0, 200))
  }

  function clearCounter() {
    setCounterText('')
  }

  function handleContactChange(event) {
    const { name, value } = event.target
    setContact((current) => ({ ...current, [name]: value }))
    setContactErrors((current) => ({ ...current, [name]: undefined }))
    setContactSuccess('')
  }

  function handleContactSubmit(event) {
    event.preventDefault()
    const errs = {}
    if (!contact.name.trim()) errs.name = 'Name is required.'
    if (!contact.email.trim()) errs.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) errs.email = 'Enter a valid email address.'
    if (!contact.message.trim()) errs.message = 'Message is required.'
    setContactErrors(errs)
    if (Object.keys(errs).length === 0) {
      setContactSuccess(`Thank you, ${contact.name}! We'll be in touch.`)
      setContact({ name: '', email: '', message: '' })
    }
  }

  function sendAnother() {
    setContactSuccess('')
    setContact({ name: '', email: '', message: '' })
    setContactErrors({})
  }

  function handleSkillChange(event) {
    const { checked, value } = event.target
    setSelectedSkills((current) =>
      checked ? [...current, value] : current.filter((skill) => skill !== value),
    )
  }

  return (
    <section className="page-section assignment-page study-guide-page" aria-labelledby="study-guide-title">
      <p className="eyebrow">Part C · Code Challenge</p>
      <h1 id="study-guide-title">Study Guide: React Forms</h1>

      <section className="study-exercise" aria-labelledby="exercise-1-title">
        <h2 id="exercise-1-title">Exercise 1 - Live character counter</h2>
        <label htmlFor="counter-textarea">Character counter</label>
        <textarea
          id="counter-textarea"
          rows="5"
          value={counterText}
          onChange={handleCounterChange}
          maxLength={200}
          disabled={counterText.length >= 200}
        />
        <div className="counter-actions">
          <span className={200 - counterText.length < 20 ? 'bio-counter counter-warning' : 'bio-counter'} aria-live="polite">
            {counterText.length} / 200
          </span>
          <button className="secondary-button" type="button" onClick={clearCounter}>Clear</button>
        </div>
      </section>

      <section className="study-exercise" aria-labelledby="exercise-2-title">
        <h2 id="exercise-2-title">Exercise 2 - Contact form with validation</h2>
        {contactSuccess ? (
          <div className="success-panel" role="status">
            <p>{contactSuccess}</p>
            <button className="secondary-button" type="button" onClick={sendAnother}>Send another</button>
          </div>
        ) : (
          <form className="assignment-form" onSubmit={handleContactSubmit} noValidate>
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              value={contact.name}
              onChange={handleContactChange}
              required
              aria-required="true"
              aria-invalid={Boolean(contactErrors.name)}
              aria-describedby={contactErrors.name ? 'contact-name-error' : undefined}
            />
            {contactErrors.name && <span className="field-error" id="contact-name-error">{contactErrors.name}</span>}

            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={contact.email}
              onChange={handleContactChange}
              required
              aria-required="true"
              aria-invalid={Boolean(contactErrors.email)}
              aria-describedby={contactErrors.email ? 'contact-email-error' : undefined}
            />
            {contactErrors.email && <span className="field-error" id="contact-email-error">{contactErrors.email}</span>}

            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              value={contact.message}
              onChange={handleContactChange}
              required
              aria-required="true"
              aria-invalid={Boolean(contactErrors.message)}
              aria-describedby={contactErrors.message ? 'contact-message-error' : undefined}
            />
            {contactErrors.message && <span className="field-error" id="contact-message-error">{contactErrors.message}</span>}

            <button className="primary-button" type="submit">Send message</button>
          </form>
        )}
      </section>

      <section className="study-exercise" aria-labelledby="exercise-3-title">
        <h2 id="exercise-3-title">Exercise 3 - Skills checklist with counter</h2>
        <fieldset className="radio-fieldset skills-checklist">
          <legend>Choose up to 3 skills</legend>
          {skillOptions.map((skill) => (
            <label className="choice-label" key={skill} htmlFor={`skill-${skill}`}>
              <input
                id={`skill-${skill}`}
                name="skills"
                type="checkbox"
                value={skill}
                checked={selectedSkills.includes(skill)}
                onChange={handleSkillChange}
              />
              {skill}
            </label>
          ))}
        </fieldset>
        <p aria-live="polite">Selected: {selectedSkills.length} / 3</p>
        {selectedSkills.length > 3 && (
          <p className="field-error" role="alert">Please select at most 3 skills.</p>
        )}
      </section>
    </section>
  )
}

function VideoLectureChallenge() {
  const blank = {
    name: '',
    studentId: '',
    rating: '',
    topics: [],
    comments: '',
  }
  const [feedback, setFeedback] = useState(blank)
  const [errors, setErrors] = useState({})
  const [submittedName, setSubmittedName] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    let nextValue = value
    if (name === 'studentId') nextValue = value.replace(/\D/g, '').slice(0, 8)
    if (name === 'comments') nextValue = value.slice(0, 300)
    setFeedback((current) => ({ ...current, [name]: nextValue }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setSubmittedName('')
  }

  function handleTopicChange(event) {
    const { checked, value } = event.target
    setFeedback((current) => ({
      ...current,
      topics: checked
        ? [...current.topics, value]
        : current.topics.filter((topic) => topic !== value),
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const errs = {}
    if (!feedback.name.trim()) errs.name = 'Student Name is required.'
    if (!feedback.studentId) errs.studentId = 'Student ID is required.'
    else if (!/^\d{8}$/.test(feedback.studentId)) errs.studentId = 'Student ID must be exactly 8 digits.'
    if (!feedback.rating) errs.rating = 'Rating is required.'

    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSubmittedName(feedback.name.trim())
      console.log('Course feedback:', feedback)
      setFeedback(blank)
    }
  }

  const submitDisabled = !feedback.name.trim() || !feedback.studentId || !feedback.rating

  return (
    <section className="page-section assignment-page" aria-labelledby="feedback-title">
      <p className="eyebrow">Part D · Video Lecture Challenge</p>
      <h1 id="feedback-title">Course Feedback Form</h1>

      <form className="assignment-form feedback-form" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Course feedback</legend>

          <label htmlFor="feedback-name">Student Name</label>
          <input
            id="feedback-name"
            name="name"
            value={feedback.name}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'feedback-name-error' : undefined}
          />
          {errors.name && <span className="field-error" id="feedback-name-error">{errors.name}</span>}

          <label htmlFor="feedback-student-id">Student ID</label>
          <input
            id="feedback-student-id"
            name="studentId"
            type="number"
            inputMode="numeric"
            maxLength={8}
            value={feedback.studentId}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.studentId)}
            aria-describedby={errors.studentId ? 'feedback-id-error' : undefined}
          />
          {errors.studentId && <span className="field-error" id="feedback-id-error">{errors.studentId}</span>}

          <fieldset className="radio-fieldset">
            <legend>Rating</legend>
            {['5', '4', '3'].map((rating) => (
              <label className="choice-label" key={rating} htmlFor={`feedback-rating-${rating}`}>
                <input
                  id={`feedback-rating-${rating}`}
                  name="rating"
                  type="radio"
                  value={rating}
                  checked={feedback.rating === rating}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.rating)}
                  aria-describedby={errors.rating ? 'feedback-rating-error' : undefined}
                />
                {rating} stars
              </label>
            ))}
          </fieldset>
          {errors.rating && <span className="field-error" id="feedback-rating-error">{errors.rating}</span>}

          <fieldset className="radio-fieldset">
            <legend>Topics Covered Well</legend>
            {['HTML', 'CSS', 'JavaScript', 'Git', 'React'].map((topic) => (
              <label className="choice-label" key={topic} htmlFor={`feedback-topic-${topic}`}>
                <input
                  id={`feedback-topic-${topic}`}
                  name="topics"
                  type="checkbox"
                  value={topic}
                  checked={feedback.topics.includes(topic)}
                  onChange={handleTopicChange}
                />
                {topic}
              </label>
            ))}
          </fieldset>

          <label htmlFor="feedback-comments">Comments</label>
          <textarea
            id="feedback-comments"
            name="comments"
            rows="5"
            maxLength={300}
            value={feedback.comments}
            onChange={handleChange}
          />
          <span className="bio-counter" id="feedback-comments-counter" aria-live="polite">
            {feedback.comments.length} / 300
          </span>

          <button className="primary-button" type="submit" disabled={submitDisabled}>Submit</button>
        </fieldset>
      </form>

      {submittedName && (
        <p className="success" role="status">Thank you, {submittedName}!</p>
      )}
    </section>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="assignment-checklist" element={<AssignmentChecklist />} />
        <Route path="multi-step-registration" element={<MultiStepRegistration />} />
        <Route path="student-profile-editor" element={<StudentProfileEditor />} />
        <Route path="study-guide" element={<StudyGuidePlaceholder />} />
        <Route path="video-lecture" element={<VideoLectureChallenge />} />
        <Route path="projects">
          <Route index element={<Projects />} />
          <Route path=":id" element={<ProjectDetail />} />
        </Route>
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
