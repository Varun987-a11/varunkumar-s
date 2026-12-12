import TiltCard from './TiltCard.jsx'

const TIMELINE = [
  {
    icon: '💼',
    period: '2025 → Present',
    title: 'Freelance Full-Stack Web Developer',
    sub: 'Client Build — VIVAHAM Bridal Couture & Temple Jewellery Rental Platform',
    points: [
      'Engineered and deployed a decoupled React + Redux Toolkit SPA (Vercel) and Express/MongoDB Atlas REST API (Render Singapore) under the vivaham-dev monorepo.',
      'Built an interval-intersection reservation engine to prevent double-bookings on single-unit assets, paired with a 7-stage administrative booking lifecycle and live vault status grid.',
      'Implemented Google OAuth 2.0 for customers, obscured JWT + bcryptjs RBAC admin routes, direct-to-Cloudinary multipart media streaming, and production security hardening.',
    ],
  },
  {
    icon: '🎓',
    period: '2023 → 2027',
    title: 'B.E. in Computer Science & Engineering',
    sub: 'AJ Institute of Engineering & Technology, Mangaluru · CGPA: 7.92 / 10',
    points: [
      'Core coursework: Data Structures & Algorithms, Computer Networks, Operating Systems, DBMS, Object-Oriented Programming, AI, and Software Engineering.',
      'Focused on full-stack systems architecture, concurrency-safe backends, and applied computer vision research.',
    ],
  },
  {
    icon: '📜',
    period: 'Certification',
    title: 'Java Developer Certification',
    sub: 'Infosys Springboard (TechA)',
    points: [
      'Validated object-oriented architecture, core Java APIs, and structured software development fundamentals.',
    ],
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
            </div>
          </div>
        ))}
      </div>
    </TiltCard>
  )
}
