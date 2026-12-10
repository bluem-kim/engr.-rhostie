import { useState } from "react";

const experiences = [
  {
    period: "2023 — PRESENT",
    role: "Retail Construction & Operations Supervisor",
    company: "Millennial Zeal Technology Corporation",
    description:
      "Leads nationwide construction and operations for OPPO retail stores, directing four staff and managing six vendors across kiosks, shop-in-shops, boutiques, renovations, and repairs.",
  },
  {
    period: "2020 — 2023",
    role: "Civil Works Design Engineer",
    company: "Primus @ Knowledge Specialists, Inc.",
    description:
      "Designed telecom shelters and equipment rooms for Huawei projects supporting PLDT and SMART nationwide. Produced detailed drawings and oversaw subcontractors from design through implementation.",
  },
  {
    period: "2016 — 2017",
    role: "AutoCAD Operator",
    company: "EGB & Associates Corporation",
    description:
      "Prepared technical drawings and documentation for cell site towers, supporting senior engineers with layout revisions and site plans.",
  },
];

const skills = [
  "Project management",
  "Cost control",
  "Contractor coordination",
  "Site supervision",
  "AutoCAD",
  "Microsoft Office",
];

const pages = [
  { id: "home", label: "Home", href: "/" },
  { id: "personal", label: "Personal", href: "/personal.html" },
  {
    id: "experience",
    label: "Skills & experience",
    href: "/skills-experience.html",
  },
  { id: "achievements", label: "Achievements", href: "/achievements.html" },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 20 20">
      <path d="M4 10h11m0 0-5-5m5 5-5 5" />
    </svg>
  );
}

function SectionLabel({ children }) {
  return (
    <p className="section-label">{children}</p>
  );
}

