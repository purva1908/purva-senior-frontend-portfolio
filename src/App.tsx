import { useState, type ReactNode } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check,
  Code2, Github, Linkedin, Mail, Menu, Sparkles, X
} from "lucide-react";
import { experience, profile, projects, skills } from "./data";

const navItems = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
  ["Experience", "#experience"], ["Contact", "#contact"],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" aria-label="Purva Tayde home">
          <span className="brand-mark">P</span><span>purva<span className="brand-dot">.</span></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR THE RIGHT OPPORTUNITY</div>
            <h1>Building digital<br /><span className="gradient-text">experiences</span> that<br />make an impact.</h1>
            <p className="hero-subtitle">
              I'm <strong>{profile.name}</strong>, a {profile.role} focused on building
              scalable, accessible and high-performance web applications.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
              <a className="button button-ghost" href={profile.resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-meta">
              <span><Code2 size={15} /> React · TypeScript · JavaScript</span>
              <span><BriefcaseBusiness size={15} /> {profile.experience} years experience</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-glow" />
              <img
                src="/profile.jpg"
                alt="Portrait of Purva Tayde"
                className="portrait"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                  const fallback = document.getElementById("portrait-fallback");
                  if (fallback) fallback.style.display = "grid";
                }}
              />
              <div className="portrait-fallback" id="portrait-fallback">
                <span className="fallback-initial">P</span>
                <span className="fallback-caption">Add your photo<br /><small>public/profile.jpg</small></span>
              </div>
              <div className="portrait-tag"><span className="tag-spark"><Sparkles size={14} /></span> Frontend engineer</div>
            </div>
            <div className="floating-card">
              <div className="floating-icon"><Check size={16} /></div>
              <div><strong>Built for impact</strong><span>Clean code. Clear outcomes.</span></div>
            </div>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="stats section-wrap" aria-label="Career highlights">
          <div className="stat"><strong>{profile.experience}<span>+</span></strong><span>Years in frontend</span></div>
          <div className="stat"><strong>React</strong><span>Primary ecosystem</span></div>
          <div className="stat"><strong>UI</strong><span>Architecture & delivery</span></div>
          <div className="stat"><strong>Remote</strong><span>Open to opportunities</span></div>
        </section>

        <section className="section section-wrap" id="about">
          <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title={<>Engineering with <span className="gradient-text">purpose.</span></>} />
          <div className="about-grid">
            <p className="about-lead">{profile.intro}</p>
            <div className="about-detail">
              <p>I care about the details behind a great user experience: predictable state, thoughtful component APIs, responsive behavior, performance and code that teams can confidently maintain.</p>
              <p>My approach combines hands-on implementation with collaboration across product, design, QA and engineering.</p>
              <div className="location-line"><span className="status-dot" /> {profile.location}</div>
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="skills">
          <SectionHeading index="02" eyebrow="MY TOOLKIT" title={<>Skills & <span className="gradient-text">technologies.</span></>} />
          <div className="skills-grid">
            {skills.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top"><span className="skill-index">0{index + 1}</span><Code2 size={19} /></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-wrap" id="projects">
          <SectionHeading index="03" eyebrow="SELECTED WORK" title={<>Things I've <span className="gradient-text">worked on.</span></>} />
          <div className="projects-list">
            {projects.map((project, index) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-content">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  {activeProject === index && (
                    <div className="project-details">
                      <strong>What I focused on</strong>
                      <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
                      {project.note && <p className="project-note">{project.note}</p>}
                    </div>
                  )}
                  <div className="project-actions">
                    <button className="text-link" onClick={() => setActiveProject(activeProject === index ? null : index)}>
                      {activeProject === index ? "Hide details" : "View contribution"} <ArrowUpRight size={15} />
                    </button>
                    {"link" in project && project.link && <a className="text-link" href={project.link} target="_blank" rel="noreferrer">Source code <Github size={15} /></a>}
                  </div>
                </div>
                <div className={`project-art art-${index + 1}`}>
                  <div className="art-window">
                    <div className="window-bar"><i /><i /><i /><span>{index === 0 ? "operations.app" : index === 1 ? "products.app" : "attendance.app"}</span></div>
                    <div className="mock-layout"><div className="mock-sidebar"><b /><b /><b /><b /></div><div className="mock-main"><div className="mock-title" /><div className="mock-kpis"><i /><i /><i /></div><div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /></div><div className="mock-lines"><i /><i /><i /></div></div></div>
                  </div>
                  <span className="art-label">CASE STUDY / 0{index + 1}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-wrap" id="experience">
          <SectionHeading index="04" eyebrow="WHERE I'VE GROWN" title={<>Experience & <span className="gradient-text">contribution.</span></>} />
          <div className="timeline">
            {experience.map((job, index) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
                <div className="timeline-content">
                  <div className="timeline-heading"><div><h3>{job.company}</h3><span>{job.title}</span></div><small>{job.period}</small></div>
                  <p>{job.description}</p>
                  <ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
          <p className="edit-reminder">Update employment dates, titles and bullet points to match your verified work history before publishing.</p>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-orb" />
            <span className="eyebrow"><span className="status-dot" /> LET'S BUILD SOMETHING</span>
            <h2>Have a great project<br />in <span className="gradient-text">mind?</span></h2>
            <p>I'm open to discussing senior frontend opportunities, interesting products and meaningful engineering challenges.</p>
            <a className="button button-primary" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={17} /></a>
            <div className="contact-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">P</span><span>purva<span className="brand-dot">.</span></span></a>
        <span>Designed & built with care · © {new Date().getFullYear()} {profile.name}</span>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

function SectionHeading({ index, eyebrow, title }: { index: string; eyebrow: string; title: ReactNode }) {
  return (
    <div className="section-heading">
      <div className="section-kicker"><span>{index}</span>{eyebrow}</div>
      <h2>{title}</h2>
    </div>
  );
}

export default App;
