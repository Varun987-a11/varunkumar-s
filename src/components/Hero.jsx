import { useEffect, useState } from 'react'
import TiltCard from './TiltCard.jsx'

const PHRASES = [
  'Full-Stack Systems Developer',
  'Computer Science Engineer',
  'Production PWA & API Architect',
  'Applied ML Explorer',
]

const METRICS = [
  { value: '2', label: 'Live Production Apps' },
  { value: '7+', label: 'Engineered Projects' },
  { value: '99.48%', label: 'CropResQ ML Accuracy' },
  { value: '7.88', label: 'B.E. CSE CGPA' },
]

export default function Hero() {
  const [text, setText] = useState('')

  useEffect(() => {
    let i = 0
    let j = 0
    let deleting = false
    let timeoutId

    function tick() {
      const phrase = PHRASES[i]
      setText(phrase.substring(0, j))

      if (!deleting && j === phrase.length) {
        timeoutId = setTimeout(() => {
          deleting = true
          tick()
        }, 2000)
        return
      }

      if (deleting && j === 0) {
        deleting = false
        i = (i + 1) % PHRASES.length
      }

      j += deleting ? -1 : 1
      timeoutId = setTimeout(tick, deleting ? 28 : 55)
    }

    tick()
    return () => clearTimeout(timeoutId)
  }, [])

  return (
    <div className="hero-grid">
      <TiltCard className="glass-card hero-main">
        <div>
          <div className="hero-eyebrow">
            <span className="brand-dot" />
            Shipping Production Full-Stack Software
          </div>

          <h1 className="hero-name">Varun Kumar S</h1>

          <div className="typing-row" aria-label={PHRASES.join(', ')}>
            <span className="typing-prefix">&gt;_</span>
            <span>{text}</span>
            <span className="typing-cursor" />
          </div>

          <p className="hero-desc">
            Final-year Computer Science &amp; Engineering student building{' '}
            <strong>client-encrypted multi-tenant PWAs</strong>,{' '}
            <strong>concurrency-safe full-stack platforms</strong>, and{' '}
            <strong>containerized ML vision ensembles</strong>—from schema design to production edge deployment.
          </p>
        </div>

        <div className="btn-row">
          <a
            href="/Varun_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            View Resume
          </a>

          <a href="#s-projects" className="btn btn-secondary">
            Explore Projects
          </a>

          <a href="#s-contact" className="btn btn-ghost">
            Get in Touch
          </a>
        </div>
      </TiltCard>

      <TiltCard className="glass-card hero-aside">
        <div className="profile-header">
          <div className="profile-frame">
            <img
              src="/profile.png"
              alt="Varun Kumar S portrait"
              onError={(e) => { e.target.style.display = 'none' }}
            />
          </div>
          <div className="profile-meta">
            <h2>Varun Kumar S</h2>
            <p>B.E. Computer Science &amp; Engg.</p>
            <span className="profile-loc">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Mangaluru, India
            </span>
          </div>
        </div>

        <div className="stats-grid">
          {METRICS.map((m) => (
            <div className="stat-tile" key={m.label}>
              <div className="stat-value">{m.value}</div>
              <div className="stat-label">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="social-strip">
          <span className="social-strip-label">Connect</span>
          <div className="social-pills">
            <a
              href="https://github.com/Varun987-a11"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-pill"
              aria-label="GitHub"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/varunkumar-s"
              target="_blank"
              rel="noopener noreferrer"
              className="icon-pill"
              aria-label="LinkedIn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="mailto:varunkumarsaravu@gmail.com"
              className="icon-pill"
              aria-label="Email"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
          </div>
        </div>
      </TiltCard>
    </div>
  )
}
