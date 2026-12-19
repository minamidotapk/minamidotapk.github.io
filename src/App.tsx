import Gallery, { type Design } from './Gallery'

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
]

export default function App() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="logo" aria-label="Back to top">SR<span>.</span></a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#designs">Designs</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-text">
            <p className="eyebrow">BS Information Technology Graduate</p>
            <h1>
              Shane Rey <span className="grad">Nepomuceno</span>
            </h1>
            <p className="role">Developer <i aria-hidden>/</i> Graphic Designer</p>
            <p className="lead">
              I build web apps that solve real problems and design visuals that get people to show up.
            </p>
            <div className="cta">
              <a className="btn primary" href="#projects">View Projects</a>
              <a className="btn ghost" href="#designs">See Designs</a>
            </div>
          </div>
          <div className="hero-photo">
            <img src="profile.jpg" alt="Shane Rey Nepomuceno in graduation attire" width={800} height={1066} fetchPriority="high" />
          </div>
        </section>

        <section id="about" className="container section">
          <p className="eyebrow">About</p>
          <h2>Code and design, both sides of the screen.</h2>
          <div className="about-grid">
            <p>
              I'm a Bachelor of Science in Information Technology graduate of Occidental Mindoro State College –
              Mamburao Campus. I work across full-stack development and graphic design, so I can take an idea from
              database to the poster that promotes it.
            </p>
            <ul className="facts">
              <li><strong>Public Information Officer</strong><span>Supreme Student Government</span></li>
              <li><strong>President</strong><span>Sci-Math Club</span></li>
              <li><strong>BSIT Graduate</strong><span>OMSC Mamburao Campus</span></li>
            </ul>
          </div>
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
          </article>
        </section>

        <section id="designs" className="section">
          <div className="container">
            <p className="eyebrow">Design Portfolio</p>
            <h2>Publication & social media graphics</h2>
            <p className="muted">Made for the Supreme Student Government, OMSC Mamburao Campus. Tap any design to view it full size.</p>
          </div>
          <Gallery designs={designs} />
        </section>
      </main>

      <footer className="container footer">
        <p>© {new Date().getFullYear()} Shane Rey Nepomuceno</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
