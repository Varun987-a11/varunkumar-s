import TiltCard from './TiltCard.jsx'

export default function Hobby() {
  return (
    <TiltCard className="glass-card hobby-card">
      <div>
        <div className="hobby-header-meta">
          <div className="section-label">off the grid</div>
          <span className="hobby-badge">Niche Pursuit · @therailbuzz</span>
        </div>
        <h2 className="section-title" style={{ marginBottom: '16px' }}>Railfanning &amp; Trainspotting</h2>
        <p className="about-text">
          Beyond software engineering, I am an avid <strong>railfan</strong>—an unconventional pursuit
          centered on documenting railway networks, locomotive traction, signaling systems, and operational
          logistics across India.
          <br /><br />
          I run dedicated channels capturing locomotive runs, track geometry, and rail operations:
        </p>
      </div>

      <div className="hobby-links">
        <a
          href="https://www.youtube.com/@the-railbuzz"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
          </svg>
          YouTube: @the-railbuzz
        </a>

        <a
          href="https://www.instagram.com/therailbuzz/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          Instagram: @therailbuzz
        </a>
      </div>
    </TiltCard>
  )
}