function Header({ activePage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a aria-label="Go to home page" className="home-logo" href="/">
        R
      </a>
      <button
        aria-controls="site-menu"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        className={`menu-toggle${menuOpen ? " is-open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        type="button"
      >
        <span />
        <span />
      </button>
      <nav
        aria-label="Main navigation"
        aria-hidden={!menuOpen}
        className={`main-nav${menuOpen ? " is-open" : ""}`}
        id="site-menu"
      >
        {pages.map((page) => (
          <a
            aria-current={page.id === activePage ? "page" : undefined}
            className={page.id === activePage ? "active" : ""}
            href={page.href}
            key={page.id}
            onClick={() => setMenuOpen(false)}
          >
            {page.label}
            <ArrowIcon />
          </a>
        ))}
      </nav>
    </header>
  );
}

function HomePage() {
  return (
    <div className="home-page">
      <Header activePage="home" />
      <main className="home-main">
        <section aria-labelledby="hero-title" className="hero">
          <img
            alt="Ma. Rhostie-Anne Labi-labi"
            className="hero-portrait"
            src="/portrait-cutout.png"
          />
          <div className="hero-copy">
            <p className="hero-kicker">LICENSED CIVIL ENGINEER</p>
            <h1 id="hero-title">
              <span>Be</span>
              <strong>Rhostified</strong>
            </h1>
            <p className="hero-name">Ma. Rhostie-Anne Labi-labi</p>
            <p className="hero-specialty">
              DESIGN <i>/</i> CONSTRUCTION <i>/</i> OPERATIONS
            </p>
            <div className="hero-bottom">
              <p>
                Nationwide retail construction and operations, with a
                background in telecom civil works.
              </p>
              <a className="text-link" href="/achievements.html">
                View achievements
              </a>
            </div>
          </div>
        </section>
      </main>
      <section aria-labelledby="explore-title" className="home-explore">
        <div className="explore-heading">
          <div>
            <p className="explore-eyebrow">PORTFOLIO</p>
            <h2 id="explore-title">Explore my work.</h2>
          </div>
          <p>Profile, experience, and project outcomes.</p>
        </div>
        <div className="home-card-grid">
          <a className="home-card" href="/personal.html">
            <div className="home-card-art">
              <img
                alt="Graduation portrait"
                className="home-card-photo"
                src="/graduation-photo.png"
              />
            </div>
            <div className="home-card-title">
              <h3>Personal details</h3>
            </div>
            <p>Education, licensure, and contact details.</p>
          </a>
          <a className="home-card" href="/skills-experience.html">
            <div className="home-card-art blueprint-art">
              <svg aria-hidden="true" viewBox="0 0 600 340">
                <path d="M75 274V113h129v161m0-118h104v118m0-176h139v176M49 274h488M102 143h22m-22 35h22m-22 35h22m105-57h34m-34 40h34m81-112h36m-36 37h36m-36 37h36" />
                <path d="M60 99h160m82-23h170M88 289h393" />
                <circle cx="204" cy="113" r="5" />
                <circle cx="308" cy="157" r="5" />
                <circle cx="447" cy="99" r="5" />
              </svg>
              <span className="blueprint-caption">DESIGN / BUILD / OPERATE</span>
            </div>
            <div className="home-card-title">
              <h3>Skills & experience</h3>
            </div>
            <p>Technical skills and experience across civil works and retail.</p>
          </a>
          <a className="home-card" href="/achievements.html">
            <div className="home-card-art">
              <img
                alt="OPPO employee recognition event"
                className="home-card-photo"
                src="/achievement-team.png"
              />
            </div>
            <div className="home-card-title">
              <h3>Achievements</h3>
            </div>
            <p>Project results and OPPO recognition.</p>
          </a>
        </div>
      </section>
    </div>
  );
}

function PersonalPage() {
  return (
    <>
      <Header activePage="personal" />
      <main className="subpage personal-page">
        <div className="page-heading">
          <SectionLabel>PERSONAL DETAILS</SectionLabel>
          <h1>Professional profile.</h1>
          <p>
            A licensed civil engineer with experience in design, construction,
            and retail operations.
          </p>
        </div>
        <section className="personal-feature">
          <img
            alt="Graduation portrait of Ma. Rhostie-Anne Labi-labi"
            className="personal-photo"
            src="/graduation-photo.png"
          />
          <div className="personal-bio">
            <p className="personal-name">MA. RHOSTIE-ANNE LABI-LABI</p>
            <h2>Licensed Civil Engineer</h2>
            <p className="personal-summary">
              Delivered nationwide telecom civil works for PLDT and Globe,
              handling site design and subcontractor management. Currently
              leads OPPO retail construction and operations nationwide,
              ensuring projects are delivered on schedule, within budget, and
              to brand standards.
            </p>
            <div className="contact-details">
              <a href="mailto:rhostie.labi.labi@gmail.com">
                <span>EMAIL</span>
                rhostie.labi.labi@gmail.com
              </a>
              <a href="tel:+639951062562">
                <span>PHONE</span>
                +63 995 106 2562
              </a>
              <p>
                <span>LOCATION</span>
                Taguig City, Philippines
              </p>
            </div>
          </div>
        </section>
        <div className="personal-records">
          <section>
            <SectionLabel>LICENSE & TRAINING</SectionLabel>
            <article className="record-row">
              <strong>Licensed Civil Engineer</strong>
              <span>Philippines · 2019</span>
            </article>
            <article className="record-row">
              <strong>Construction Occupational Safety and Health</strong>
              <span>COSH · 2020</span>
            </article>
          </section>
          <section>
            <SectionLabel>EDUCATION</SectionLabel>
            <article className="record-row">
              <strong>Bachelor of Science in Civil Engineering</strong>
              <span>TUP Taguig · 2019</span>
            </article>
            <article className="record-row">
              <strong>Civil Engineering Technology</strong>
              <span>TUP Taguig · 2016</span>
            </article>
          </section>
        </div>
      </main>
    </>
  );
}

function SkillsExperiencePage() {
  return (
    <>
      <Header activePage="experience" />
      <main className="subpage career-page">
        <div className="page-heading">
          <SectionLabel>SKILLS & EXPERIENCE</SectionLabel>
          <h1>Practice, with purpose.</h1>
          <p>
            Project leadership grounded in technical design and hands-on
            construction experience.
          </p>
        </div>
        <section className="skills-panel">
          <div className="subsection-title">
            <span>CAPABILITIES</span>
            <h2>Areas of practice</h2>
          </div>
          <ul className="skills-list">
            {skills.map((skill) => (
              <li key={skill}>
                {skill}
              </li>
            ))}
          </ul>
        </section>
        <section className="experience-panel">
          <div className="subsection-title">
            <span>CAREER HISTORY</span>
            <h2>Professional experience</h2>
          </div>
          <div className="career-list">
            {experiences.map((experience) => (
              <article className="career-row" key={experience.role}>
                <span className="career-period">{experience.period}</span>
                <div className="career-detail">
                  <h3>{experience.role}</h3>
                  <p className="career-company">{experience.company}</p>
                  <p className="career-description">{experience.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

function AchievementsPage() {
  return (
    <>
      <Header activePage="achievements" />
      <main className="subpage achievements-page">
        <div className="page-heading">
          <SectionLabel>ACHIEVEMENTS</SectionLabel>
          <h1>Results that speak.</h1>
          <p>
            Measurable outcomes from nationwide construction and operations
            leadership.
          </p>
        </div>
        <section aria-labelledby="award-title" className="award-feature">
          <div className="award-story">
            <SectionLabel>RECOGNITION</SectionLabel>
            <p className="award-organization">OPPO / BEST EMPLOYEE OF THE YEAR</p>
            <h2 id="award-title">Recognized for the work behind the work.</h2>
            <p className="award-description">
              Named OPPO Best Employee of the Year 2024. The recognition was
              presented at Okada Manila on January 17, 2025.
            </p>
          </div>
          <a
            aria-label="Open the Best Employee of the Year 2024 award photo"
            className="award-image-frame award-plaque-frame"
            href="/achievement-award.png"
            rel="noreferrer"
            target="_blank"
          >
            <img
              alt="OPPO Best Employee of the Year 2024 award presented to Ma. Rhostie-Anne D. Labi-labi"
              className="award-plaque"
              src="/achievement-award.png"
            />
          </a>
        </section>
        <div aria-label="Award ceremony photographs" className="award-gallery">
          <figure>
            <a
              aria-label="Open the OPPO award presentation photo"
              className="award-image-frame"
              href="/achievement-stage.png"
              rel="noreferrer"
              target="_blank"
            >
              <img
                alt="Ma. Rhostie-Anne receiving her OPPO employee award with colleagues"
                src="/achievement-stage.png"
              />
            </a>
            <figcaption>Recognition event / 2025</figcaption>
          </figure>
          <figure>
            <a
              aria-label="Open the Best Employee of the Year event photo"
              className="award-image-frame"
              href="/achievement-team.png"
              rel="noreferrer"
              target="_blank"
            >
              <img
                alt="Award presentation at the OPPO Best Employee of the Year event"
                src="/achievement-team.png"
              />
            </a>
            <figcaption>Best Employee of the Year / 2024</figcaption>
          </figure>
        </div>
        <section className="credential-banner">
          <SectionLabel>PROFESSIONAL CREDENTIAL</SectionLabel>
          <p>
            Licensed Civil Engineer
            <span>Philippines · 2019</span>
          </p>
        </section>
      </main>
    </>
  );
}

function App() {
  const currentPath = window.location.pathname;

  if (currentPath.endsWith("/personal.html")) {
    return <PersonalPage />;
  }

  if (currentPath.endsWith("/skills-experience.html")) {
    return <SkillsExperiencePage />;
  }

  if (currentPath.endsWith("/achievements.html")) {
    return <AchievementsPage />;
  }

  return <HomePage />;
}

export default App;
