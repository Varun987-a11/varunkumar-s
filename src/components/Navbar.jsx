import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { id: 's-about', label: 'About' },
  { id: 's-skills', label: 'Skills' },
  { id: 's-projects', label: 'Projects' },
  { id: 's-exp', label: 'Experience' },
  { id: 's-contact', label: 'Contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('s-hero')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['s-hero', ...NAV_ITEMS.map((i) => i.id)]
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { threshold: 0.25, rootMargin: '-80px 0px -35% 0px' }
    )
    elements.forEach((el) => io.observe(el))
    return () => io.disconnect()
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
