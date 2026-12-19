import Gallery, { type Design } from './Gallery'
import Layout from './Layout'

const skills = [
  { name: 'React', icon: 'react-original', kind: 'Frontend' },
  { name: 'PostgreSQL', icon: 'postgresql-original', kind: 'Database' },
  { name: 'C#', icon: 'csharp-original', kind: 'Backend' },
  { name: 'Canva', icon: 'canva-original', kind: 'Design' },
  { name: 'Photoshop', icon: 'photoshop-original', kind: 'Design' },
]

const designs: Design[] = [
  { src: '1.jpg', title: 'SSG Officer Profile' },
  { src: '2.jpg', title: 'Student General Assembly' },
  { src: '3.jpg', title: 'Student General Assembly — Landscape' },
  { src: '4.jpg', title: 'Teachers Fest 2025' },
  { src: '5.jpg', title: 'Birthday Greeting' },
  { src: '6.jpg', title: 'Outreach Donation Drive' },
  { src: '7.jpg', title: 'Digital Workshop' },
  { src: '8.jpg', title: 'Digital Workshop — Landscape' },
  { src: '9.jpg', title: 'Kislap at Himig' },
  { src: '10.jpg', title: 'Kislap at Himig — Landscape' },
  { src: '11.jpg', title: 'Class Suspension Advisory' },
  { src: '12.jpg', title: 'STRASUC Olympics Gold Medalist' },
  { src: '13.jpg', title: 'Outreach Program — SALAMAT' },
  { src: '14.jpg', title: 'Retreat 2026' },
]

export default function App() {
  return (
    <Layout page="home">
      <section className="hero container">
        <div className="hero-text">
          <p className="eyebrow">BS Information Technology</p>
          <h1>
            Shane Rey <span className="grad">Nepomuceno</span>
          </h1>
          <p className="role">Developer <i aria-hidden>/</i> Graphic Designer</p>
          <div className="cta">
            <a className="btn primary" href="#projects">View Projects</a>
            <a className="btn ghost" href="#designs">See Designs</a>
          </div>
        </div>
        <div className="hero-photo">
          <img src="profile.jpg" alt="Shane Rey Nepomuceno in graduation attire" width={800} height={1066} fetchPriority="high" />
        </div>
      </section>

      <section id="designs" className="section">
        <div className="container">
          <p className="eyebrow">Design Portfolio</p>
          <h2>Publication & social media graphics</h2>
        </div>
        <Gallery designs={designs} start={6} />
      </section>

      <section id="skills" className="container section">
        <p className="eyebrow">Skills</p>
        <h2>Tools I work with</h2>
        <ul className="skills">
          {skills.map((s) => (
            <li key={s.name} className="card">
              <img src={`icons/${s.icon}.svg`} alt="" width={44} height={44} loading="lazy" />
              <strong>{s.name}</strong>
              <span>{s.kind}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className="container section">
        <p className="eyebrow">Projects</p>
        <h2>Featured work</h2>
        <article className="project card">
          {/* same destination as the button, so kept out of the tab order and screen reader */}
          <a className="project-shot" href="https://quebite.vercel.app/" target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden>
            <span className="browser-bar">
              <i />
              <i />
              <i />
              <span>quebite.vercel.app</span>
            </span>
            <img src="projects/quebite.jpg" alt="" width={1440} height={900} loading="lazy" decoding="async" />
          </a>
          <div>
            <div className="project-top">
              <h3>QueBite</h3>
              <span className="pill">Live</span>
            </div>
            <p>
              Chatbot-based ordering and real-time delivery queue for food establishments in Mamburao.
            </p>
            <a className="btn primary" href="https://quebite.vercel.app/" target="_blank" rel="noopener noreferrer">
              Visit QueBite <span aria-hidden>↗</span>
            </a>
          </div>
        </article>
      </section>
    </Layout>
  )
}
