import TiltCard from './TiltCard.jsx'

const PILLARS = [
  {
    title: 'Full-Stack Systems',
    sub: 'End-to-end architecture from Mongoose/Firestore schemas to responsive React SPAs.',
  },
  {
    title: 'Security & Concurrency',
    sub: 'Client-side Web Crypto E2EE, RBAC guards, and transaction-safe state flows.',
  },
  {
    title: 'Applied ML & PWAs',
    sub: 'Vision ensemble benchmarking and offline-capable Progressive Web Apps.',
  },
]

const SNAPSHOT = [
  { key: 'Solo Product', val: 'Swagriha · Multi-Tenant E2EE' },
  { key: 'Client Build', val: 'VIVAHAM Rental Platform' },
  { key: 'ML System', val: 'CropResQ · 99.48% Ensemble' },
  { key: 'Education', val: 'B.E. CSE · AJIET (7.88 CGPA)' },
]

export default function About() {
  return (
    <div className="bento-two">
      <TiltCard className="glass-card">
        <div className="section-header">
          <div className="section-label">about</div>
          <h2 className="section-title">Engineering with Pragmatism</h2>
        </div>

        <p className="about-text">
          Hi, I&apos;m <strong>Varun Kumar S</strong>, a final-year{' '}
          <strong>Computer Science &amp; Engineering</strong> student at{' '}
          <span className="em">A J Institute of Engineering and Technology, Mangaluru</span>.
          <br /><br />
          I build reliable, production-grade software that solves everyday operational problems—from
          creating <span className="em">Swagriha</span> solo as a household coordination concept and recently shipping
          its zero-knowledge multi-tenant SaaS architecture, to eliminating double-booking contention at{' '}
          <span className="em">VIVAHAM</span> and deploying a containerized vision ensemble in{' '}
          <span className="em">CropResQ</span>.
          <br /><br />
          Alongside shipping full-stack products, I continuously sharpen my foundations in{' '}
          <span className="em">Data Structures &amp; Algorithms</span>, system topology, and clean backend API design.
        </p>

        <div className="pillars-row">
          {PILLARS.map((p) => (
            <div className="pillar-chip" key={p.title}>
              <div className="pillar-chip-title">{p.title}</div>
              <div className="pillar-chip-sub">{p.sub}</div>
            </div>
          ))}
        </div>
      </TiltCard>

      <TiltCard className="glass-card focus-card">
        <div>
          <div className="section-header">
            <div className="section-label">snapshot</div>
            <h2 className="section-title">Current Focus</h2>
          </div>

          <div className="focus-list">
            {SNAPSHOT.map((item) => (
              <div className="focus-row" key={item.key}>
                <span className="focus-key">{item.key}</span>
                <span className="focus-val">{item.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="focus-row" style={{ borderColor: 'rgba(56, 189, 248, 0.25)', background: 'rgba(56, 189, 248, 0.05)' }}>
          <span className="focus-key" style={{ color: '#7dd3fc' }}>Core Goal</span>
          <span className="focus-val">Clean, Scalable Software</span>
        </div>
      </TiltCard>
    </div>
  )
}
