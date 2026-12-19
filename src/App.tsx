import { useEffect, useRef } from 'react'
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
  { src: '14.jpg', title: 'Retreat 2026' },
]

export default function App() {
  const spot = useRef<HTMLDivElement>(null)

  // background spotlight follows the mouse; vars live on the layer itself so only it restyles
  useEffect(() => {
    const s = spot.current!
    let x = 0
    let y = 0
    let frame = 0
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      frame ||= requestAnimationFrame(() => {
        frame = 0
        s.style.setProperty('--mx', `${x}px`)
        s.style.setProperty('--my', `${y}px`)
      })
    }
    addEventListener('pointermove', move, { passive: true })
    return () => {
      removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div ref={spot} className="bg-spot" aria-hidden />
      <header className="nav">
        <a href="#top" className="logo">
          <img src="logo.svg" alt="" width={34} height={34} />
          <span>Shane Rey</span>
        </a>
        <nav aria-label="Main">
          <a href="#designs">Designs</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </nav>
      </header>

      <main id="top">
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
      </main>

      <footer id="contact" className="footer">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h2>Let's work together</h2>
          <ul className="contacts">
            <li>
              <a className="card" href="https://www.instagram.com/shane.riii/" target="_blank" rel="noopener noreferrer">
                <span>Instagram</span>@shane.riii
              </a>
            </li>
            <li>
              <a className="card" href="https://www.facebook.com/shaneapk/" target="_blank" rel="noopener noreferrer">
                <span>Facebook</span>Shane Nepomuceno
              </a>
            </li>
            <li>
              <a className="card" href="mailto:nepomucenoshanerey@gmail.com">
                <span>Email</span>nepomucenoshanerey@gmail.com
              </a>
            </li>
            <li>
              <a className="card" href="tel:+639958714009">
                <span>Phone</span>0995 871 4009
              </a>
            </li>
          </ul>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Shane Rey Nepomuceno</p>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  )
}
