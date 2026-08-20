import { useEffect, useRef, useState } from "react";

const profile = {
  name: "KANAGA SIVESH K S",
  role: "Software Engineer",
  focus: "API Integrations & Automation",
  location: "Chennai / India",
  email: "kanagasivesh@gmail.com",
  github: "https://github.com/kanagasivesh",
  linkedin: "https://www.linkedin.com/in/kanagasivesh/",
  resume: "/resume/Kanaga_Sivesh_Resume.pdf"
};

const core = [
  ["01", "API Integration", "ASP.NET Core Web API, REST endpoints, JSON/XML, authentication and Postman."],
  ["02", "Data & SQL", "SQL Server, MySQL, schema design, queries and validation logic."],
  ["03", "Automation", "C# and Python scripts/services for repeatable data exchange and processing."],
  ["04", "Real-Time Systems", "Multithreaded processing, TCP/IP and sensor-to-application workflows."],
  ["05", "Engineering", "Git, Agile/Scrum, testing, code reviews and technical documentation."],
  ["06", "Cloud & Tools", "Azure, AWS, GCP working knowledge, Visual Studio, Figma and Linux."]
];

const skills = [
  "C#", ".NET", "ASP.NET Core", "Web API", "REST", "JSON", "XML",
  "Python", "JavaScript", "SQL", "SQL Server", "MySQL", "React",
  "Git", "Postman", "Azure", "AWS", "GCP", "TCP/IP", "Agile/Scrum",
  "Testing", "Automation", "Linux"
];

const experience = [
  {
    date: "MAY 2026 — PRESENT",
    role: "Engineer",
    company: "Kana Design Studio (Teamstech), Chennai",
    points: [
      "Developed and maintained system integrations using REST APIs and ASP.NET Core.",
      "Built C# and Python automation for data exchange and processing workflows.",
      "Worked with SQL Server/MySQL databases and validation logic.",
      "Troubleshot real-time integration failures and collaborated across teams.",
      "Worked within Agile/Scrum SDLC practices, testing and documentation."
    ]
  },
  {
    date: "MAY 2025 — APR 2026",
    role: "Graduate Engineer Trainee",
    company: "Kana Design Studio (Teamstech), Chennai",
    points: [
      "Developed C# validation logic for a real-time industrial control system.",
      "Built automation tooling to reduce manual engineering effort.",
      "Worked across C#, .NET, ASP.NET Core, React.js, SQL Server/MySQL and Git."
    ]
  }
];

const projects = [
  {
    id: "01",
    type: "SYSTEM INTEGRATION",
    title: "Scan To Van",
    subtitle: "Mismatch Prevention Conveyor Control System",
    stack: "C# · .NET · SQL Server · VC2000 · ID6200M",
    description: "A real-time validation pipeline from sensor trigger and camera data capture through processing, database validation and automated pass/fail control."
  },
  {
    id: "02",
    type: "ENGINEERING",
    title: "Wearable Antenna Array",
    subtitle: "Area Detection",
    stack: "RF · Signal Engineering · Data Analysis",
    description: "Engineering work involving RF and signal concepts, data collection, variable identification and output evaluation."
  },
  {
    id: "03",
    type: "AI / ML",
    title: "ML Sentiment Classifier",
    subtitle: "Machine Learning Project",
    stack: "Python · TensorFlow · Model Evaluation",
    description: "Machine learning work focused on structured model evaluation and validation."
  }
];

