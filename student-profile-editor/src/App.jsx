import { useEffect, useState } from 'react'
import './App.css'

const emptyProfile = {
  name: '',
  studentId: '',
  major: '',
  year: '',
  bio: '',
  photoUrl: '',
}

const majors = [
  'Computer Science',
  'Data Science',
  'Information Technology',
  'Software Engineering',
  'Web Programming',
]

function StudentProfileCard({ profile, skills }) {
  const initials =
    profile.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase() || 'SP'

  return (
    <article className="profile-card">
      <div className="profile-card-top">
        {profile.photoUrl ? (
          <img className="profile-photo" src={profile.photoUrl} alt={`${profile.name}'s profile`} />
        ) : (
          <div className="avatar" aria-hidden="true">{initials}</div>
        )}
        <span className="profile-label">STUDENT PROFILE</span>
      </div>
      <p className="student-id">{profile.studentId || '10-digit student ID'}</p>
      <h3 className="student-name">{profile.name || 'Student name'}</h3>
      <p className="student-major">{profile.major || 'Major'}</p>
      <div className="profile-divider" />
      <div className="profile-details">
        <div>
          <span className="detail-label">ACADEMIC YEAR</span>
          <span className="detail-value">{profile.year ? `Year ${profile.year}` : '—'}</span>
        </div>
      </div>
      <div className="profile-bio">
        <span className="detail-label">BIO</span>
        <p>{profile.bio || 'Your bio will appear here.'}</p>
      </div>
      <div className="profile-skills">
        <span className="detail-label">SKILLS</span>
        {skills.length ? (
          <ul className="preview-tags">
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        ) : (
          <p>No skills added yet.</p>
        )}
      </div>
    </article>
  )
}

