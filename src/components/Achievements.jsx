import TiltCard from './TiltCard.jsx'

const ACHIEVEMENTS = [
  {
    icon: '🏆',
    title: '1st Place — Institutional Startup Competition (2025)',
    desc: 'AJIET (Team Vayorca). Recognized for product concept and working prototype execution.',
  },
  {
    icon: '💡',
    title: 'Finalist — BOLPU Regional Initiative (2025)',
    desc: 'Mangaluru. Presented technical architecture and live prototype before an evaluation panel.',
  },
  {
    icon: '🛠️',
    title: 'Deep-Sea Hardware Prototype',
    desc: 'Contributed to an Arduino-based loss-detection prototype for deep-sea fishing net operations.',
  },
]

export default function Achievements() {
  return (
    <TiltCard className="glass-card">
      <div className="section-header">
        <div className="section-label">recognition</div>
        <h2 className="section-title">Earlier Milestones</h2>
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