function Icon({ type }) {
  const map = {
    down: "↘",
    up: "↗",
    menu: "☰",
    close: "×",
    github: "GH",
    linkedin: "in",
    mail: "@",
    resume: "PDF"
  };
  return <span className={"plain-icon " + type}>{map[type]}</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("home");
  const progress = useRef(null);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]").forEach(el => revealObserver.observe(el));

    const sections = ["home","about","core","skills","experience","projects","education","contact"]
      .map(id => document.getElementById(id)).filter(Boolean);

    const sectionObserver = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach(el => sectionObserver.observe(el));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progress.current) progress.current.style.transform = `scaleY(${Math.max(.04, p)})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const nav = ["about","core","skills","experience","projects","education","contact"];

  return (
    <div className={"site " + (dark ? "dark" : "")}>
      <aside className="side-rail">
        <span className="rail-name">{profile.name}</span>
        <div className="rail-track"><i ref={progress}></i></div>
        <span className="rail-end">08</span>
      </aside>

      <header className="topbar">
        <button className="monogram" onClick={() => go("home")}>KS</button>

        <nav className="desktop-nav">
          {nav.map((id, i) => (
            <button key={id} className={active === id ? "active" : ""} onClick={() => go(id)}>
              <span>0{i + 1}</span>{id}
            </button>
          ))}
        </nav>

        <div className="top-actions">
          <button className="mode" onClick={() => setDark(v => !v)}>{dark ? "LIGHT" : "DARK"}</button>
          <button className="menu-button" onClick={() => setMenuOpen(v => !v)} aria-label="Open navigation">
            <Icon type={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-nav">
          <button onClick={() => go("home")}>00 <span>home</span></button>
          {nav.map((id, i) => <button key={id} onClick={() => go(id)}>0{i+1} <span>{id}</span></button>)}
        </nav>
      )}

      <main>
        <section id="home" className="hero">
          <div className="hero-meta"><span>SOFTWARE ENGINEER</span><span>CHENNAI / INDIA</span></div>
          <div className="hero-grid">
            <div>
              <p className="eyebrow" data-reveal>ENGINEERED MOTION / PORTFOLIO 2026</p>
              <h1 data-reveal><span>KANAGA</span><span>SIVESH</span></h1>
              <div className="hero-bottom" data-reveal>
                <p>I build software systems where <b>APIs, data, automation</b> and real-time engineering meet.</p>
                <button className="round-button" onClick={() => go("about")}><Icon type="down" /></button>
              </div>
            </div>
            <div className="hero-art" data-reveal>
              <div className="orbit orbit-a"></div><div className="orbit orbit-b"></div><div className="orbit orbit-c"></div>
              <div className="art-core">KS</div>
              <span className="tag tag-a">C#</span><span className="tag tag-b">API</span>
              <span className="tag tag-c">SQL</span><span className="tag tag-d">AUTO</span>
            </div>
          </div>
          <div className="scroll-hint">SCROLL TO EXPLORE <i></i></div>
        </section>

        <section id="about" className="section">
          <div className="section-head" data-reveal><span>01</span><b>ABOUT</b></div>
          <div className="about-grid">
            <h2 data-reveal>Software<br/><em>with purpose.</em></h2>
            <div data-reveal>
              <p className="lead">Software Engineer with experience building system integrations using REST APIs, SQL and automated data workflows.</p>
              <p className="muted">My work sits between application software, data validation, automation and real-time systems, backed by an Electronics & Communication engineering foundation.</p>
              <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">OPEN RESUME <Icon type="up" /></a>
            </div>
          </div>
        </section>

        <section id="core" className="section">
          <div className="section-head" data-reveal><span>02</span><b>CORE</b></div>
          <div className="core-intro" data-reveal>
            <h2>How I<br/><em>engineer.</em></h2>
            <p>Six practical areas connecting software development with real-world engineering workflows.</p>
          </div>
          <div className="core-list">
            {core.map(([n, title, text]) => (
              <article className="core-row" data-reveal key={title}>
                <span>{n}</span><h3>{title}</h3><p>{text}</p><span className="row-arrow"><Icon type="up" /></span>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-head" data-reveal><span>03</span><b>SKILLS</b></div>
          <div className="skills-grid">
            <div className="skill-orbit" data-reveal>
              <div className="skill-center">.NET</div>
              {skills.slice(0, 12).map((s, i) => <span key={s} style={{ "--i": i }}>{s}</span>)}
            </div>
            <div data-reveal>
              <h2>The<br/><em>toolbox.</em></h2>
              <div className="skill-pills">{skills.map(s => <span key={s}>{s}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-head" data-reveal><span>04</span><b>EXPERIENCE</b></div>
          {experience.map(item => (
            <article className="experience-row" data-reveal key={item.role}>
              <div className="exp-date">{item.date}</div>
              <div><h2>{item.role}</h2><h3>{item.company}</h3>
                <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>

        <section id="projects" className="section">
          <div className="section-head" data-reveal><span>05</span><b>SELECTED WORK</b></div>
          <div className="projects">
            {projects.map(project => (
              <article className="project" data-reveal key={project.id}>
                <span className="project-no">{project.id}</span>
                <div>
                  <small>{project.type}</small>
                  <h2>{project.title}</h2><h3>{project.subtitle}</h3>
                  <p>{project.description}</p><div className="stack">{project.stack}</div>
                </div>
                <span className="project-icon"><Icon type="up" /></span>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-head" data-reveal><span>06</span><b>EDUCATION</b></div>
          <div className="education" data-reveal>
            <span>AUG 2020 — APR 2024</span>
            <h2>B.E. Electronics & Communication Engineering</h2>
            <p>Velammal Engineering College, Chennai</p><strong>CGPA 7.28 / 10</strong>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="section-head" data-reveal><span>07</span><b>CONTACT</b></div>
          <div data-reveal>
            <p className="contact-kicker">LET'S BUILD<br/><em>SOMETHING USEFUL.</em></p>
            <a className="big-email" href={"mailto:" + profile.email}>{profile.email}</a>
            <div className="contact-links">
              <a href={profile.github} target="_blank" rel="noreferrer">GITHUB <Icon type="github" /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN <Icon type="linkedin" /></a>
              <a href={"mailto:" + profile.email}>EMAIL <Icon type="mail" /></a>
              <a href={profile.resume} target="_blank" rel="noreferrer">RESUME <Icon type="resume" /></a>
            </div>
          </div>
        </section>
      </main>

      <footer><span>© {new Date().getFullYear()} {profile.name}</span><span>{profile.focus}</span><span>{profile.location}</span></footer>
    </div>
  );
}

export default App;
