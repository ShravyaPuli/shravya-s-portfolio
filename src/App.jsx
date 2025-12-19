import './App.css'

// SVG Icon Components
const Icons = {
  Brain: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
    </svg>
  ),
  Zap: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
    </svg>
  ),
  Code: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  Cloud: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  ),
  Target: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  Database: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  ),
  Heart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
  Hand: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
      <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
      <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  ),
  Glasses: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="15" r="4" />
      <circle cx="18" cy="15" r="4" />
      <path d="M14 15a2 2 0 0 0-4 0" />
      <path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2" />
      <path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2" />
    </svg>
  ),
  Hospital: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 6v4" />
      <path d="M14 14h-4" />
      <path d="M14 18h-4" />
      <path d="M14 8h-4" />
      <path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" />
      <path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18" />
    </svg>
  ),
  Award: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  Trophy: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  ),
  Medal: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
      <path d="M11 12 5.12 2.2" />
      <path d="m13 12 5.88-9.8" />
      <path d="M8 7h8" />
      <circle cx="12" cy="17" r="5" />
      <path d="M12 18v-2h-.5" />
    </svg>
  ),
  Scroll: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4" />
      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
    </svg>
  ),
  Star: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Link: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  Github: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  Mail: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  Linkedin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  Phone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  ),
  ExternalLink: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" x2="21" y1="14" y2="3" />
    </svg>
  ),
  Certificate: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="14" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  )
}

