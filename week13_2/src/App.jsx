import { useState } from 'react'
import { Link, NavLink, Outlet, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { projects } from './data.js'
import './App.css'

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

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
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
