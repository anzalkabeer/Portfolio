import { useState, useEffect, useRef } from 'react'
import './App.css'

// ===== NAVIGATION COMPONENT =====
function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      const navHeight = 80
      const targetPosition = element.offsetTop - navHeight
      window.scrollTo({ top: targetPosition, behavior: 'smooth' })
    }
  }

  return (
    <nav className={`nav-glass ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-logo">
        <span className="logo-bracket">&lt;</span>AK<span className="logo-bracket">/&gt;</span>
      </div>
      <div className="nav-links">
        <a onClick={() => scrollTo('about')}>About</a>
        <a onClick={() => scrollTo('skills')}>Skills</a>
        <a onClick={() => scrollTo('projects')}>Projects</a>
        <a onClick={() => scrollTo('education')}>Education</a>
        <a onClick={() => scrollTo('contact')}>Contact</a>
      </div>
    </nav>
  )
}

// ===== TYPING ANIMATION HOOK =====
function useTypingAnimation(text, speed = 120, delay = 800) {
  const [displayText, setDisplayText] = useState('')

  useEffect(() => {
    let index = 0
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1))
          index++
        } else {
          clearInterval(interval)
        }
      }, speed)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(timeout)
  }, [text, speed, delay])

  return displayText
}

// ===== HERO SECTION =====
function Hero() {
  const typedName = useTypingAnimation('anzalkabeer')

  return (
    <section className="hero" id="about">
      <div className="hero-content">
        <div className="terminal-window">
          <div className="terminal-header">
            <span className="terminal-dot red"></span>
            <span className="terminal-dot yellow"></span>
            <span className="terminal-dot green"></span>
            <span className="terminal-title">anzal@portfolio ~ </span>
          </div>
          <div className="terminal-body">
            <div className="typing-line">
              <span className="prompt">$</span>
              <span className="command">whoami</span>
            </div>
            <div className="typing-output">
              <span className="name-typing">{typedName}</span>
              <span className="cursor">|</span>
            </div>
          </div>
        </div>

        <h1 className="hero-title">
          <span className="hero-greeting">Hello, I'm</span>
          <span className="hero-name gradient-text">Anzal Kabeer</span>
        </h1>
        <p className="hero-subtitle">Aspiring Data Scientist & Tech Enthusiast</p>
        <p className="hero-description">
          Passionate about data science, machine learning, and building innovative solutions.
          Currently grinding DSA and exploring the world of technology.
        </p>

        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            <span>View Projects</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
        </div>
      </div>

      <div className="hero-visual">
        <FloatingCard className="card-1" icon="🐍" text="Python" />
        <FloatingCard className="card-2" icon="⚡" text="FastAPI" />
        <FloatingCard className="card-3" icon="⚛️" text="React" />
        <FloatingCard className="card-4" icon="🍃" text="MongoDB" />
        <div className="code-sphere"></div>
      </div>
    </section>
  )
}

// ===== FLOATING CARD =====
function FloatingCard({ className, icon, text }) {
  return (
    <div className={`floating-card ${className}`}>
      <div className="card-icon">{icon}</div>
      <span>{text}</span>
    </div>
  )
}

// ===== SKILL CARD =====
function SkillCard({ icon, name, description, level, iconClass }) {
  const [animate, setAnimate] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="skill-card glass-card" ref={ref}>
      <div className="skill-icon-wrapper">
        <div className={`skill-icon ${iconClass || ''}`}>{icon}</div>
      </div>
      <h3 className="skill-name">{name}</h3>
      <p className="skill-desc">{description}</p>
      <div className="skill-level">
        <div
          className={`level-bar ${animate ? 'animate' : ''}`}
          style={{ '--level': level, width: level }}
        ></div>
      </div>
    </div>
  )
}

// ===== SKILLS SECTION =====
function Skills() {
  const skills = [
    { icon: '🐍', name: 'Python', description: 'Backend development, scripting, automation & AI/ML applications', level: '90%', iconClass: 'python' },
    { icon: '⚡', name: 'FastAPI', description: 'High-performance REST APIs with automatic documentation', level: '85%', iconClass: 'fastapi' },
    { icon: '⚛️', name: 'React', description: 'Dynamic user interfaces with modern component architecture', level: '80%', iconClass: 'react' },
    { icon: '🍃', name: 'MongoDB', description: 'NoSQL database design and optimization', level: '85%', iconClass: 'mongodb' },
    { icon: '🔴', name: 'Redis', description: 'Caching, real-time data & message brokering', level: '75%', iconClass: 'redis' },
    { icon: '🤖', name: 'AI/ML', description: 'Computer vision, machine learning models & AI integration', level: '70%', iconClass: 'ai' },
  ]

  return (
    <section className="skills-section" id="skills">
      <div className="section-header">
        <span className="section-tag">&lt;skills&gt;</span>
        <h2 className="section-title">Tech Stack</h2>
        <p className="section-subtitle">Technologies I work with</p>
      </div>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <SkillCard key={index} {...skill} />
        ))}
      </div>
    </section>
  )
}

// ===== PROJECT CARD =====
function ProjectCard({ icon, title, tagline, description, techHighlights, techStack, glowColor, featured, githubUrl }) {
  return (
    <article className={`project-card glass-card ${featured ? 'featured' : 'small'}`}>
      <div className={`project-glow ${glowColor}`}></div>
      {featured ? (
        <>
          <div className="project-header">
            <div className="project-icon">{icon}</div>
            <div className="project-links">
              <a href={githubUrl || '#'} className="project-link" title="View Code" target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
              <a href="#" className="project-link" title="Live Demo">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                </svg>
              </a>
            </div>
          </div>
          <h3 className="project-title">{title}</h3>
          <p className="project-tagline">{tagline}</p>
          <p className="project-description">{description}</p>
          {techHighlights && (
            <div className="project-tech">
              <h4>Technical Highlights:</h4>
              <ul className="tech-list">
                {techHighlights.map((item, i) => (
                  <li key={i}>🔹 {item}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="project-icon small">{icon}</div>
          <h3 className="project-title">{title}</h3>
          <p className="project-description">{description}</p>
        </>
      )}
      <div className="project-stack">
        {techStack.map((tech, i) => (
          <span key={i} className={`tech-badge ${tech.toLowerCase()}`}>{tech}</span>
        ))}
      </div>
    </article>
  )
}

// ===== PROJECTS SECTION =====
function Projects() {
  const projects = [
    {
      icon: '🛡️',
      title: 'turboSH',
      tagline: 'AI-Powered Middleware Security Layer',
      description: 'An intelligent middleware layer that sits between clients and backend servers, automatically scheduling requests, caching responses, logging traffic, and detecting anomalies using machine learning — all on commodity hardware with no GPU required.',
      techHighlights: [
        'ML-based anomaly detection using Isolation Forest, One‑Class SVM & LOF',
        'Intelligent request scheduling and rate-limiting to prevent overload',
        'Automated threat mitigation pipeline (block, throttle, or allow)',
        'ONNX model inference for real-time traffic classification',
        'Docker-ready plug-and-play deployment for any existing API'
      ],
      techStack: ['Go', 'Python', 'Scikit-learn', 'ONNX', 'Docker'],
      glowColor: 'green',
      featured: true,
      githubUrl: 'https://github.com/Keshav76315/turboSH'
    },
    {
      icon: '👩‍💻',
      title: 'CodeChicks',
      tagline: 'Peer-to-Peer Learning Platform',
      description: 'A collaborative learning platform connecting developers for real-time code sharing, pair programming, and knowledge exchange. Features live chat, code collaboration, and mentorship matching.',
      techHighlights: [
        'Real-time WebSocket communication for live collaboration',
        'JWT-based authentication with Google OAuth integration',
        'MongoDB with Beanie ODM for efficient data modeling',
        'React frontend with dynamic state management',
        'FastAPI backend with async request handling'
      ],
      techStack: ['Python', 'FastAPI', 'React', 'MongoDB', 'Redis'],
      glowColor: 'cyan',
      featured: true
    },
    {
      icon: '🎯',
      title: 'AI Surveillance System',
      tagline: 'Intelligent Video Analytics',
      description: 'An AI-powered surveillance system using computer vision for real-time object detection, motion tracking, and anomaly detection. Designed for security applications with intelligent alert systems.',
      techHighlights: [
        'YOLO-based real-time object detection',
        'OpenCV for video stream processing',
        'Motion detection with adaptive thresholding',
        'Alert system with notification pipelines',
        'Dashboard for live monitoring & playback'
      ],
      techStack: ['Python', 'AI', 'OpenCV', 'FastAPI'],
      glowColor: 'magenta',
      featured: true
    },
    {
      icon: '📊',
      title: 'Data Analytics Dashboard',
      description: 'Interactive data visualization platform with Zomato dataset analysis, featuring dynamic charts and insights.',
      techStack: ['Python', 'Pandas', 'Plotly'],
      glowColor: 'purple',
      featured: false
    },
    {
      icon: '🔧',
      title: 'Developer Tools CLI',
      description: 'Command-line utilities for automating development workflows, including project scaffolding and code generators.',
      techStack: ['Python', 'Click', 'Rich'],
      glowColor: 'green',
      featured: false
    },
    {
      icon: '🌐',
      title: 'REST API Starter',
      description: 'Production-ready FastAPI boilerplate with authentication, database integration, and deployment configs.',
      techStack: ['FastAPI', 'MongoDB', 'Docker'],
      glowColor: 'orange',
      featured: false
    }
  ]

  return (
    <section className="projects-section" id="projects">
      <div className="section-header">
        <span className="section-tag">&lt;projects&gt;</span>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Some things I've built</p>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  )
}

// ===== EDUCATION CARD =====
function EducationCard({ icon, status, degree, institution, tag, description, highlights, glowClass, cardClass }) {
  return (
    <div className={`education-card glass-card ${cardClass || ''}`}>
      <div className={`edu-glow ${glowClass}`}></div>
      <div className="edu-badge">
        <span className="badge-icon">{icon}</span>
        <span className={`badge-status ${status.toLowerCase()}`}>{status}</span>
      </div>
      <div className="edu-content">
        <h3 className="edu-degree">{degree}</h3>
        <p className="edu-institution">
          <span className="institution-name">{institution}</span>
          <span className={`institution-tag ${tag === 'C++' ? 'leetcode-tag' : ''}`}>{tag}</span>
        </p>
        <p className="edu-description">{description}</p>
        <div className="edu-highlights">
          {highlights.map((h, i) => (
            <span key={i} className="highlight">{h}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ===== EDUCATION SECTION =====
function Education() {
  const educationData = [
    {
      icon: '🎓',
      status: 'Pursuing',
      degree: 'Bachelor of Science in Data Science',
      institution: 'Indian Institute of Technology, Madras',
      tag: 'IIT Madras',
      description: 'Specializing in data science, machine learning algorithms, statistical analysis, and practical applications of AI in real-world scenarios.',
      highlights: ['📈 Statistical Learning', '🤖 Machine Learning', '📊 Data Analysis'],
      glowClass: 'iit'
    },
    {
      icon: '🎓',
      status: 'Pursuing',
      degree: 'Bachelor of Technology',
      institution: 'Noida International University',
      tag: 'NIU',
      description: 'Comprehensive engineering education covering computer science fundamentals, software development practices, and emerging technologies.',
      highlights: ['💻 Computer Science', '🔧 Software Engineering', '🌐 Web Technologies'],
      glowClass: 'niu'
    },
    {
      icon: '💪',
      status: 'Grinding',
      degree: 'LeetCode & DSA Journey',
      institution: 'Grind 75 Series',
      tag: 'C++',
      description: 'Actively grinding Data Structures & Algorithms through the Grind 75 series. Solving problems in C++ to strengthen problem-solving skills and prepare for technical interviews.',
      highlights: ['🧩 Data Structures', '⚡ Algorithms', '🔥 Grind 75', '💻 C++'],
      glowClass: 'leetcode',
      cardClass: 'leetcode-card'
    }
  ]

  return (
    <section className="education-section" id="education">
      <div className="section-header">
        <span className="section-tag">&lt;education&gt;</span>
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">Academic Journey</p>
      </div>
      <div className="education-timeline">
        <div className="timeline-line"></div>
        {educationData.map((edu, index) => (
          <EducationCard key={index} {...edu} />
        ))}
      </div>
    </section>
  )
}

// ===== CONTACT SECTION =====
function Contact() {
  const socialLinks = [
    { href: 'https://github.com/anzalkabeer', title: 'GitHub', icon: <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /> },
    { href: 'https://www.linkedin.com/in/anzal-kabeer-b5045a33a/', title: 'LinkedIn', icon: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /> },
    { href: 'https://www.instagram.com/_anzal_kabeer_/?hl=en', title: 'Instagram', icon: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /> },
    { href: 'https://leetcode.com/u/anzalkabeer/', title: 'LeetCode', icon: <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" /> }
  ]

  return (
    <section className="contact-section" id="contact">
      <div className="section-header">
        <span className="section-tag">&lt;contact&gt;</span>
        <h2 className="section-title">Let's Connect</h2>
        <p className="section-subtitle">Open for opportunities</p>
      </div>
      <div className="contact-content">
        <div className="contact-card glass-card">
          <p className="contact-intro">
            I'm currently looking for new opportunities. Whether you have a question
            or just want to say hi, I'll try my best to get back to you!
          </p>
          <a href="mailto:anzalkabeer28@gmail.com" className="btn btn-primary btn-large">
            <span>Say Hello</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </a>
          <div className="social-links">
            {socialLinks.map((link, index) => (
              <a key={index} href={link.href} className="social-link" title={link.title} target="_blank" rel="noopener noreferrer">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  {link.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          Designed & Built by <span className="gradient-text">Anzal Kabeer</span>
        </p>
        <p className="footer-year">© 2026</p>
      </div>
    </footer>
  )
}

// ===== PARTICLES BACKGROUND =====
function Particles() {
  const colors = ['#00d4ff', '#8338ec', '#ff006e', '#00f593']
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    delay: Math.random() * 15,
    duration: Math.random() * 10 + 15,
    color: colors[Math.floor(Math.random() * colors.length)]
  }))

  return (
    <div className="bg-particles">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`
          }}
        />
      ))}
    </div>
  )
}

