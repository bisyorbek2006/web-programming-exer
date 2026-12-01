import './App.css'

const people = [
  { id: 1, name: 'Maya Chen', role: 'Product Strategist', location: 'Singapore', initials: 'MC', tone: 'coral', availability: 'Available for critique' },
  { id: 2, name: 'Theo Martins', role: 'Frontend Engineer', location: 'Lisbon', initials: 'TM', tone: 'blue', availability: 'In a focus block' },
  { id: 3, name: 'Nora Okafor', role: 'Brand Designer', location: 'Lagos', initials: 'NO', tone: 'gold', availability: 'Reviewing work' },
  { id: 4, name: 'Liam Wilson', role: 'Data Analyst', location: 'Toronto', initials: 'LW', tone: 'green', availability: 'Available for critique' },
]

function MemberCard({ name, role, location, initials, tone, availability }) {
  return (
    <article className="member-card">
      <div className={`portrait ${tone}`} aria-label={`${name} portrait`}>{initials}</div>
      <div className="member-copy">
        <p className="member-role">{role}</p>
        <h2>{name}</h2>
        <p className="member-location">{location}</p>
      </div>
      <p className="availability"><span aria-hidden="true" />{availability}</p>
    </article>
  )
}

export default function App() {
  return (
    <main>
      <header className="topline">
        <a className="wordmark" href="../index.html" aria-label="Return to coursework">ATLAS / 11.2</a>
        <span className="count">04 MEMBERS</span>
      </header>
      <section className="directory" aria-labelledby="directory-title">
        <div className="directory-heading">
          <p>Team directory</p>
          <h1 id="directory-title">People behind<br />the <em>work.</em></h1>
        </div>
        <div className="member-grid">
          {people.map((person) => <MemberCard key={person.id} {...person} />)}
        </div>
      </section>
    </main>
  )
}
