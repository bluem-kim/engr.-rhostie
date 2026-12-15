import { useEffect, useState } from "react";

const experiences = [
  {
    period: "2023 — PRESENT",
    role: "Retail Construction & Operations Supervisor",
    company: "Millennial Zeal Technology Corporation",
    description:
      "Handled 100+ nationwide OPPO construction and fit-out projects, including 30+ retail store concepts, standard retail outlets, exhibition spaces, and kiosks.",
    photos: [
      { src: "/oppo-project-1.png", alt: "OPPO retail construction project 1" },
      { src: "/oppo-project-2.png", alt: "OPPO retail construction project 2" },
      { src: "/oppo-project-3.png", alt: "OPPO retail construction project 3" },
      { src: "/oppo-project-4.png", alt: "OPPO retail construction project 4" },
      { src: "/oppo-project-5.png", alt: "OPPO retail construction project 5" },
    ],
    galleryLabel: "Selected OPPO retail construction and fit-out projects",
  },
  {
    period: "AUG 11, 2021 — PRESENT",
    role: "Insurance Agent",
    company: "Sun Life of Canada (Philippines), Inc.",
    description:
      "As a part-time Insurance Agent at Sun Life Philippines, I provide personalized financial planning solutions focused on life insurance, health protection, and wealth accumulation. Despite balancing this role with a full-time career, I have consistently achieved strong sales performance and earned multiple recognitions, including Multi-Medallion and Gold Medallion Awards. I have built and managed a portfolio of 150+ clients while developing long-term relationships and helping individuals and families secure their financial future.",
    photos: [
      {
        src: "/sunlife-experience-1.jpg",
        alt: "Sun Life insurance company recognition and agent award photo",
      },
      {
        src: "/sunlife-experience-2.jpg",
        alt: "Insurance agent holding a Sun Life folder at an event",
      },
      {
        src: "/sunlife-experience-3.jpg",
        alt: "Sun Life team celebrating together at a company milestone",
      },
      {
        src: "/sunlife-experience-4.jpg",
        alt: "Sun Life team members on stage during an event",
      },
      {
        src: "/sunlife-experience-5.jpg",
        alt: "Sun Life team members at a recognition event",
      },
    ],
    galleryLabel: "Sun Life insurance career, team, and recognition photos",
    galleryClass: "experience-gallery-sunlife",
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

const employeePhotos = [
  {
    src: "/achievement-award.png",
    alt: "Best Employee of the Year award",
  },
  {
    src: "/achievement-stage.png",
    alt: "Employee award presentation",
  },
  {
    src: "/achievement-team.png",
    alt: "Employee award celebration",
  },
];

const thesisPhotos = [
  {
    src: "/thesis-award-1.png",
    alt: "Civil engineering thesis award group",
  },
  {
    src: "/thesis-award-2.png",
    alt: "Thesis award recipient wearing her medal",
  },
  {
    src: "/thesis-award-3.png",
    alt: "Thesis award recipient celebrating with her medal",
  },
];

const thesisProjectPhotos = [
  {
    src: "/thesis-project-1.png",
    alt: "Elevated urban farm architectural model, overhead view",
  },
  {
    src: "/thesis-project-2.png",
    alt: "Elevated urban farm model showing planted beds and walkways",
  },
  {
    src: "/thesis-project-3.png",
    alt: "Elevated urban farm model showing garden paths and planting areas",
  },
  {
    src: "/thesis-project-4.png",
    alt: "Elevated urban farm architectural model, full view",
  },
];

const sunLifeAchievements = [
  {
    title: "Top 1 Rookie",
    description: "Ranked #1 across the entire sales team · 2021",
    photo: "/sunlife-top-rookie.png",
    alt: "Sun Life 2021 Top Rookies recognition featuring Ma. Rhostie-Anne Labi-labi",
    href: "https://www.facebook.com/photo.php?fbid=10208972282380610&set=a.2547912873460&type=3",
  },
  {
    title: "Multi-awarded Insurance Agent",
    description: "Recognized for multi-medallion sales achievements.",
    photo: "/sunlife-multi-awarded.png",
    alt: "Ma. Rhostie-Anne Labi-labi holding her Sun Life medallion award",
    href: "https://www.facebook.com/story.php?story_fbid=23868050659487656&id=100001281674070",
  },
];

const thesisPosts = [
  "https://www.facebook.com/story.php?story_fbid=2110889392326190&id=100002154483093",
  "https://www.facebook.com/100071159719200/posts/2137685412988675/",
  "https://www.facebook.com/story.php?story_fbid=2519362658116432&id=100001281674070",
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
  return (
    <header className="site-header">
      <a
        aria-label="Go to Engr. Rhostie Labi-labi home page"
        className="home-logo"
        href="/"
      >
        R
      </a>
      <nav aria-label="Main navigation" className="main-nav">
        {pages.map((page) => (
          <a
            aria-current={page.id === activePage ? "page" : undefined}
            className={page.id === activePage ? "active" : ""}
            href={page.href}
            key={page.id}
          >
            {page.label}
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
            src="/hero-portrait.png"
          />
          <div className="hero-copy">
            <p className="hero-kicker">LICENSED CIVIL ENGINEER</p>
            <h1 id="hero-title">
              <span>ENGR. RHOSTIE</span>
              <span className="hero-surname">LABI-LABI</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-intro">
                Licensed Civil Engineer with 6 years of experience in
                construction management, project coordination, design
                development and retail operations
              </p>
              <a className="hero-cta" href="/skills-experience.html">
                View My Work
              </a>
              <p className="hero-specialties">
                Project management · Retail construction · Design
              </p>
            </div>
          </div>
        </section>
      </main>
      <section aria-labelledby="explore-title" className="home-explore" id="work">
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
            <div className="home-card-art">
              <img
                alt="OPPO retail store construction and fit-out"
                className="home-card-photo"
                src="/oppo-project-3.png"
              />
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
          <SectionLabel>ABOUT ME</SectionLabel>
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
              Licensed Civil Engineer with 6 years of experience in
              construction management, project coordination, design
              development and retail operations, delivering projects from
              planning to execution with a strong focus on cost efficiency,
              quality and timely completion.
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

function ExperienceGallery({ photos, galleryLabel, galleryClass }) {
  return (
    <div
      aria-label={galleryLabel}
      className={`experience-gallery${galleryClass ? ` ${galleryClass}` : ""}`}
      role="group"
    >
      {photos.map((photo) => (
        <a
          aria-label={`Open full-size photo: ${photo.alt}`}
          className="experience-photo"
          href={photo.src}
          key={photo.src}
          rel="noreferrer"
          target="_blank"
        >
          <img alt={photo.alt} loading="lazy" src={photo.src} />
        </a>
      ))}
    </div>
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
              <article
                className={`career-row${experience.photos ? " career-row-featured" : ""}`}
                key={experience.role}
              >
                <span className="career-period">{experience.period}</span>
                <div className="career-detail">
                  <div className="career-summary">
                    <h3>{experience.role}</h3>
                    <p className="career-company">{experience.company}</p>
                    <p className="career-description">
                      {experience.description}
                    </p>
                  </div>
                  {experience.photos && (
                    <ExperienceGallery
                      galleryClass={experience.galleryClass}
                      galleryLabel={experience.galleryLabel}
                      photos={experience.photos}
                    />
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

function EmployeeAwardCarousel() {
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % employeePhotos.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, []);

  function showPhoto(offset) {
    setActivePhoto(
      (current) =>
        (current + offset + employeePhotos.length) % employeePhotos.length,
    );
  }

  return (
    <div
      aria-label="Best Employee of the Year photo slideshow"
      className="award-carousel"
      role="group"
    >
      <a
        aria-label={`Open photo ${activePhoto + 1}: ${employeePhotos[activePhoto].alt}`}
        className="award-image-frame award-carousel-image"
        href={employeePhotos[activePhoto].src}
        rel="noreferrer"
        target="_blank"
      >
        <img
          alt={employeePhotos[activePhoto].alt}
          src={employeePhotos[activePhoto].src}
        />
      </a>
      <div className="carousel-controls">
        <button
          aria-label="Previous award photo"
          onClick={() => showPhoto(-1)}
          type="button"
        >
          <ArrowIcon />
        </button>
        <div aria-label="Choose award photo" className="carousel-dots">
          {employeePhotos.map((photo, index) => (
            <button
              aria-current={index === activePhoto ? "true" : undefined}
              aria-label={`Show award photo ${index + 1}`}
              className={index === activePhoto ? "active" : ""}
              key={photo.src}
              onClick={() => setActivePhoto(index)}
              type="button"
            />
          ))}
        </div>
        <button
          aria-label="Next award photo"
          onClick={() => showPhoto(1)}
          type="button"
        >
          <ArrowIcon />
        </button>
      </div>
    </div>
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
            <p className="award-organization">OPPO</p>
            <h2 id="award-title">Best Employee of the Year</h2>
            <p className="award-description">
              A recognition of dedication, teamwork, and the work behind
              nationwide retail projects.
            </p>
            <a
              className="text-link award-post-link"
              href="https://www.facebook.com/100001281674070/posts/9471511169568178/"
              rel="noreferrer"
              target="_blank"
            >
              View the Facebook post
              <ArrowIcon />
            </a>
          </div>
          <EmployeeAwardCarousel />
        </section>
        <section
          aria-labelledby="sunlife-awards-title"
          className="sunlife-awards"
        >
          <div className="subsection-title thesis-heading">
            <span>SUN LIFE RECOGNITION</span>
            <h2 id="sunlife-awards-title">Insurance Agent achievements</h2>
          </div>
          <div className="sunlife-award-grid">
            {sunLifeAchievements.map((achievement) => (
              <a
                className="sunlife-award-card"
                href={achievement.href}
                key={achievement.title}
                rel="noreferrer"
                target="_blank"
              >
                <img alt={achievement.alt} src={achievement.photo} />
                <div>
                  <h3>{achievement.title}</h3>
                  <p>{achievement.description}</p>
                  <span>
                    View Facebook post
                    <ArrowIcon />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section aria-labelledby="thesis-title" className="thesis-feature">
          <div className="subsection-title thesis-heading">
            <span>ACADEMIC ACHIEVEMENT</span>
            <h2 id="thesis-title">
              Best in Thesis: Design of an Elevated Urban Farm
            </h2>
          </div>
          <div
            aria-label="Best in Thesis award photographs"
            className="thesis-gallery"
          >
            {thesisPhotos.map((photo) => (
              <a
                aria-label={`Open photo: ${photo.alt}`}
                className="award-image-frame"
                href={photo.src}
                key={photo.src}
                rel="noreferrer"
                target="_blank"
              >
                <img alt={photo.alt} loading="lazy" src={photo.src} />
              </a>
            ))}
          </div>
          <div className="thesis-links">
            {thesisPosts.map((post, index) => (
              <a href={post} key={post} rel="noreferrer" target="_blank">
                Facebook post {index + 1}
                <ArrowIcon />
              </a>
            ))}
          </div>
        </section>
        <section
          aria-labelledby="thesis-project-title"
          className="thesis-project-preview"
        >
          <div className="subsection-title thesis-heading">
            <span>THESIS PROJECT REVIEW</span>
            <h2 id="thesis-project-title">Project Preview</h2>
          </div>
          <div className="thesis-video">
            <video
              aria-label="Thesis project preview video"
              autoPlay
              controls
              muted
              playsInline
              poster="/thesis-project-4.png"
              preload="auto"
            >
              <source src="/thesis-project-review.mp4" type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>
          <div
            aria-label="Elevated urban farm thesis project model photographs"
            className="thesis-project-gallery"
          >
            {thesisProjectPhotos.map((photo) => (
              <a
                aria-label={`Open photo: ${photo.alt}`}
                className="award-image-frame"
                href={photo.src}
                key={photo.src}
                rel="noreferrer"
                target="_blank"
              >
                <img alt={photo.alt} loading="lazy" src={photo.src} />
              </a>
            ))}
          </div>
        </section>
        <section className="credential-banner">
          <SectionLabel>LICENSE & TRAINING</SectionLabel>
          <div className="credential-list">
            <p>
              Licensed Civil Engineer
              <span>Philippines · 2019</span>
            </p>
            <p>
              Construction Occupational Safety and Health
              <span>COSH · 2020</span>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

function App() {
  useEffect(() => {
    const revealTargets = document.querySelectorAll(
      ".home-explore, .home-card, .subpage > .page-heading, .subpage > section, .subpage > .personal-records, .career-row",
    );

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    revealTargets.forEach((target) => {
      target.classList.add("scroll-reveal");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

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
