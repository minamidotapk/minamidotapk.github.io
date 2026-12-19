import Layout from './Layout'

type Credential = {
  type: 'Award' | 'Certificate' | 'Credential'
  title: string
  issuer: string
  date: string
  image?: string // e.g. 'credentials/my-certificate.jpg' inside public/
  url?: string // online verification link, if any
}

// Add entries here. A group shows a placeholder card until it has at least one.
const credentials: Credential[] = []

const groups = [
  { type: 'Award', title: 'Awards', empty: 'Awards and recognitions will appear here.' },
  { type: 'Certificate', title: 'Certificates', empty: 'Training, seminar and course certificates will appear here.' },
  { type: 'Credential', title: 'Credentials', empty: 'Licenses and professional credentials will appear here.' },
] as const

const facts = [
  { label: 'Course', value: 'BS Information Technology' },
  { label: 'School', value: 'OMSC – Mamburao Campus' },
  { label: 'Focus', value: 'Web Development & Graphic Design' },
]

type Entry = { role: string; org: string; when: string; place?: string; text?: string; skills?: string[] }

// from LinkedIn, newest first
const work: Entry[] = [
  {
    role: 'Junior Web Designer',
    org: 'Meddgen – IT Solutions · Part-time',
    when: 'Dec 2024 – Apr 2025',
    place: 'Mamburao, Mimaropa · On-site',
    text: 'Started with a week of market research, then worked as a Junior Web Designer and Web Developer creating website designs for projects centered on incontinence products.',
    skills: ['Web Development', 'Web Design'],
  },
]

const leadership: Entry[] = [
  {
    role: 'Public Information Officer',
    org: 'Supreme Student Government · OMSC Mamburao Campus',
    when: 'Aug 2025 – Jun 2026',
    text: 'Managed the creation and dissemination of official information, announcements and promotional materials for school activities and programs.',
    skills: ['Graphic Design', 'Layout Design'],
  },
  {
    role: 'Auditor',
    org: 'Sci-Math Club · OMSC Mamburao Campus',
    when: 'Aug 2025 – May 2026',
    skills: ['Financial Analysis', 'Financial Audits'],
  },
  {
    role: 'President',
    org: 'Sci-Math Club · OMSC Mamburao Campus',
    when: 'Sep 2024 – Aug 2025',
    text: 'Led the Sci-Math Club by overseeing organizational operations, officer performance and activity implementation.',
    skills: ['Program Management', 'Graphic Design'],
  },
]

function Timeline({ items }: { items: Entry[] }) {
  return (
    <ol className="timeline">
      {items.map((r) => (
        <li key={r.role + r.when}>
          <span className="label">{r.when}</span>
          <h3>{r.role}</h3>
          <p className="org">{r.org}</p>
          {r.place && <p className="place">{r.place}</p>}
          {r.text && <p>{r.text}</p>}
          {r.skills && (
            <ul className="chips" aria-label="Skills">
              {r.skills.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}

const crafts = [
  { title: 'Development', text: 'Web apps from database to interface.', icons: ['react-original', 'postgresql-original', 'csharp-original'] },
  { title: 'Graphic Design', text: 'Posters, pubmats and social media graphics.', icons: ['canva-original', 'photoshop-original'] },
]

export default function About() {
  return (
    <Layout page="about">
      <section className="about-hero container">
        <div>
          <p className="eyebrow">About me</p>
          <h1>
            Hi, I'm <span className="grad">Shane</span>.
          </h1>
          <p className="about-lead">
            I'm Shane Rey Nepomuceno, a developer and graphic designer who studied BS Information Technology at
            Occidental Mindoro State College – Mamburao Campus.
          </p>
          <p className="about-lead">
            I build web apps like QueBite, and I design publication materials and social media graphics for campus
            organizations.
          </p>
        </div>
        <img className="about-photo" src="profile.jpg" alt="Shane Rey Nepomuceno" width={800} height={1066} />
      </section>

      <section className="container">
        <ul className="facts-row">
          {facts.map((f) => (
            <li key={f.label} className="card">
              <span className="label">{f.label}</span>
              <strong>{f.value}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section">
        <p className="eyebrow">What I do</p>
        <h2>Two crafts, one workflow</h2>
        <div className="duo">
          {crafts.map((c) => (
            <article key={c.title} className="card">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <div className="duo-icons">
                {c.icons.map((i) => (
                  <img key={i} src={`icons/${i}.svg`} alt="" width={30} height={30} loading="lazy" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="container section">
        <p className="eyebrow">Experience</p>
        <h2>Work experience</h2>
        <Timeline items={work} />
      </section>

      <section id="leadership" className="container section">
        <p className="eyebrow">Leadership</p>
        <h2>Campus involvement</h2>
        <Timeline items={leadership} />
      </section>

      <section id="credentials" className="container section">
        <p className="eyebrow">Recognition</p>
        <h2>Awards, certificates & credentials</h2>
        <div className="cred-groups">
          {groups.map((g) => {
            const items = credentials.filter((c) => c.type === g.type)
            return (
              <div key={g.type}>
                <h3>{g.title}</h3>
                <ul className="cred-list">
                  {items.map((c) => (
                    <li key={c.title} className="cred card">
                      {c.image && (
                        <a href={c.image} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden>
                          <img src={c.image} alt="" loading="lazy" />
                        </a>
                      )}
                      <span className="badge">{c.type}</span>
                      <h4>{c.title}</h4>
                      <p>
                        {c.issuer} · {c.date}
                      </p>
                      {c.url && (
                        <a href={c.url} target="_blank" rel="noopener noreferrer">
                          View credential <span aria-hidden>↗</span>
                        </a>
                      )}
                    </li>
                  ))}
                  {items.length === 0 && (
                    <li className="cred card is-empty">
                      <span className="cred-thumb skeleton" aria-hidden />
                      <span className="badge">{g.type}</span>
                      <span className="skeleton" aria-hidden />
                      <span className="skeleton short" aria-hidden />
                      <p>{g.empty}</p>
                    </li>
                  )}
                </ul>
              </div>
            )
          })}
        </div>
      </section>
    </Layout>
  )
}
