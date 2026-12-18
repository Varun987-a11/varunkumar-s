import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { id: 's-about', label: 'About' },
  { id: 's-skills', label: 'Skills' },
  { id: 's-projects', label: 'Projects' },
  { id: 's-exp', label: 'Experience' },
  { id: 's-contact', label: 'Contact' },
]

const TRACKED_IDS = ['s-hero', ...NAV_ITEMS.map((i) => i.id)]

export default function Navbar() {
  const [active, setActive] = useState('s-hero')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let rafId = null

    function updateScrollState() {
      rafId = null
      const scrollY = window.scrollY
      setScrolled(scrollY > 24)

      const docEl = document.documentElement
      const atBottom =
        window.innerHeight + scrollY >= docEl.scrollHeight - 24

      if (atBottom) {
        setActive('s-contact')
        return
      }

      const marker = Math.min(180, window.innerHeight * 0.28)
      let current = 's-hero'

      for (const id of TRACKED_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= marker) {
          current = id
        }
      }

      setActive(current)
    }

    function onScroll() {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScrollState)
      }
    }

    updateScrollState()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className="site-header">
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} aria-label="Primary navigation">
        <a href="#s-hero" className="brand-link" onClick={() => setMenuOpen(false)}>
          <img
            src="/logo.png"
            alt="VKS"
            className="brand-logo"
            onError={(e) => { e.target.style.display = 'none' }}
          />
          <span className="brand-divider" />
          <span className="brand-tag">
            <span className="brand-dot" />
            Available for SDE Roles
          </span>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-link${active === item.id ? ' active' : ''}`}
                aria-current={active === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a
            href="/Varun_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <span>Resume</span>
          </a>

          <img
            src="/profile.png"
            alt="Varun Kumar S"
            className="nav-avatar"
            onError={(e) => { e.target.style.display = 'none' }}
          />

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="/Varun_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Resume (PDF) ↗
          </a>
        </div>
      )}
    </header>
  )
}
