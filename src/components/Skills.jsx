import TiltCard from './TiltCard.jsx'

const GROUPS = [
  {
    label: 'Languages',
    tone: 'cyan',
    tags: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    label: 'Frontend & State',
    tone: 'cyan',
    tags: ['React 19', 'Redux Toolkit', 'Vite', 'Tailwind CSS', 'SheetJS', 'Chart.js', 'Leaflet.js'],
  },
  {
    label: 'Backend & Databases',
    tone: 'indigo',
    tags: ['Node.js', 'Express.js', 'FastAPI', 'MongoDB Atlas', 'Firebase / Firestore', 'PHP', 'MySQL'],
  },
  {
    label: 'Security, Cloud & DevOps',
    tone: 'emerald',
    tags: ['Web Crypto (AES/ECDH)', 'Google OAuth 2.0', 'JWT & RBAC', 'Docker', 'Cloudinary', 'Vercel / Render'],
  },
  {
    label: 'ML & Vision AI',
    tone: 'indigo',
    tags: ['PyTorch (timm)', 'TensorFlow / Keras', 'OpenCV (HSV)', 'Gemini API', 'Scikit-learn', 'Git'],
  },
]

export default function Skills() {
  return (
    <TiltCard className="glass-card">
      <div className="section-header-row">
        <div>
          <div className="section-label">stack</div>
          <h2 className="section-title">Technical Arsenal</h2>
        </div>
        <p className="section-subtitle">
          Tools and technologies used across production deployments, client systems, and ML research.
        </p>
      </div>

      <div className="skills-grid">
        {GROUPS.map((g) => (
          <div className={`skill-group ${g.tone}`} key={g.label}>
            <div className="skill-group-head">
              <div className="skill-group-label">{g.label}</div>
            </div>
            <div className="skill-tags">
              {g.tags.map((t) => (
                <span className="skill-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </TiltCard>
  )
}
