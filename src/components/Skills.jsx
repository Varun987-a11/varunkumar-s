import TiltCard from './TiltCard.jsx'

const GROUPS = [
  {
    label: 'Languages',
    tone: 'cyan',
    tags: ['JavaScript', 'TypeScript', 'Java', 'Python', 'C++', 'C', 'PHP', 'SQL'],
  },
  {
    label: 'Frontend & UI',
    tone: 'cyan',
    tags: ['React 19', 'Redux Toolkit', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3', 'PWA', 'SheetJS', 'Leaflet.js', 'Chart.js'],
  },
  {
    label: 'Backend & Databases',
    tone: 'indigo',
    tags: ['Node.js', 'Express.js', 'FastAPI', 'PHP', 'REST APIs', 'Multer', 'MongoDB Atlas', 'Firebase Firestore', 'MySQL'],
  },
  {
    label: 'Security & Cloud',
    tone: 'emerald',
    tags: ['Web Crypto (AES / ECDH)', 'Google OAuth 2.0', 'JWT & RBAC', 'Docker', 'Cloudinary', 'Firebase Hosting', 'Vercel / Render'],
  },
  {
    label: 'ML & Vision AI',
    tone: 'indigo',
    tags: ['PyTorch (timm)', 'TensorFlow / Keras', 'Scikit-learn', 'OpenCV', 'MaxViT / Swin / MobileNetV2', 'Gemini API'],
  },
  {
    label: 'Tools & Core CS',
    tone: 'emerald',
    tags: ['Git', 'GitHub', 'Linux / UNIX', 'Postman', 'VS Code', 'DSA', 'OOP', 'DBMS', 'Concurrency Control'],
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
