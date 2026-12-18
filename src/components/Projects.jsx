import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import TiltCard from './TiltCard.jsx'

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack & Production' },
  { id: 'ml', label: 'ML & Research' },
  { id: 'web', label: 'Web & Interactive' },
]

const PROJECTS = [
  {
    id: 'swagriha',
    category: 'fullstack',
    featured: true,
    variant: 'swagriha-card',
    roleTone: 'terracotta',
    btnAccent: 'accent-terracotta',
    cover: '/swagrihacover.png',
    alt: 'Swagriha encrypted multi-tenant family coordination PWA preview',
    status: 'status-live',
    statusLabel: 'Live in Production',
    roleTag: 'Solo Build · Concept → Multi-Tenant SaaS',
    name: 'Swagriha — Multi-Tenant Encrypted Family OS',
    desc: 'Designed and built solo end-to-end—starting as a single-household coordination concept I shipped for real daily use, then recently re-architected and launched as an isolated, zero-knowledge multi-tenant SaaS PWA. Enforces strict tenant isolation via 200+ lines of Firestore security rules, browser-side Web Crypto encryption (AES-256-GCM, PBKDF2, ECDH P-256), and an atomic financial ledger.',
    highlights: [
      'Built Solo End-to-End',
      'v1 Concept → Multi-Tenant SaaS',
      'AES-256-GCM + ECDH P-256 E2EE',
      'runTransaction() Ledger & .xlsx',
    ],
    tags: ['React 19', 'Vite 8', 'Firebase 12', 'Web Crypto API', 'Firestore Rules', 'SheetJS', 'PWA'],
    demo: 'https://swagriha.web.app',
    repoBadge: 'Private Repo',
  },
  {
    id: 'vivaham',
    category: 'fullstack',
    featured: true,
    variant: 'vivaham-card',
    roleTone: 'gold',
    btnAccent: 'accent-gold',
    cover: '/vivahamcover.png',
    alt: 'VIVAHAM bridal jewellery rental platform preview',
    status: 'status-live',
    statusLabel: 'Live in Production',
    roleTag: 'Client Build · Vercel + Render',
    name: 'VIVAHAM — Bridal Couture Rental Platform',
    desc: 'Production full-stack bridal and temple jewellery rental platform built to eliminate inventory contention and manual ledger tracking on single-unit physical assets leased across overlapping date windows.',
    highlights: [
      'Interval-Overlap Concurrency Engine',
      '7-Stage Booking State Machine',
      'Google OAuth 2.0 + JWT RBAC',
      'Cloudinary Streaming + Vault Sync',
    ],
    tags: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB Atlas', 'Cloudinary', 'JWT'],
    demo: 'https://vivaham-frontend.vercel.app',
    repoBadge: 'Private Client Repo',
  },
  {
    id: 'cropresq',
    category: 'ml',
    featured: true,
    variant: 'cropresq-card',
    roleTone: 'emerald',
    btnAccent: 'accent-emerald',
    mlArt: true,
    status: 'status-active',
    statusLabel: '99.48% Test Accuracy',
    roleTag: 'Cross-Framework ML + FastAPI + Docker',
    name: 'CropResQ — Multi-Model Rice Pathology & Advisory Platform',
    desc: 'Containerized full-stack rice leaf diagnostic system fusing MobileNetV2 (TensorFlow/Keras) with MaxViT and Swin Transformer (PyTorch timm) via soft-voting consensus. Achieves 99.48% accuracy (381/383) across 6 classes, backed by an HSV out-of-distribution pre-filter and a cached Gemini LLM agronomic advisor.',
    highlights: [
      '99.48% Tri-Model Soft-Voting Ensemble',
      '11-Architecture Benchmark (3,829 imgs)',
      'HSV Chromaticity OOD Gate (HTTP 400)',
      'FastAPI + Gemini Advisory + Docker',
    ],
    tags: ['PyTorch (timm)', 'TensorFlow / Keras', 'FastAPI', 'OpenCV HSV', 'Gemini API', 'React', 'Docker'],
    footerNote: 'Containerized System · 2026',
  },
  {
    id: 'noisescope',
    category: 'fullstack',
    cover: '/noisescopecover.png',
    alt: 'NoiseScope acoustic urban mapping preview',
    status: 'status-active',
    statusLabel: 'Completed MVP',
    roleTag: 'Geospatial Mapping & Analytics',
    name: 'NoiseScope — Crowdsourced Acoustic Monitoring',
    desc: 'Geospatial web application for capturing location-based ambient noise observations and visualizing recorded trends through interactive Leaflet.js maps and Chart.js analytics dashboards.',
    tags: ['PHP', 'JavaScript', 'MySQL', 'Leaflet.js', 'Chart.js'],
    github: 'https://github.com/Varun987-a11/NoiseScope',
  },
  {
    id: 'medixflow',
    category: 'fullstack',
    cover: '/medixflowcover.png',
    alt: 'MedixFlow clinic scheduling portal preview',
    status: 'status-active',
    statusLabel: 'Completed MVP',
    roleTag: 'Relational Database & Web App',
    name: 'MedixFlow — Clinic Appointment System',
    desc: 'Independently built clinic scheduling portal with authentication, time-slot collision checks, CRUD workflows, and an administrative dashboard backed by a relational MySQL schema.',
    tags: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    footerNote: 'Independent Build · 2025',
  },
  {
    id: 'cosmic-canvas',
    category: 'web',
    cover: '/cosmiccanvas-cover.png',
    alt: 'Cosmic Canvas interactive infographic preview',
    status: 'status-live',
    statusLabel: 'Live',
    roleTag: 'Visual Storytelling',
    name: 'Cosmic Canvas',
    desc: 'Interactive single-page visual exploration examining the nature of reality across scientific and philosophical perspectives.',
    tags: ['HTML5', 'CSS3', 'UI/UX'],
    github: 'https://github.com/Varun987-a11/Cosmic-Canvas',
    demo: 'https://varun987-a11.github.io/Cosmic-Canvas/',
  },
  {
    id: 'vedic-wisdom',
    category: 'web',
    cover: '/vedicwisdom-cover.png',
    alt: 'Vedic Wisdom static site preview',
    status: 'status-live',
    statusLabel: 'Live',
    roleTag: 'Static Editorial Web',
    name: 'Vedic Wisdom',
    desc: 'Clean static editorial site presenting structured insights into Vedic creation verses, history, and philosophy.',
    tags: ['HTML5', 'CSS3', 'Static Site'],
    github: 'https://github.com/Varun987-a11/Vedic-Wisdom',
    demo: 'https://varun987-a11.github.io/Vedic-Wisdom/',
  },
]