function App() {
  const [profile, setProfile] = useState(emptyProfile)
  const [skills, setSkills] = useState([])
  const [skillInput, setSkillInput] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [photoError, setPhotoError] = useState('')

  useEffect(() => {
    const photoUrl = profile.photoUrl
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl)
    }
  }, [profile.photoUrl])

  function handleChange(event) {
    const { name, value } = event.target
    const nextValue = name === 'bio' ? value.slice(0, 200) : value
    setProfile((currentProfile) => ({ ...currentProfile, [name]: nextValue }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    setSubmitted(false)
  }

  function handleStudentIdChange(event) {
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 10)
    setProfile((currentProfile) => ({ ...currentProfile, studentId: digitsOnly }))
    setErrors((currentErrors) => ({ ...currentErrors, studentId: '' }))
    setSubmitted(false)
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0]
    setPhotoError('')
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setPhotoError('Choose an image file.')
      event.target.value = ''
      return
    }

    setProfile((currentProfile) => ({
      ...currentProfile,
      photoUrl: URL.createObjectURL(file),
    }))
    setErrors((currentErrors) => ({ ...currentErrors, photo: '' }))
    setSubmitted(false)
  }

  function handleAddSkill(event) {
    if (event.key !== 'Enter') return
    event.preventDefault()
    const skill = skillInput.trim()
    if (!skill) return
    if (!skills.some((existingSkill) => existingSkill.toLowerCase() === skill.toLowerCase())) {
      setSkills((currentSkills) => [...currentSkills, skill])
      setSubmitted(false)
    }
    setSkillInput('')
  }

  function removeSkill(skillToRemove) {
    setSkills((currentSkills) => currentSkills.filter((skill) => skill !== skillToRemove))
    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!profile.name.trim()) nextErrors.name = 'Enter the student name.'
    if (!/^\d{10}$/.test(profile.studentId)) {
      nextErrors.studentId = 'Student ID must contain exactly 10 digits.'
    }
    if (!profile.major) nextErrors.major = 'Choose a major.'
    if (!profile.year) nextErrors.year = 'Choose an academic year.'
    if (!profile.bio.trim()) nextErrors.bio = 'Enter a short bio.'
    if (!profile.photoUrl) nextErrors.photo = 'Upload a profile photo.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      const firstInvalidField = nextErrors.year ? 'year-1' : Object.keys(nextErrors)[0]
      document.getElementById(firstInvalidField)?.focus()
      return
    }
    setSubmitted(true)
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">REACT PRACTICE · PROFILE EDITOR</p>
          <h1>Student Profile Editor</h1>
          <p className="intro">Complete the form to create your student profile.</p>
        </div>
        <span className="live-badge"><span aria-hidden="true" /> LIVE PREVIEW</span>
      </header>

      <div className="editor-layout">
        <section className="editor-panel" aria-labelledby="editor-heading">
          <div className="panel-heading">
            <span className="step-number">01</span>
            <div>
              <h2 id="editor-heading">Student details</h2>
              <p>Fields marked required must be completed.</p>
            </div>
          </div>

          <form className="profile-form" noValidate onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="name">Student name <span>(required)</span></label>
              <input
                autoComplete="name"
                id="name"
                name="name"
                onChange={handleChange}
                required
                value={profile.name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="studentId">Student ID <span>(10 digits, required)</span></label>
              <input
                autoComplete="off"
                id="studentId"
                inputMode="numeric"
                maxLength={10}
                name="studentId"
                onChange={handleStudentIdChange}
                pattern="[0-9]{10}"
                placeholder="e.g. 0123456789"
                required
                value={profile.studentId}
                aria-invalid={Boolean(errors.studentId)}
                aria-describedby={errors.studentId ? 'studentId-error' : undefined}
              />
              {errors.studentId && <span className="field-error" id="studentId-error">{errors.studentId}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="major">Major <span>(required)</span></label>
              <select
                id="major"
                name="major"
                onChange={handleChange}
                required
                value={profile.major}
                aria-invalid={Boolean(errors.major)}
                aria-describedby={errors.major ? 'major-error' : undefined}
              >
                <option disabled value="">Select your major</option>
                {majors.map((major) => <option key={major} value={major}>{major}</option>)}
              </select>
              {errors.major && <span className="field-error" id="major-error">{errors.major}</span>}
            </div>

            <div className="form-field">
              <fieldset
                className="year-fieldset"
                aria-describedby={errors.year ? 'year-error' : undefined}
                aria-invalid={Boolean(errors.year)}
              >
                <legend>Academic year <span>(required)</span></legend>
                <div className="year-options">
                  {[1, 2, 3, 4].map((year) => (
                    <label className="year-option" htmlFor={`year-${year}`} key={year}>
                      <input
                        checked={profile.year === String(year)}
                        id={`year-${year}`}
                        name="year"
                        onChange={handleChange}
                        required
                        type="radio"
                        value={String(year)}
                      />
                      <span>Year {year}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {errors.year && <span className="field-error" id="year-error">{errors.year}</span>}
            </div>

            <div className="form-field">
              <div className="label-line">
                <label htmlFor="bio">Bio <span>(required)</span></label>
                <span className="character-count" aria-live="polite">
                  {profile.bio.length}/200
                </span>
              </div>
              <textarea
                id="bio"
                maxLength={200}
                name="bio"
                onChange={handleChange}
                placeholder="Tell us a little about yourself..."
                required
                rows={4}
                value={profile.bio}
                aria-invalid={Boolean(errors.bio)}
                aria-describedby={errors.bio ? 'bio-error' : 'bio-count'}
              />
              <span className="sr-only" id="bio-count">Maximum 200 characters.</span>
              {errors.bio && <span className="field-error" id="bio-error">{errors.bio}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="photo">Profile photo <span>(required)</span></label>
              <input
                accept="image/*"
                className="file-input"
                id="photo"
                name="photo"
                onChange={handlePhotoChange}
                type="file"
                required
                aria-invalid={Boolean(errors.photo || photoError)}
                aria-describedby={errors.photo ? 'photo-error' : undefined}
              />
              {photoError && <span className="field-error" role="alert">{photoError}</span>}
              {errors.photo && <span className="field-error" id="photo-error">{errors.photo}</span>}
              {profile.photoUrl && (
                <img className="upload-preview" src={profile.photoUrl} alt="Selected profile preview" />
              )}
            </div>

            <div className="form-field">
              <label htmlFor="skillInput">Skills <span>(optional)</span></label>
              <input
                id="skillInput"
                onChange={(event) => setSkillInput(event.target.value)}
                onKeyDown={handleAddSkill}
                placeholder="Type a skill and press Enter"
                value={skillInput}
              />
              <ul className="skill-list" aria-label="Added skills">
                {skills.map((skill) => (
                  <li className="skill-tag" key={skill}>
                    {skill}
                    <button
                      aria-label={`Remove ${skill}`}
                      onClick={() => removeSkill(skill)}
                      type="button"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <button className="submit-button" type="submit">Submit Profile</button>
            <p className="submit-status" aria-live="polite" role={submitted ? 'status' : undefined}>
              {submitted ? 'Your profile has been submitted.' : ''}
            </p>
          </form>
        </section>

        <section className="preview-panel" aria-labelledby="preview-heading">
          <div className="panel-heading">
            <span className="step-number">02</span>
            <div>
              <h2 id="preview-heading">Profile Preview</h2>
              <p>{submitted ? 'Submitted profile' : 'Updates as you edit the form.'}</p>
            </div>
          </div>
          <StudentProfileCard profile={profile} skills={skills} />
          <p className="preview-hint">
            {submitted
              ? 'Your submitted information is shown above.'
              : 'Submit the completed form to finish your profile.'}
          </p>
        </section>
      </div>
      <footer className="page-footer">A small React project · Built with Vite</footer>
    </main>
  )
}

export default App
