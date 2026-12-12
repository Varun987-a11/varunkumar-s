import TiltCard from './TiltCard.jsx'

const PILLARS = [
  {
    title: 'Full-Stack Systems',
    sub: 'End-to-end architecture from Mongoose/SQL schemas to responsive React SPAs.',
  },
  {
    title: 'State & Concurrency',
    sub: 'Interval-overlap validation, RBAC guards, and deterministic workflows.',
  },
  {
    title: 'Applied ML & PWAs',
    sub: 'Vision model benchmarking and offline-capable Progressive Web Apps.',
  },
]

const SNAPSHOT = [
  { key: 'Education', val: 'B.E. CSE · AJIET (7.92 CGPA)' },
  { key: 'Client Build', val: 'VIVAHAM Rental Platform' },
  { key: 'Live SaaS PWA', val: 'Swagriha · E2EE Multi-Tenant' },
  { key: 'ML System', val: 'CropResQ · 99.48% Ensemble' },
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
          <span className="em">AJ Institute of Engineering and Technology, Mangaluru</span>.
          <br /><br />
          I build reliable, production-grade web platforms that solve concrete operational problems—from
          eliminating double-booking contention for single-unit bridal jewellery at{' '}
          <span className="em">VIVAHAM</span>, to zero-knowledge client-encrypted household coordination in{' '}
          <span className="em">Swagriha</span> and containerized rice leaf diagnostics in{' '}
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