function App() {
  const skills = [
    {
      icon: <Icons.Code />,
      title: "Languages",
      tags: ["Python", "Java", "JavaScript", "TypeScript", "HTML5", "CSS3", "SQL"]
    },
    {
      icon: <Icons.Zap />,
      title: "Frontend",
      tags: ["React", "Angular", "Responsive Design", "UI/UX"]
    },
    {
      icon: <Icons.Database />,
      title: "Backend",
      tags: ["Spring Boot", "Node.js", "Flask", "REST APIs"]
    },
    {
      icon: <Icons.Cloud />,
      title: "Cloud & DevOps",
      tags: ["AWS Lambda", "Vercel", "Cloudflare", "GitHub Actions", "CI/CD"]
    },
    {
      icon: <Icons.Brain />,
      title: "AI/ML",
      tags: ["PyTorch", "YOLO", "Ultralytics", "OpenCV", "spaCy", "NLP", "Computer Vision"]
    },
    {
      icon: <Icons.Target />,
      title: "Tools & Databases",
      tags: ["Git", "GitHub", "VS Code", "Jupyter", "SQL", "DBMS"]
    }
  ]

  const projects = [
    {
      title: "Healthcare AI Web Application",
      subtitle: "While(1)CareAI",
      role: "Full-Stack Developer",
      description: "Built full-stack healthcare platform with Flask backend and responsive frontend featuring real-time data visualization. Deployed production-ready application to cloud with RESTful APIs and scalable architecture.",
      tech: ["Python", "Flask", "JavaScript", "HTML5", "CSS3", "REST APIs", "Cloud Deployment"],
      date: "Jan – Apr 2024",
      icon: <Icons.Hospital />,
      liveLink: "https://while-1-care-ai-by-while1-innovate.streamlit.app/"
    },
    {
      title: "AI-Powered Sign Language Generation System",
      subtitle: "Patent Application No. 202541069008",
      role: "AI/ML Developer",
      description: "Engineered real-time speech-to-sign-language translation system using NLP (Vosk, spaCy) with visual rendering engine. Built Flask web application with multi-language support; filed patent for innovative accessibility solution.",
      tech: ["Python", "Flask", "Vosk", "spaCy", "NLP", "Computer Vision"],
      date: "Sep – Dec 2023",
      icon: <Icons.Hand />
    },
    {
      title: "Smart Glasses for Elderly Care",
      subtitle: "Synapse AR",
      role: "Computer Vision Engineer",
      description: "Developed fall detection system using YOLO and PyTorch with automated alerts and real-time monitoring for elderly care.",
      tech: ["Python", "PyTorch", "YOLO", "Ultralytics", "OpenCV", "Computer Vision"],
      date: "Feb – Apr 2023",
      icon: <Icons.Glasses />,
      githubLink: "https://github.com/ShravyaPuli"
    },
    {
      title: "Student Wellness Web Platform",
      role: "Frontend Developer",
      description: "Built Flask-based wellness platform with responsive UI featuring interactive forms and data visualization dashboards.",
      tech: ["Python", "Flask", "HTML5", "CSS3", "UI/UX Design", "Responsive Design"],
      date: "May – Aug 2023",
      icon: <Icons.Heart />
    }
  ]

  const achievements = [
    {
      icon: <Icons.Scroll />,
      title: "Patent Application",
      description: "AI-Powered Real-Time Sign Language Generation System - Novel AI-driven accessibility solution for speech-to-sign translation",
      badge: "Application No. 202541069008",
      date: "July 2025"
    },
    {
      icon: <Icons.Star />,
      title: "TASK Ideathon Winner",
      description: "Prize recipient in innovation challenge conducted by Telangana Government",
      badge: "Government Recognition",
      certificateLink: "https://media.licdn.com/dms/image/v2/D562DAQFKfuLIGmzEtQ/profile-treasury-image-shrink_800_800/B56Zs1Ea8oIEAY-/0/1766121910695"
    },
    {
      icon: <Icons.Trophy />,
      title: "1st Place - Sudhee Hackathon (CBIT)",
      description: "Led team of 4 developers, competed against 200+ teams through multiple shortlisting rounds, delivered working AI solution in 48 hours",
      badge: "Winner",
      certificateLink: "https://media.licdn.com/dms/image/v2/D562DAQGxIz3BYvJ8wQ/profile-treasury-image-shrink_800_800/B56Zs1A70MG8AY-/0/1766120997106"
    },
    {
      icon: <Icons.Medal />,
      title: "2nd Place - Hackcelerate 2025 (MJCET)",
      description: "Competed against 500+ teams with innovative AI solution. GitHub-sponsored event held at Microsoft Office, Hyderabad",
      badge: "Microsoft IDC",
      certificateLink: "https://media.licdn.com/dms/image/v2/D562DAQGMZwF5HLw1PQ/profile-treasury-image-shrink_800_800/B56Zs1GcmUGsAY-/0/1766122442514"
    },
    {
      icon: <Icons.Medal />,
      title: "2nd Place - Geethanjali Productathon",
      description: "Competed among 150+ teams, recognized for innovative problem-solving and product development excellence",
      badge: "Innovation",
      certificateLink: "https://media.licdn.com/dms/image/v2/D562DAQFM-RBa0g8Q4w/profile-treasury-image-shrink_800_800/B56Zs2DdSYIYAc-/0/1766138435652"
    },
    {
      icon: <Icons.Award />,
      title: "Best Paper Award - Sethu Institute",
      description: "Research presentation on machine learning applications in healthcare predictive analytics",
      badge: "Research"
    }
  ]

  const qualifications = [
    "Deployed full-stack applications to AWS Lambda, Vercel, and Cloudflare with automated CI/CD pipelines via GitHub Actions",
    "Full-stack expertise with JavaScript/TypeScript frontend (React, Angular) and backend technologies (Spring Boot, Node.js, Flask)",
    "Advanced computer vision skills using YOLO, Ultralytics, and PyTorch for real-time object detection systems",
    "Patent applicant for AI-powered Sign Language Translator demonstrating innovation in accessibility technology",
    "Active open-source contributor with strong version control practices and collaborative development experience",
    "Knowledgeable in modern deployment strategies including feature flags, A/B testing, and serverless architectures"
  ]

  return (
    <>
      {/* Background Effects */}
      <div className="bg-grid"></div>
      <div className="bg-glow glow-1"></div>
      <div className="bg-glow glow-2"></div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#qualifications">Qualifications</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#achievements">Achievements</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot"></span>
            Available for Full-Stack & AI/ML opportunities
          </div>
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Shravya Puli</span>
          </h1>
          <p className="hero-subtitle">Full-Stack Developer & AI/ML Engineer</p>
          <p className="hero-description">
            B.Tech Computer Science student specializing in full-stack development and AI/ML.
            Experienced deploying applications to AWS, Vercel, and Cloudflare with CI/CD automation.
            Patent applicant with multiple hackathon victories.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work <Icons.ArrowRight />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">8.7</div>
              <div className="stat-label">CGPA</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1</div>
              <div className="stat-label">Patent Filed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5+</div>
              <div className="stat-label">Hackathon Wins</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Get To Know Me</div>
            <h2 className="section-title">About Me</h2>
          </div>
          <div className="about-content-centered">
            <p>
              I'm a B.Tech Computer Science student (CGPA 8.7) specializing in full-stack development and AI/ML.
              I have hands-on experience deploying applications to AWS, Vercel, and Cloudflare with GitHub Actions CI/CD automation.
            </p>
            <p>
              Proficient in modern tech stack including JavaScript, TypeScript, Python, Java, React, Angular, Spring Boot, and Node.js.
              Patent applicant with multiple hackathon victories and strong technical communication skills.
            </p>
            <div className="about-info">
              <div className="info-item">
                <div className="info-label">Location</div>
                <div className="info-value">Hyderabad, India</div>
              </div>
              <div className="info-item">
                <div className="info-label">Education</div>
                <div className="info-value">B.Tech CSE (AI & ML)</div>
              </div>
              <div className="info-item">
                <div className="info-label">Languages</div>
                <div className="info-value">English, Telugu</div>
              </div>
              <div className="info-item">
                <div className="info-label">Focus</div>
                <div className="info-value">Full-Stack & AI/ML</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <div className="container">
          <div className="section-header">
            <div className="section-label">What I Do</div>
            <h2 className="section-title">Technical Skills</h2>
            <p className="section-description">
              A comprehensive toolkit for building full-stack applications and intelligent AI systems
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card glass-card" key={index}>
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.title}</h3>
                <div className="skill-tags">
                  {skill.tags.map((tag, tagIndex) => (
                    <span className="skill-tag" key={tagIndex}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Qualifications Section */}
      <section className="qualifications-section" id="qualifications">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Why Choose Me</div>
            <h2 className="section-title">Key Qualifications</h2>
          </div>
          <div className="qualifications-grid">
            {qualifications.map((qual, index) => (
              <div className="qualification-item" key={index}>
                <div className="qual-number">{String(index + 1).padStart(2, '0')}</div>
                <p>{qual}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects" id="projects">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Professional Experience & Projects</div>
            <h2 className="section-title">Featured Work</h2>
            <p className="section-description">
              Real-world applications showcasing full-stack development and AI/ML expertise
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div className="project-card" key={index}>
                <div className="project-content">
                  <h3>
                    <span className="project-icon">{project.icon}</span>
                    {project.title}
                    <span className="project-date">{project.date}</span>
                  </h3>
                  {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
                  <p className="project-role">{project.role}</p>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, techIndex) => (
                      <span className="tech-badge" key={techIndex}>{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-link">
                        <Icons.Link /> Live Demo
                      </a>
                    )}
                    {project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link">
                        <Icons.Github /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Recognition</div>
            <h2 className="section-title">Achievements & Awards</h2>
            <p className="section-description">
              Patents, hackathon victories, and research recognition
            </p>
          </div>
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div className="achievement-card" key={index}>
                <div className="achievement-icon">{achievement.icon}</div>
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
                <div className="achievement-footer">
                  <span className="achievement-badge">{achievement.badge}</span>
                  {achievement.certificateLink && (
                    <a href={achievement.certificateLink} target="_blank" rel="noopener noreferrer" className="certificate-link">
                      <Icons.Certificate /> View Certificate
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="certifications-note">
            <p>
              <strong>Certification:</strong> AI Prompt Engineering (Coursera Verified)
              <a href="https://www.coursera.org/account/accomplishments/verify/OD8Q3D74DNBX" target="_blank" rel="noopener noreferrer" className="cert-link">
                <Icons.ExternalLink /> View Certificate
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="education" id="education">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Background</div>
            <h2 className="section-title">Education</h2>
          </div>
          <div className="education-timeline">
            <div className="education-item">
              <div className="education-date">October 2022 – June 2026</div>
              <h3>Guru Nanak Institutions Technical Campus</h3>
              <p className="degree">Bachelor of Technology in Computer Science Engineering (AI & ML)</p>
              <p className="details">CGPA: 8.7/10</p>
              <p className="coursework">Relevant Coursework: Data Structures, Computer Networks, Database Management Systems, Software Engineering, Machine Learning, Artificial Intelligence, Cloud Computing</p>
            </div>
            <div className="education-item">
              <div className="education-date">2020 – 2022</div>
              <h3>KLN Junior College</h3>
              <p className="degree">Intermediate (MPC)</p>
              <p className="details">Score: 98.4%</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <div className="container">
          <div className="contact-content">
            <h2 className="contact-title">Let's <span className="gradient-text">Connect</span></h2>
            <p className="contact-description">
              I'm always excited to discuss full-stack projects, AI/ML collaborations, or opportunities.
              Feel free to reach out!
            </p>
            <div className="contact-links">
              <a href="mailto:shravyapuli4@gmail.com" className="contact-link">
                <span className="icon"><Icons.Mail /></span>
                shravyapuli4@gmail.com
              </a>
              <a href="https://linkedin.com/in/shravya-puli" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="icon"><Icons.Linkedin /></span>
                LinkedIn
              </a>
              <a href="https://github.com/ShravyaPuli" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="icon"><Icons.Github /></span>
                GitHub
              </a>
              <a href="tel:+917331142509" className="contact-link">
                <span className="icon"><Icons.Phone /></span>
                +91 7331142509
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2024 Shravya Puli. Crafted with <span className="footer-heart"><Icons.Heart /></span> and a passion for technology
        </p>
      </footer>
    </>
  )
}

export default App
