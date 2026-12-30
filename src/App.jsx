import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, Cpu, Layers3, Bot, Code2 } from 'lucide-react'

const RobotScene = lazy(() => import('./components/RobotScene'))

const projects = [
  { number: '01', name: 'EcoGrid AI', category: 'AI · Renewable energy', description: 'An energy-focused project exploring how data and machine learning can help estimate electricity generation and consumption.', stack: ['AI / ML', 'Energy data', 'Forecasting'], status: 'In development', symbol: 'E' },
  { number: '02', name: 'Agri Vision AI', category: 'AI · Computer vision', description: 'A plant-health concept designed to help identify visible plant problems and support better-informed plant care.', stack: ['Computer vision', 'AI / ML', 'Agriculture'], status: 'Exploration', symbol: 'A' },
  { number: '03', name: 'VyaparBooks', category: 'Full-stack · Business software', description: 'A GST-oriented business application for invoices, inventory, ledgers, vouchers and reports.', stack: ['React', 'Database', 'GST workflows'], status: 'In development', symbol: 'V' },
  { number: '04', name: 'VEDA AI', category: 'Embedded AI · Voice interface', description: 'A personal voice-assistant prototype built around ESP32-S3, with a Python backend and plans for camera and microSD support.', stack: ['ESP32-S3', 'Python', 'Gemini API'], status: 'Hardware prototype', symbol: 'D' },
  { number: '05', name: 'Solar Sense AI', category: 'IoT · Energy monitoring', description: 'An IoT project exploring solar-system monitoring through an ESP32 device and a web dashboard.', stack: ['ESP32', 'IoT', 'React'], status: 'In development', symbol: 'S' }
]

const skills = ['HTML & CSS', 'JavaScript', 'React', 'C', 'Python', 'Git & GitHub', 'ESP32 / IoT', 'AI / ML fundamentals']

function Header() {
  return <header className="topbar">
    <a className="brand" href="#home" aria-label="OM JI GUPTA home"><i /> OJG<span>.DEV</span></a>
    <nav aria-label="Main navigation"><a href="#about">About</a><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav>
    <a className="availability" href="#contact"><i /> Open to opportunities</a>
  </header>
}

function ProjectCard({ project }) {
  return <article className="project">
    <div className="project-symbol" aria-hidden="true"><b>{project.symbol}</b><small>PROJECT / {project.number}</small></div>
    <div className="project-content">
      <div className="project-meta"><span>{project.category}</span><span className="status">{project.status}</span></div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
    </div>
    <span className="project-index">{project.number}</span>
  </article>
}

export default function App() {
  return <main>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <div id="main-content">
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> DEVELOPER · AI & IOT ENTHUSIAST</p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>I build digital<br />ideas into <em>reality.</em></motion.h1>
          <p className="intro">I'm OM JI GUPTA, a Computer Science student interested in web development, artificial intelligence and connected devices. I learn by building practical projects and improving them one step at a time.</p>
          <div className="actions"><a className="primary" href="#work">View selected work <ArrowUpRight size={16} /></a><a className="text-link" href="#contact">Contact me <ArrowUpRight size={15} /></a></div>
          <p className="meta">KANPUR, INDIA <span>/</span> B.TECH COMPUTER SCIENCE</p>
        </div>
        <div className="hero-art" aria-label="Interactive 3D robot illustration">
          <div className="orbit one" /><div className="orbit two" />
          <Suspense fallback={<div className="loading">Loading 3D scene…</div>}><RobotScene /></Suspense>
          <small>INTERACTIVE 3D OBJECT</small>
          <span className="art-caption">Curiosity, code &amp; making things work.</span>
        </div>
        <a className="scroll" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="about wrap section" id="about">
        <p className="kicker">01 / ABOUT</p>
        <div className="about-grid">
          <div className="profile-frame"><div className="profile-placeholder">OJ</div><img src="/profile.jpg" alt="Portrait of OM JI GUPTA" onError={event => { event.currentTarget.style.display = 'none' }} /><span>OM JI GUPTA · DEVELOPER</span></div>
          <div className="about-copy">
            <h2>Curious by nature.<br /><em>Builder by practice.</em></h2>
            <p>I'm pursuing a B.Tech in Computer Science and Engineering at Allenhouse Institute of Technology. My interests sit at the intersection of software, AI and electronics.</p>
            <p>I work with frontend technologies and programming fundamentals, and I'm learning backend development through projects. I like understanding how each part works, from the interface a person uses to the device and service behind it.</p>
            <div className="focus-list"><span><Code2 size={16} /> Web development</span><span><Cpu size={16} /> AI &amp; robotics</span><span><Bot size={16} /> Embedded systems</span></div>
            <p className="detail">ALLENHOUSE INSTITUTE OF TECHNOLOGY · KANPUR, INDIA</p>
          </div>
        </div>
      </section>

      <section className="work wrap section" id="work">
        <p className="kicker">02 / SELECTED PROJECTS</p>
        <div className="section-heading"><h2>Built through<br /><em>experimentation.</em></h2><p>A selection of software and hardware projects.<br />Some are active prototypes and ongoing builds.</p></div>
        <div className="projects">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
        <p className="project-footnote">Project status is shown as it stands today. Public demos and source links will be added when available.</p>
      </section>

      <section className="skills wrap section" id="skills">
        <p className="kicker">03 / SKILLS &amp; TOOLS</p>
        <div className="skills-grid"><h2>Tools I use.<br /><em>Skills I'm growing.</em></h2><div><p className="skills-intro">My current toolkit spans frontend development, programming and hands-on electronics. I'm continuing to build depth through regular practice.</p><div className="skill-list">{skills.map((skill, index) => <span key={skill}><i>{String(index + 1).padStart(2, '0')}</i>{skill}</span>)}</div></div></div>
      </section>

      <section className="contact wrap section" id="contact">
        <p className="kicker">04 / CONTACT</p>
        <div className="contact-inner"><div><p className="eyebrow">HAVE A PROJECT OR AN IDEA?</p><h2>Let's build<br />something <em>useful.</em></h2></div><a className="contact-link" href="mailto:omjig25@gmail.com">Email me <ArrowUpRight size={20} /></a></div>
        <footer><span>© 2026 OM JI GUPTA</span><span>BUILT WITH REACT · THREE.JS</span><div><a href="https://github.com/omji34330" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href="https://linkedin.com/in/om-ji-gupta-66395a289" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href="mailto:omjig25@gmail.com" aria-label="Email"><Mail size={17} /></a></div></footer>
      </section>
    </div>
  </main>
}
