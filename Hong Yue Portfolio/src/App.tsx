import {
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from 'react'

type PageId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'skillswap'
  | 'studysync'
  | 'journey'
  | 'contact'

const pages: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'skillswap', label: 'SkillSwap' },
  { id: 'studysync', label: 'StudySync' },
  { id: 'journey', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

const projectData = {
  skillswap: {
    number: '01',
    title: 'SkillSwap',
    eyebrow: 'Peer-to-peer learning',
    summary: 'Anyone can teach a skill or learn one from someone else.',
    teamBuilt:
      'Our team built a place where anyone can teach a skill or learn one from someone else.',
    contribution: 'I worked on messaging and session scheduling.',
    stack: ['Node.js', 'MySQL', 'Messaging', 'Scheduling'],
    github: 'https://github.com/25039766-AmirBak/C237_CA2_Project',
  },
  studysync: {
    number: '02',
    title: 'StudySync',
    eyebrow: 'Study session organiser',
    summary:
      'One place to organise study sessions that were getting lost in group chats.',
    teamBuilt:
      'Our team built one place to organise study sessions. Hosts post the date, time, module, topic and venue for others to view.',
    contribution:
      'I improved features across the site and deployed it to Google Cloud Run.',
    stack: ['Node.js', 'Google Cloud Run', 'CI/CD', 'Docker'],
    github: 'https://github.com/hongyuerp/StudySync',
  },
} as const

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d={diagonal ? 'M5 15 15 5M7 5h8v8' : 'M3 10h14M11 4l6 6-6 6'}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PageLink({
  to,
  children,
  className = '',
  ...props
}: {
  to: PageId
  children: ReactNode
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return (
    <a href={`#${to}`} className={className} {...props}>
      {children}
    </a>
  )
}

function Header({ active }: { active: PageId }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => setMenuOpen(false), [active])

  return (
    <header className="site-header">
      <PageLink to="home" className="brand" aria-label="Hong Yue, home">
        <span className="brand-mark">HY</span>
        <span className="brand-name">Hong Yue</span>
      </PageLink>

      <button
        className="menu-button"
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
      >
        Menu
      </button>

      <nav
        id="site-navigation"
        className={`site-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label="Main navigation"
      >
        {pages.map((page) => (
          <PageLink
            key={page.id}
            to={page.id}
            className={active === page.id ? 'active' : ''}
          >
            {page.label}
          </PageLink>
        ))}
      </nav>
    </header>
  )
}

function Footer({ active }: { active: PageId }) {
  const index = pages.findIndex((page) => page.id === active)
  const next = pages[(index + 1) % pages.length]

  return (
    <footer className="site-footer">
      <p>Hong Yue · IT student &amp; developer</p>
      <PageLink to={next.id} className="next-link">
        Next: {next.label} <Arrow />
      </PageLink>
    </footer>
  )
}

function PageShell({
  active,
  children,
  className = '',
}: {
  active: PageId
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`app-shell ${className}`}>
      <Header active={active} />
      <main>{children}</main>
      <Footer active={active} />
    </div>
  )
}

function Home() {
  return (
    <PageShell active="home" className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span />
            Hello, welcome to my portfolio
          </p>
          <h1>
            Hi, I’m <em>Hong Yue.</em>
          </h1>
          <p className="hero-intro">
            I’m studying Information Technology at Republic Polytechnic,
            majoring in Full Stack Development. I worked on messaging and
            session scheduling for SkillSwap and deployed StudySync to Google
            Cloud Run.
          </p>
          <PageLink to="projects" className="button primary-button">
            View my work <Arrow />
          </PageLink>
        </div>

        <div className="hero-visual" aria-label="A developer workspace illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="code-window">
            <div className="window-top">
              <i />
              <i />
              <i />
            </div>
            <div className="code-line line-one" />
            <div className="code-line line-two" />
            <div className="code-line line-three" />
            <div className="code-line line-four" />
            <span className="code-label">&lt;build /&gt;</span>
          </div>
          <div className="lime-badge">IT</div>
          <div className="status-card">
            <span className="status-dot" />
            Learning by making
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2>Ideas I’ve built</h2>
          </div>
          <PageLink to="projects" className="text-link">
            See all projects <Arrow />
          </PageLink>
        </div>
        <div className="project-grid">
          <ProjectCard project="skillswap" />
          <ProjectCard project="studysync" />
        </div>
      </section>
    </PageShell>
  )
}

function ProjectCard({ project }: { project: keyof typeof projectData }) {
  const item = projectData[project]
  return (
    <article className={`project-card ${project}`}>
      <div className="project-card-top">
        <span>{item.number}</span>
        <span>{item.eyebrow}</span>
      </div>
      <div className="project-symbol" aria-hidden="true">
        {project === 'skillswap' ? (
          <>
            <span>S</span>
            <span>S</span>
          </>
        ) : (
          <>
            <b />
            <b />
            <b />
          </>
        )}
      </div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <p className="contribution-line">
        <strong>My contribution:</strong> {item.contribution}
      </p>
      <PageLink to={project} className="circle-link" aria-label={`View ${item.title}`}>
        <Arrow diagonal />
      </PageLink>
    </article>
  )
}

function About() {
  const values = [
    ['01', 'Stay curious', 'I like learning new ways to write cleaner, better code.'],
    ['02', 'Start small', 'I try ideas in small programs before building them further.'],
    ['03', 'Keep improving', 'Every project is a chance for me to learn something new.'],
  ]

  return (
    <PageShell active="about">
      <section className="page-hero split-hero">
        <div>
          <p className="section-kicker">A little about me</p>
          <h1>
            Curious by nature.
            <br />
            <em>Practical by choice.</em>
          </h1>
        </div>
        <div className="about-statement">
          <span className="quote-mark">“</span>
          <p>
            I enjoy coding, learning new ways to write code and trying out
            ideas in small programs.
          </p>
        </div>
      </section>

      <section className="values-section">
        <div className="section-heading-row">
          <h2>How I like to work</h2>
          <span className="count-label">03 principles</span>
        </div>
        <div className="values-grid">
          {values.map(([number, title, description]) => (
            <article className="value-card" key={number}>
              <span className="value-number">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  )
}

const skillGroups = [
  { number: '01', title: 'Programming & web', skills: ['Python', 'Node.js', 'HTML'] },
  { number: '02', title: 'Databases & platforms', skills: ['MySQL', 'Supabase'] },
  {
    number: '03',
    title: 'Cloud & DevOps',
    skills: ['Google Cloud Run', 'Git', 'GitHub Actions', 'CI/CD', 'Docker'],
  },
  { number: '04', title: 'Quality', skills: ['Software testing'] },
  {
    number: '05',
    title: 'Virtualisation',
    skills: ['VMware Workstation', 'VirtualBox'],
  },
]

function Skills() {
  return (
    <PageShell active="skills">
      <section className="page-hero compact-hero">
        <p className="section-kicker">My toolkit</p>
        <h1>
          Skills I use to
          <br />
          <em>make things work.</em>
        </h1>
        <div className="learning-pill">
          <span />
          I’m currently learning <strong>React</strong>
        </div>
      </section>
      <section className="skills-list" aria-label="Skills by area">
        {skillGroups.map((group) => (
          <article className="skill-row" key={group.number}>
            <span className="skill-number">{group.number}</span>
            <h2>{group.title}</h2>
            <div className="tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
              {group.number === '03' && (
                <PageLink to="studysync" className="skill-evidence-link">
                  See how I used Cloud Run in StudySync <Arrow />
                </PageLink>
              )}
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  )
}

function Projects() {
  return (
    <PageShell active="projects">
      <section className="page-hero compact-hero projects-heading">
        <p className="section-kicker">Selected projects</p>
        <h1>
          Work made with
          <br />
          <em>purpose &amp; curiosity.</em>
        </h1>
      </section>
      <section className="project-grid project-page-grid">
        {(Object.keys(projectData) as (keyof typeof projectData)[]).map((key) => {
          const project = projectData[key]
          return (
            <article className="project-overview" key={key}>
              <div className={`project-art ${key}`}>
                <span className="project-index">{project.number}</span>
                <div className="art-word">{key === 'skillswap' ? 'SWAP' : 'SYNC'}</div>
              </div>
              <p className="section-kicker">{project.eyebrow}</p>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <p className="overview-contribution">
                <strong>My contribution:</strong> {project.contribution}
              </p>
              <PageLink to={key} className="button outline-button">
                View project <Arrow />
              </PageLink>
            </article>
          )
        })}
      </section>
    </PageShell>
  )
}

function ProjectDetail({ project }: { project: keyof typeof projectData }) {
  const item = projectData[project]
  return (
    <PageShell active={project} className="detail-page">
      <section className="detail-hero">
        <div className="detail-title">
          <p className="section-kicker">
            Project {item.number} · {item.eyebrow}
          </p>
          <h1>{item.title}</h1>
        </div>
        <p className="detail-summary">{item.summary}</p>
      </section>

      <section className={`detail-showcase ${project}`}>
        <span className="showcase-word">
          {project === 'skillswap' ? 'SHARE' : 'PLAN'}
        </span>
        <div className="floating-ui ui-one">
          {project === 'skillswap' ? 'Teach what you know' : 'Study session'}
        </div>
        <div className="floating-ui ui-two">
          <span className="status-dot" />
          {project === 'skillswap' ? 'Session confirmed' : 'Cloud deployed'}
        </div>
      </section>

      <section className="detail-content">
        <div className="detail-section">
          <p className="section-kicker">Product overview</p>
          <h2>What our team built</h2>
          <p>{item.teamBuilt}</p>
        </div>
        <div className="detail-body">
          <p className="section-kicker">My role</p>
          <h2>My contribution</h2>
          <p>{item.contribution}</p>
          <div className="tags">
            {item.stack.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <a
            className="button primary-button"
            href={item.github}
            target="_blank"
            rel="noreferrer"
          >
            View on GitHub <Arrow diagonal />
          </a>
        </div>
      </section>
    </PageShell>
  )
}

function Journey() {
  return (
    <PageShell active="journey">
      <section className="page-hero compact-hero journey-heading">
        <p className="section-kicker">My journey</p>
        <h1>
          Education &amp;
          <br />
          <em>Experience.</em>
        </h1>
      </section>

      <section className="timeline">
        <div className="timeline-line" />
        <article className="timeline-item">
          <span className="timeline-dot" />
          <p className="timeline-date">Current</p>
          <div className="timeline-card">
            <p className="section-kicker">Education</p>
            <h2>Republic Polytechnic</h2>
            <p>
              I’m pursuing a Diploma in Information Technology, majoring in
              Full Stack Development.
            </p>
          </div>
        </article>
        <article className="timeline-item">
          <span className="timeline-dot" />
          <p className="timeline-date">Apr — Aug 2024</p>
          <div className="timeline-card accent-card">
            <p className="section-kicker">Experience</p>
            <h2>Help Desk Support Intern</h2>
            <h3>Raffles Medical</h3>
            <p>
              I helped employees troubleshoot IT issues on-site and assisted
              with onboarding and offboarding.
            </p>
            <a
              className="button primary-button resume-button"
              href="https://drive.google.com/file/d/10Beu6FDaGZo-aztRhN8U7MDxr7C6jbb_/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
            >
              View my résumé <Arrow diagonal />
            </a>
          </div>
        </article>
        <article className="timeline-item">
          <span className="timeline-dot" />
          <p className="timeline-date">Foundation</p>
          <div className="timeline-card">
            <p className="section-kicker">Education</p>
            <h2>Institute of Technical Education</h2>
            <p>
              I built my foundation in IT before continuing my journey at
              Republic Polytechnic.
            </p>
          </div>
        </article>
      </section>
    </PageShell>
  )
}

function Contact() {
  return (
    <PageShell active="contact" className="contact-page">
      <section className="contact-layout">
        <div className="contact-heading">
          <p className="section-kicker">Let’s connect</p>
          <h1>
            Get in
            <br />
            <em>touch.</em>
          </h1>
          <p>
            Have a question, an idea or just want to say hello? I’d be happy to
            hear from you.
          </p>
        </div>
        <div className="contact-links">
          <a href="mailto:magifroster@gmail.com" className="contact-card">
            <span className="contact-icon">@</span>
            <span>
              <small>Email</small>
              <strong>Email me</strong>
              <b>magifroster@gmail.com</b>
            </span>
            <Arrow diagonal />
          </a>
          <a
            href="https://github.com/hongyuerp"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span className="contact-icon github-icon">GH</span>
            <span>
              <small>Code</small>
              <strong>View my GitHub</strong>
              <b>github.com/hongyuerp</b>
            </span>
            <Arrow diagonal />
          </a>
        </div>
      </section>
      <div className="contact-note">
        <span className="status-dot" />
        Open to learning, collaborating and new opportunities.
      </div>
    </PageShell>
  )
}

function getPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId
  return pages.some((page) => page.id === hash) ? hash : 'home'
}

export default function App() {
  const [page, setPage] = useState<PageId>(getPage)

  useEffect(() => {
    const handleHashChange = () => {
      setPage(getPage())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  if (page === 'home') return <Home />
  if (page === 'about') return <About />
  if (page === 'skills') return <Skills />
  if (page === 'projects') return <Projects />
  if (page === 'skillswap') return <ProjectDetail project="skillswap" />
  if (page === 'studysync') return <ProjectDetail project="studysync" />
  if (page === 'journey') return <Journey />
  return <Contact />
}
