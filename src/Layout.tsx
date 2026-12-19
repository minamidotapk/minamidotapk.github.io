import { useEffect, useRef, type ReactNode } from 'react'

function Spotlight() {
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

  return <div ref={spot} className="bg-spot" aria-hidden />
}

export default function Layout({ page, children }: { page: 'home' | 'about'; children: ReactNode }) {
  const home = page === 'home' ? '' : './'
  return (
    <>
      <Spotlight />
      <header className="nav">
        <a href={page === 'home' ? '#top' : './'} className="logo">
          <img src="logo.svg" alt="" width={34} height={34} />
          <span>Shane Rey</span>
        </a>
        <nav aria-label="Main">
          <a href={`${home}#designs`}>Designs</a>
          <a href={`${home}#skills`}>Skills</a>
          <a href={`${home}#projects`}>Projects</a>
          <a href="about.html" aria-current={page === 'about' ? 'page' : undefined}>About</a>
        </nav>
      </header>

      <main id="top">{children}</main>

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
