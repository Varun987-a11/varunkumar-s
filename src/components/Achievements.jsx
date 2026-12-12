import TiltCard from './TiltCard.jsx'

const ACHIEVEMENTS = [
  {
    icon: '🏆',
    title: '1st Place — Institutional Startup Competition',
    desc: 'AJIET (Team Vayorca). Recognized for product innovation and working technical prototype execution.',
  },
  {
    icon: '💡',
    title: 'Finalist — BOLPU Regional Startup Initiative',
    desc: 'Mangaluru. Pitched system architecture and live prototype before an industry evaluation jury.',
  },
  {
    icon: '🛠️',
    title: 'Deep-Sea Hardware Prototype',
    desc: 'Contributed to an Arduino-based loss-detection prototype addressing deep-sea fishing net operations.',
  },
]

export default function Achievements() {
  return (
    <TiltCard className="glass-card">
      <div className="section-header">
        <div className="section-label">recognition</div>
        <h2 className="section-title">Achievements &amp; Innovation</h2>
      </div>

      <div className="achievements-list">
        {ACHIEVEMENTS.map((a) => (
          <div className="achievement-item" key={a.title}>
            <div className="achievement-icon">{a.icon}</div>
            <div className="achievement-text">
              <strong>{a.title}</strong>
              <div>{a.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </TiltCard>
  )
}