const VIVAHAM_STAGES = [
  'PENDING',
  'CONFIRMED / CANCELLED',
  'READY FOR COLLECTION',
  'RENTED',
  'RETURNED',
  'COMPLETED',
]

const SWAGRIHA_BOOT = [
  '1. SplashScreen (authStateReady + #k stash)',
  '2. Auth & Verified Email (getIdToken)',
  '3. Atomic Family Setup / Invite',
  '4. VaultUnlock (Passphrase / ECDH)',
  '5. AppShell (Live E2EE Sync)',
]

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

function CaseStudyModal({ projectId, onClose }) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    window.addEventListener('keydown', onKeyDown)
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
    }
  }, [onClose])

  const themeClass =
    projectId === 'swagriha'
      ? 'theme-swagriha'
      : projectId === 'cropresq'
        ? 'theme-cropresq'
        : ''

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className={`modal-panel ${themeClass}`}>
        {projectId === 'swagriha' && (
          <>
            <div className="modal-header">
              <div>
                <div className="modal-eyebrow">Solo Architecture Case Study · Zero-Knowledge PWA</div>
                <h3 id="case-study-title" className="modal-title">
                  Swagriha: Concept to Multi-Tenant SaaS
                </h3>
              </div>
              <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <div className="modal-section-title">1. Evolution: Solo Concept (v1) → Multi-Tenant SaaS (v2)</div>
                <div className="modal-grid">
                  <div className="modal-box">
                    <h4>Phase 1 — Initial Solo Concept</h4>
                    <p>
                      Built the first working prototype solo for one trusted household—validating shared groceries,
                      tasks, chat, and expense tracking with real daily usage. Audited v1 and identified flat global
                      collections, plaintext records, and auth reload flickers as blockers for public release.
                    </p>
                  </div>
                  <div className="modal-box">
                    <h4>Phase 2 — Recently Shipped Multi-Tenancy</h4>
                    <p>
                      Provisioned an isolated greenfield Firebase environment (<code>homesync-families-mt</code>) and
                      shipped zero-knowledge multi-tenancy: strict tenant-partitioned subcollections, 200+ lines of
                      Firestore rules, and browser-side Web Crypto E2EE so households share one backend safely.
                    </p>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <div className="modal-section-title">2. Client-Side Cryptography &amp; Key Exchange</div>
                <div className="modal-box">
                  <p>
                    All user payloads—groceries, tasks, expenses, chats, and noticeboard—are encrypted locally via{' '}
                    <code>window.crypto.subtle</code> with zero third-party crypto dependencies:
                  </p>
                  <div className="formula-banner">
                    AES-256-GCM (96-bit IV) &nbsp;·&nbsp; PBKDF2-SHA256 (250k iters) &nbsp;·&nbsp; ECDH P-256 Key Wrap
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <div className="modal-section-title">3. Deterministic Boot &amp; Hydration State Machine</div>
                <div className="modal-box">
                  <p>
                    Eliminated 2–3s auth reload flashes using <code>auth.authStateReady()</code>, cache-metadata
                    filtering, client-only <code>#family=&amp;k=</code> hash scrubbing via <code>history.replaceState</code>,
                    and forced <code>getIdToken(true)</code> refreshes upon email verification:
                  </p>
                  <div className="state-flow">
                    {SWAGRIHA_BOOT.map((stage, idx) => (
                      <span className="state-step" key={stage}>
                        <span className="state-chip">{stage}</span>
                        {idx < SWAGRIHA_BOOT.length - 1 && <span className="state-arrow">→</span>}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <div className="modal-section-title">4. Security Rules, Atomic Finance &amp; Adaptive UX</div>
                <div className="modal-grid">
                  <div className="modal-box">
                    <h4>Multi-Tenant Rule Engine</h4>
                    <p>
                      Disables collection listing, enforces verified-email handshakes, validates atomic batch joins via{' '}
                      <code>getAfter/existsAfter</code>, caps payloads (16 KB / 32 KB), and isolates 1-on-1 DM rooms by UID.
                    </p>
                  </div>
                  <div className="modal-box">
                    <h4>Atomic Financial Ledger</h4>
                    <p>
                      Routes every balance update through Firestore <code>runTransaction()</code> to prevent race
                      clobbering, includes a hidden monthly-compounding savings ledger, and exports two-sheet{' '}
                      <code>.xlsx</code> reports via SheetJS.
                    </p>
                  </div>
                  <div className="modal-box">
                    <h4>Personal Vault &amp; Passphrase Rotation</h4>
                    <p>
                      Private tasks use an independent per-user <code>personalVault</code> key inaccessible to family
                      members, while admins can rotate the Family Vault passphrase without re-encrypting historical docs.
                    </p>
                  </div>
                  <div className="modal-box">
                    <h4>Solo Mode &amp; Hardening</h4>
                    <p>
                      Automatically suppresses multi-member modules for solo users until an invite is sent, guards
                      disabling with <code>limit(1)</code> emptiness checks, and locks GCP keys to 6 Firebase APIs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="project-links-row">
                <a
                  href="https://swagriha.web.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn accent-terracotta"
                >
                  Visit Live App
                </a>
                <span className="project-status-badge" aria-label="Private repository">
                  <LockIcon />
                  Private Repo
                </span>
                <button type="button" className="project-link-btn modal-close-footer" onClick={onClose}>
                  Close
                </button>
              </div>
            </div>
          </>
        )}

        {projectId === 'vivaham' && (
          <>
            <div className="modal-header">
              <div>
                <div className="modal-eyebrow">Engineering Case Study · Monorepo Architecture</div>
                <h3 id="case-study-title" className="modal-title">
                  VIVAHAM: Bridal Couture Rental Platform
                </h3>
              </div>
              <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <div className="modal-section-title">1. Concurrency-Safe Date-Overlap Engine</div>
                <div className="modal-box">
                  <p>
                    Unlike retail e-commerce that decrements stock counts permanently, bridal and temple jewellery pieces are
                    single-unit physical assets leased across overlapping date windows. Availability queries and checkout
                    transactions (<code>POST /api/bookings</code>) evaluate interval intersection against active reservations
                    (<code>PENDING</code>, <code>CONFIRMED</code>, <code>READY FOR COLLECTION</code>, <code>RENTED</code>):
                  </p>
                  <div className="formula-banner">ReqStart &lt;= BookedEnd &nbsp;AND&nbsp; ReqEnd &gt;= BookedStart</div>
                </div>
              </div>

              <div className="modal-section">
                <div className="modal-section-title">2. Seven-Stage Reservation Lifecycle State Machine</div>
                <div className="modal-box">
                  <p>
                    Supports authenticated server-synced carts and frictionless guest checkout with unique{' '}
                    <code>JR...</code> tracking IDs across auditable operational states:
                  </p>
                  <div className="state-flow">
                    {VIVAHAM_STAGES.map((stage, idx) => (
                      <span className="state-step" key={stage}>
                        <span className="state-chip">{stage}</span>
                        {idx < VIVAHAM_STAGES.length - 1 && <span className="state-arrow">→</span>}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <div className="modal-section-title">3. Auth, Cloud Media &amp; Production Ops</div>
                <div className="modal-grid">
                  <div className="modal-box">
                    <h4>Dual Auth &amp; Obscured Admin RBAC</h4>
                    <p>
                      Google Identity Services OAuth 2.0 for customers, paired with an unlinked admin entry (<code>/studio-vault-access</code>)
                      enforcing bcryptjs password hashing, JWT Bearer interceptors, and role-guard middleware.
                    </p>
                  </div>
                  <div className="modal-box">
                    <h4>Direct Cloudinary Media Streaming</h4>
                    <p>
                      Multer parses multipart uploads and streams product photography directly to Cloudinary&apos;s REST API so
                      files never touch ephemeral Render container storage.
                    </p>
                  </div>
                  <div className="modal-box">
                    <h4>Real-Time Vault &amp; Calendar Console</h4>
                    <p>
                      Aggregates parallel telemetry for KPIs, derives live physical vault badges (Available, On Hold, Out on Rental),
                      and syncs status actions with a monthly booking calendar.
                    </p>
                  </div>
                  <div className="modal-box">
                    <h4>Production Hardening</h4>
                    <p>
                      Decoupled Vercel Edge SPA + Render (Singapore) API, origin-locked CORS, post-launch secret rotation,
                      and daytime cron warming (9 AM–10 PM IST) to prevent cold starts.
                    </p>
                  </div>
                </div>
              </div>

              <div className="project-links-row">
                <a
                  href="https://vivaham-frontend.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn accent-gold"
                >
                  Visit Live App
                </a>
                <span className="project-status-badge" aria-label="Private client repository">
                  <LockIcon />
                  Private Client Repo
                </span>
                <button type="button" className="project-link-btn modal-close-footer" onClick={onClose}>
                  Close
                </button>
              </div>
            </div>
          </>
        )}

        {projectId === 'cropresq' && (
          <>
            <div className="modal-header">
              <div>
                <div className="modal-eyebrow">Engineering Case Study · Heterogeneous Vision Ensemble</div>
                <h3 id="case-study-title" className="modal-title">
                  CropResQ: Multi-Model Rice Pathology &amp; Advisory Platform
                </h3>
              </div>
              <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <div className="modal-section-title">1. Soft-Voting Heterogeneous Ensemble &amp; Benchmark</div>
                <div className="modal-box">
                  <p>
                    Benchmarked <strong>11 deep learning architectures</strong> (MaxViT, Swin Transformer, SigLIP, DeiT-Small, CoAtNet,
                    MobileNetV2, ViT, ResNet50, ResNet18, DINOv2, DenseNet121) on 3,829 balanced rice leaf images across 6 classes
                    (80/10/10 leak-free split). Fusing three complementary paradigms eliminated single-model edge-case errors:
                  </p>
                  <div className="formula-banner">
                    P_ens(c | x) = (1 / 3) · [ P_MobileNetV2(c|x) + P_MaxViT(c|x) + P_Swin(c|x) ] ⇒ ŷ = argmax P_ens
                  </div>
                  <div className="benchmark-row">
                    <div className="benchmark-stat">
                      <strong>99.48%</strong>
                      <span>Isolated Test Acc (381/383)</span>
                    </div>
                    <div className="benchmark-stat">
                      <strong>~99.4%</strong>
                      <span>Macro Precision / Recall / F1</span>
                    </div>
                    <div className="benchmark-stat">
                      <strong>11 Models</strong>
                      <span>Benchmarked + Ablated</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <div className="modal-section-title">2. Four-Stage Fault-Tolerant Inference Pipeline</div>
                <div className="modal-grid">
                  <div className="modal-box">
                    <h4>Stage 1: HSV Chromaticity Pre-Filter</h4>
                    <p>
                      Converts uploads to HSV color space to verify organic foliar chromaticity before neural inference. Non-leaf
                      images are rejected immediately with <code>HTTP 400 Bad Request</code>, preventing softmax hallucinations.
                    </p>
                  </div>
                  <div className="modal-box">
                    <h4>Stage 2: Cross-Framework FastAPI Runtime</h4>
                    <p>
                      Co-hosts TensorFlow/Keras (MobileNetV2) and PyTorch <code>timm</code> (MaxViT + Swin Transformer) in memory at
                      startup behind <code>POST /api/predict</code> with native per-framework preprocessing.
                    </p>
                  </div>
                  <div className="modal-box">
                    <h4>Stage 3: Transparent Consensus Telemetry</h4>
                    <p>
                      Streams both the final soft-voting diagnosis and individual base-model class predictions &amp; confidence
                      scores to the React + Vite + Tailwind CSS dashboard.
                    </p>
                  </div>
                  <div className="modal-box">
                    <h4>Stage 4: Gemini Advisory &amp; Docker Stack</h4>
                    <p>
                      Queries the Gemini LLM API for actionable fungicide &amp; field protocols with a sub-ms pre-cached fallback
                      layer, containerized across <code>cropresq-backend</code> and <code>cropresq-frontend</code>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="project-links-row">
                <span className="project-status-badge">Containerized ML · 2026</span>
                <button type="button" className="project-link-btn accent-emerald modal-close-footer" onClick={onClose}>
                  Close
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  )
}

function MlCoverArt() {
  return (
    <div className="ml-cover-art" aria-hidden="true">
      <svg
        viewBox="0 0 280 150"
        fill="none"
        style={{ width: '100%', maxWidth: '300px', height: 'auto', display: 'block' }}
      >
        <rect x="8" y="34" width="66" height="82" rx="12" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.45)" />
        <text x="41" y="64" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">HSV GATE</text>
        <text x="41" y="81" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono, monospace">OOD FILTER</text>
        <text x="41" y="96" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">299×299 px</text>

        <path d="M76 75 H98" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />

        <rect x="100" y="16" width="90" height="118" rx="12" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.4)" />
        <text x="145" y="40" textAnchor="middle" fill="#e0f2fe" fontSize="9" fontFamily="JetBrains Mono, monospace">TRI-ENSEMBLE</text>
        <text x="145" y="62" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">MaxViT (99.09%)</text>
        <text x="145" y="81" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Swin (98.96%)</text>
        <text x="145" y="100" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">MobileNetV2</text>
        <text x="145" y="119" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">TF + PyTorch</text>

        <path d="M192 75 H212" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 3" />

        <rect x="214" y="34" width="58" height="82" rx="12" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.5)" />
        <text x="243" y="66" textAnchor="middle" fill="#d1fae5" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">99.48%</text>
        <text x="243" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="7.5" fontFamily="JetBrains Mono, monospace">SOFT VOTE</text>
        <text x="243" y="97" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">+ GEMINI</text>
      </svg>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [activeModal, setActiveModal] = useState(null)

  const visibleProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter)

  return (
    <TiltCard className="glass-card projects-wrapper-card">
      <div className="section-header-row">
        <div>
          <div className="section-label">selected work</div>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div className="filter-pills" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-pill${filter === f.id ? ' active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-bento">
        {visibleProjects.map((p) => {
          const isFeatured = p.featured && filter === 'all'
          const hasCaseStudy = p.id === 'vivaham' || p.id === 'swagriha' || p.id === 'cropresq'

          return (
            <article
              className={`project-card${isFeatured ? ' featured' : ''}${p.variant ? ` ${p.variant}` : ''}`}
              key={p.id}
            >
              <div className="project-cover">
                {p.mlArt ? (
                  <MlCoverArt />
                ) : (
                  <img
                    src={p.cover}
                    alt={p.alt}
                    loading="lazy"
                    onError={(e) => { e.target.style.display = 'none' }}
                  />
                )}
                <div className="cover-badge-overlay">
                  <span className={`project-status ${p.status}`}>
                    <span className="status-dot" />
                    {p.statusLabel}
                  </span>
                </div>
              </div>

              <div className="project-body">
                <div className="project-meta-top">
                  <span className={`project-role-tag${p.roleTone ? ` ${p.roleTone}` : ''}`}>
                    {p.roleTag}
                  </span>
                </div>

                <h3 className="project-name">{p.name}</h3>
                <p className="project-desc">{p.desc}</p>

                {p.highlights && (
                  <div className="project-highlights">
                    {p.highlights.map((h) => (
                      <div className="highlight-pill" key={h}>
                        <span className="highlight-dot" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span className="project-tag" key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-links-row">
                  {hasCaseStudy && (
                    <button
                      type="button"
                      className={`project-link-btn ${p.btnAccent || ''}`}
                      onClick={() => setActiveModal(p.id)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                      </svg>
                      Architecture &amp; Details
                    </button>
                  )}

                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      <svg height="16" width="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      Live Demo
                    </a>
                  )}

                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      <svg height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                      </svg>
                      Source Code
                    </a>
                  )}

                  {p.repoBadge && (
                    <span className="project-status-badge" aria-label={p.repoBadge}>
                      <LockIcon />
                      {p.repoBadge}
                    </span>
                  )}

                  {p.footerNote && (
                    <span className="project-status-badge">{p.footerNote}</span>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {activeModal && <CaseStudyModal projectId={activeModal} onClose={() => setActiveModal(null)} />}
    </TiltCard>
  )
}