// ===== SCROLL-LINKED KEYBOARD ANIMATION =====
function ScrollKeyboard() {
  const [activeKeyIndex, setActiveKeyIndex] = useState(-1)
  const [typedText, setTypedText] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)
  const nameToType = 'Not your average coder'

  // Keyboard layout - QWERTY style
  const keyboardRows = [
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', '⌫'],
    ['Tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
    ['Caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'Enter'],
    ['Shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'Shift'],
    ['Ctrl', 'Alt', 'Cmd', 'Space', 'Cmd', 'Alt', 'Ctrl']
  ]

  // Map characters to their key positions
  const keyMap = {
    'a': { row: 2, key: 'A' },
    'n': { row: 3, key: 'N' },
    'z': { row: 3, key: 'Z' },
    'l': { row: 2, key: 'L' },
    'k': { row: 2, key: 'K' },
    'b': { row: 3, key: 'B' },
    'e': { row: 1, key: 'E' },
    'r': { row: 1, key: 'R' },
    ' ': { row: 4, key: 'Space' },
    'i': { row: 1, key: 'I' },
    's': { row: 2, key: 'S' },
    'o': { row: 1, key: 'O' },
    't': { row: 1, key: 'T' },
    'm': { row: 3, key: 'M' },
    'd': { row: 2, key: 'D' },
    'y': { row: 1, key: 'Y' },
    'u': { row: 1, key: 'U' },
    'v': { row: 3, key: 'V' },
    'g': { row: 2, key: 'G' },
    'c': { row: 3, key: 'C' }
  }

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = window.scrollY / scrollHeight

      setScrollProgress(scrollPercent)

      // Typing starts after keyboard has zoomed in (after 15% scroll)
      const typingStartThreshold = 0.15
      if (scrollPercent > typingStartThreshold) {
        const typingProgress = (scrollPercent - typingStartThreshold) / (1 - typingStartThreshold)
        const charIndex = Math.floor(typingProgress * nameToType.length * 1.5)
        const clampedIndex = Math.min(Math.max(charIndex, -1), nameToType.length - 1)
        setActiveKeyIndex(clampedIndex)
        setTypedText(nameToType.slice(0, clampedIndex + 1))
      } else {
        setActiveKeyIndex(-1)
        setTypedText('')
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const getCurrentKey = () => {
    if (activeKeyIndex < 0 || activeKeyIndex >= nameToType.length) return null
    const char = nameToType[activeKeyIndex].toLowerCase()
    return keyMap[char]
  }

  const currentKey = getCurrentKey()

  // Calculate zoom and rotation based on scroll
  // Start at 0.3 scale, zoom to 1.0 over first 15% of scroll
  const zoomPhase = Math.min(scrollProgress / 0.15, 1)
  const scale = 0.3 + (0.7 * zoomPhase)

  // Rotation: start at rotateX(60deg) rotateY(-30deg), end at rotateX(25deg) rotateY(-5deg)
  const rotateX = 60 - (35 * zoomPhase)
  const rotateY = -30 + (25 * zoomPhase)

  // Opacity: fade in as it zooms
  const opacity = 0.15 + (0.25 * zoomPhase)

  const wrapperStyle = {
    transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
    transition: 'transform 0.1s ease-out'
  }

  const containerStyle = {
    opacity: opacity,
    transition: 'opacity 0.1s ease-out'
  }

  return (
    <div className="keyboard-container" style={containerStyle}>
      <div className="keyboard-wrapper keyboard-hover" style={wrapperStyle}>
        {/* Typed text display - only show after zoom completes */}
        <div className="keyboard-typed-text" style={{ opacity: zoomPhase }}>
          <span className="typed-label">Typing:</span>
          <span className="typed-value">{typedText}</span>
          <span className="typed-cursor">|</span>
        </div>

        {/* 3D Keyboard */}
        <div className="keyboard-3d">
          {keyboardRows.map((row, rowIndex) => (
            <div key={rowIndex} className="keyboard-row">
              {row.map((key, keyIndex) => {
                const isActive = currentKey &&
                  currentKey.row === rowIndex &&
                  currentKey.key === key.toUpperCase()
                const isInName = nameToType.toLowerCase().includes(key.toLowerCase()) && key.length === 1

                return (
                  <div
                    key={keyIndex}
                    className={`
                      keyboard-key 
                      ${key.length > 1 ? 'key-wide key-' + key.toLowerCase() : ''} 
                      ${isActive ? 'key-active key-pressed' : ''} 
                      ${isInName ? 'key-highlight' : ''}
                    `}
                  >
                    <span className="key-label">{key}</span>
                    <div className="key-glow"></div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Backlit effect under keyboard */}
        <div className="keyboard-backlight"></div>
      </div>
    </div>
  )
}

// ===== CURSOR GLOW =====
function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }
    if (window.innerWidth > 768) {
      window.addEventListener('mousemove', handleMouseMove)
    }
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  if (typeof window !== 'undefined' && window.innerWidth <= 768) return null

  return (
    <div
      className="cursor-glow"
      style={{ left: position.x, top: position.y }}
    />
  )
}

// ===== MAIN APP =====
function App() {
  return (
    <>
      <Particles />
      <div className="bg-gradient"></div>
      <ScrollKeyboard />
      <CursorGlow />
      <Navigation />
      <Hero />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </>
  )
}

export default App
