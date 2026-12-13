import { useEffect, useState } from 'react'

const MESSAGES = [
  'SYSTEM STATUS: OPTIMAL',
  'MERN · REACT · NODE · ML',
  'DEPLOYED ON VERCEL EDGE',
  'BUILDING CLEAN SYSTEMS',
]

export default function StatusFooter() {
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let timeoutId
    const interval = setInterval(() => {
      setVisible(false)
      timeoutId = setTimeout(() => {
        setIdx((prev) => (prev + 1) % MESSAGES.length)
        setVisible(true)
      }, 300)
    }, 3400)
    return () => {
      clearInterval(interval)
      clearTimeout(timeoutId)
    }
  }, [])

  return (
    <footer className="status-footer">
      <div className="status-line">
        <span className="status-dot-anim" />
        <span style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.3s ease' }}>
          {MESSAGES[idx]}
        </span>
      </div>

      <div className="footer-meta">
        <span>© {new Date().getFullYear()} Varun Kumar S</span>
        <a href="#s-hero" className="back-to-top">
          ↑ Back to Top
        </a>
      </div>
    </footer>
  )
}
