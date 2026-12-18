import TiltCard from './TiltCard.jsx'

const TIMELINE = [
  {
    icon: '💼',
    period: '2025 → 2026',
    title: 'Freelance Full-Stack Web Developer',
    sub: 'Client Delivery — VIVAHAM Bridal Couture Rental Platform (Launched 2026)',
    points: [
      'Architected and delivered a production MERN rental platform (Vercel + Render Singapore) with an interval-intersection booking engine to prevent double-bookings on single-unit assets.',
      'Built a 7-stage reservation lifecycle console, dual Google OAuth 2.0 + JWT RBAC authentication, and direct Multer-to-Cloudinary image streaming.',
    ],
  },
  {
    icon: '🎓',
    period: '2023 → 2027',
    title: 'B.E. in Computer Science & Engineering',
    sub: 'A J Institute of Engineering and Technology, Mangaluru · CGPA: 7.88',
    points: [
      'Core coursework: Data Structures & Algorithms, Computer Networks, Operating Systems, DBMS, Object-Oriented Programming, AI, and Software Engineering.',
      'Focused on full-stack systems architecture, concurrency-safe backends, and applied computer vision research.',
    ],
    certNote: 'Certification: Java Developer Certification — Infosys Springboard (TechA)',
  },
]

export default function Experience() {
  return (
    <TiltCard className="glass-card">
      <div className="section-header">
        <div className="section-label">journey</div>
        <h2 className="section-title">Experience &amp; Education</h2>
      </div>

      <div className="timeline">
        {TIMELINE.map((item) => (
          <div className="timeline-item" key={item.title}>
            <div className="timeline-dot">{item.icon}</div>
            <div className="timeline-content">
              <div className="timeline-top">
                <div className="timeline-title">{item.title}</div>
                <span className="timeline-period">{item.period}</span>
              </div>
              <div className="timeline-sub">{item.sub}</div>
              {item.points.length > 0 && (
                <ul className="timeline-points">
                  {item.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              )}
              {item.certNote && (
                <div className="timeline-cert-note">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  </svg>
                  <span>{item.certNote}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </TiltCard>
  )
}
