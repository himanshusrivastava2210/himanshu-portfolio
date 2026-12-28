import CopyEmail from './components/CopyEmail'
import Developer from './components/Developer'
import HoloPanels from './components/HoloPanels'
import LogPreview from './components/LogPreview'
import Logo from './components/Logo'
import ProjectCard from './components/ProjectCard'
import Skyline from './components/Skyline'
import ThemeToggle from './components/ThemeToggle'
import ToptalBadge from './components/ToptalBadge'
import { aiProject, alsoUses, awards, certifications, education, impact, jobs, profile, stack } from './content'
import { useParallax } from './useParallax'

const nav = [
  ['Experience', '#experience'],
  ['Project', '#project'],
  ['Stack', '#stack'],
  ['Contact', '#contact'],
]

const external = { target: '_blank', rel: 'noreferrer' }

export default function App() {
  useParallax()

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav glass">
        <a className="nav-name" href="#top" aria-label="Back to top">HS</a>
        <nav aria-label="Sections">
          {nav.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <ThemeToggle />
      </header>

      <section className="hero" id="top" data-scene="top">
        <div className="scene" aria-hidden="true">
          <div className="layer sun-layer" data-depth="0.62" data-sway="-6"><div className="sun" /></div>
          <div className="layer" data-depth="0.46" data-sway="-12"><Skyline className="sky-far" seed={4127} rise={250} width={62} /></div>
          <div className="layer traffic" data-depth="0.38" data-sway="-16"><i /><i /><i /></div>
          <div className="layer" data-depth="0.3" data-sway="-22"><Skyline className="sky-mid" seed={981} rise={230} width={84} lights={0.1} /></div>
          <div className="layer" data-depth="0.14" data-sway="-36"><Skyline className="sky-near" seed={7703} rise={150} width={120} lights={0.07} /></div>
          <div className="layer" data-depth="0" data-sway="-52"><Developer /></div>
          <HoloPanels />
          <div className="ledge" />
        </div>
        <div className="hero-copy wrap" data-depth="0.22">
          <h1>
            <span>{profile.firstName}</span> <span>{profile.lastName}</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#experience">See my work</a>
            <a className="btn btn-glass glass" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn btn-glass glass" href={profile.resume} download>Download resume</a>
            <a className="btn btn-glass glass" href={profile.toptal} {...external} aria-label="Hire me on Toptal">Hire me</a>
          </div>
        </div>
      </section>

      <main id="main">
        <section className="impact wrap" aria-label="Results">
          {impact.map((item) => (
            <div className="neu impact-item" key={item.label}>
              <p className="impact-value">{item.value}</p>
              <p className="impact-label">{item.label}</p>
              <p className="muted">{item.source}</p>
            </div>
          ))}
        </section>

        <section className="experience" id="experience" data-scene>
          <div className="drift" aria-hidden="true">
            <div className="orb orb-ember" data-depth="0.42" data-sway="20" />
            <div className="orb orb-steel" data-depth="0.24" data-sway="-24" />
            <div className="orb orb-ring" data-depth="-0.12" data-sway="34" />
          </div>
          <div className="wrap">
            <h2>Experience</h2>
            {jobs.map((job) => (
              <article className="job" key={job.company}>
                <header className="job-head">
                  <Logo src={job.logo} size="lg" background={job.logoBg} />
                  <h3>{job.company}</h3>
                  <p>{job.title}</p>
                  <p className="muted">{job.dates}<br />{job.place}</p>
                </header>
                <div className="job-projects">
                  {job.projects.map((project) => <ProjectCard key={project.name} project={project} />)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="project" id="project" data-scene>
          <div className="drift" aria-hidden="true">
            <div className="orb orb-project" data-depth="0.2" data-sway="26" />
          </div>
          <div className="wrap project-grid">
            <div>
              <h2>{aiProject.name}</h2>
              <p className="lead">{aiProject.summary}</p>
              <div className="actions">
                {aiProject.repo && <a className="btn btn-primary" href={aiProject.repo} {...external}>View the code</a>}
                {aiProject.demo && <a className="btn btn-neu" href={aiProject.demo} {...external}>Try the demo</a>}
              </div>
            </div>
            <LogPreview />
          </div>
        </section>

        <section className="stack wrap" id="stack" data-scene>
          <h2>The full stack</h2>
          <div className="stack-layers">
            {stack.map(({ layer, items }) => (
              <div className="stack-layer neu" key={layer}>
                <h3>{layer}</h3>
                <ul>
                  {items.map((item) => <li className="key" key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="muted stack-also">{alsoUses}</p>
        </section>

        <section className="credentials wrap" aria-label="Credentials">
          <div>
            <h2>Certifications</h2>
            <ul className="plain">
              {certifications.map((c) => <li key={c.name}>{c.name}<Logo src={c.logo} size="sm" /></li>)}
            </ul>
          </div>
          <div>
            <h2>Awards</h2>
            <ul className="plain">
              {awards.map((a) => <li key={a.name}>{a.name}<span className="muted">{a.where}</span></li>)}
            </ul>
            <h2 className="edu">Education</h2>
            <div className="edu-row">
              <div>
                <p>{education.degree}</p>
                <p className="muted">{education.school}, {education.year}</p>
              </div>
              <Logo src={education.logo} size="md" />
            </div>
          </div>
        </section>
      </main>

      <footer className="contact" id="contact" data-scene="bottom">
        <div className="scene" aria-hidden="true">
          <div className="layer" data-depth="-0.45"><div className="sun sun-dawn" /></div>
          <div className="layer" data-depth="-0.24" data-sway="-14"><Skyline className="sky-far" seed={5521} rise={210} width={66} /></div>
          <div className="layer" data-depth="-0.08" data-sway="-30"><Skyline className="sky-near" seed={3109} rise={130} width={110} lights={0.06} /></div>
        </div>
        <div className="wrap">
          <div className="glass contact-card">
            <div>
              <h2>Let’s talk</h2>
              <p>The quickest way to reach me is email. I’m based in {profile.location}.</p>
              <div className="contact-row">
                <a className="contact-mail" href={`mailto:${profile.email}`}>{profile.email.split('@')[0]}<wbr />@{profile.email.split('@')[1]}</a>
                <CopyEmail />
              </div>
              <div className="contact-links">
                <a className="icon-btn" href={profile.linkedin} {...external} aria-label="LinkedIn profile" title="LinkedIn profile">
                  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                    <rect width="24" height="24" rx="3" fill="#0a66c2" />
                    <path fill="#fff" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                  </svg>
                </a>
                <a className="icon-btn" href={profile.resume} download aria-label="Download resume (PDF)" title="Download resume (PDF)">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 2.5H6.5A2 2 0 0 0 4.5 4.5v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z" /><path d="M14 2.5V8h5.5M12 11v6.5M9 14.7l3 2.8 3-2.8" />
                  </svg>
                </a>
                {profile.github && <a className="btn btn-neu" href={profile.github} {...external}>GitHub</a>}
              </div>
            </div>
            <ToptalBadge />
          </div>
        </div>
      </footer>
    </>
  )
}
