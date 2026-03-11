import React from 'react'
import { ArrowUpRight, ShieldCheck, Zap, BarChart3, Users } from 'lucide-react'

function GitHubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" />
    </svg>
  )
}

const PROJECTS = [
  {
    name: 'HIPAA-Compliant AI Medical Claim Reviewer',
    description:
      'AI-powered medical claim review system using Python and Azure Cognitive Services. Automates compliance checks, document validation, anomaly detection, and HIPAA-aligned data handling pipelines.',
    impact: [
      { icon: ShieldCheck, text: '40% compliance uplift' },
      { icon: Zap,         text: 'Automated anomaly detection' },
      { icon: BarChart3,   text: 'HIPAA-aligned pipelines' },
    ],
    tech: ['Python', 'Azure AI', 'REST APIs', '.NET Core'],
    github: null,
    featured: true,
    gradient: 'from-rose-500/10 via-pink-500/5 to-transparent',
    accent: 'from-rose-500 to-pink-500',
  },
  {
    name: 'Slack & Snowflake Integration Service',
    description:
      'Cloud-deployed integration connecting Slack to Snowflake via FastAPI. DevOps teams can onboard users and manage data entirely through Slack slash commands — no manual DB access needed.',
    impact: [
      { icon: ShieldCheck, text: 'HMAC-SHA256 + replay-attack protection' },
      { icon: Zap,         text: '9 secured REST endpoints' },
      { icon: BarChart3,   text: 'Auto-deployed CI/CD on Render.com' },
    ],
    tech: ['Python', 'FastAPI', 'Snowflake', 'Slack API', 'Render.com'],
    github: 'https://github.com/mdizharul/metron-slacksnowflake',
    featured: true,
    gradient: 'from-sky-500/10 via-cyan-500/5 to-transparent',
    accent: 'from-sky-500 to-cyan-500',
  },
  {
    name: 'HIP One – Health Intelligence Platform',
    description:
      'High-performance clinical dashboards with FHIR API integration for real-time healthcare analytics. Integrates complex FHIR resources (Patient, Observation, Encounter) for data-driven decision support.',
    impact: [
      { icon: Zap,       text: '25% faster rendering' },
      { icon: BarChart3, text: 'Real-time FHIR analytics' },
      { icon: Users,     text: 'Automated client billing & SLA monitoring' },
    ],
    tech: ['React.js', 'Material UI', 'FHIR APIs', '.NET Core', 'Azure'],
    github: null,
    featured: true,
    gradient: 'from-violet-500/10 via-indigo-500/5 to-transparent',
    accent: 'from-violet-500 to-indigo-500',
  },
  {
    name: 'Employee Management System',
    description:
      'Full-stack EMS with JWT-based secure authentication, deployed on AWS for scalable cloud-native application management using RDS, S3, and EC2.',
    impact: [
      { icon: ShieldCheck, text: 'JWT secure auth' },
      { icon: Zap,         text: 'AWS cloud-native deployment' },
      { icon: BarChart3,   text: 'Scalable RDS + S3 + EC2 stack' },
    ],
    tech: ['Java', 'React.js', 'MySQL', 'AWS EC2', 'RDS', 'S3'],
    github: 'https://github.com/mdizharul',
    featured: false,
    gradient: 'from-teal-500/10 via-emerald-500/5 to-transparent',
    accent: 'from-teal-500 to-emerald-500',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured <span>Projects</span></h2>
        <div className="section-divider" />

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <div key={p.name} className={`glass-card project-card p-6 flex flex-col gap-4 ${p.featured ? '' : 'opacity-90'}`}>
              {/* Top gradient wash */}
              <div
                className={`absolute inset-0 rounded-[1.25rem] bg-gradient-to-br ${p.gradient} pointer-events-none`}
                aria-hidden="true"
              />

              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  {p.featured && (
                    <span className={`inline-block mb-2 text-[0.65rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gradient-to-r ${p.accent} text-white`}>
                      Featured
                    </span>
                  )}
                  <h3 className="font-bold text-slate-900 dark:text-white text-[0.95rem] leading-snug">
                    {p.name}
                  </h3>
                </div>
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub – ${p.name}`}
                    className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 hover:text-accent dark:hover:text-accent-light hover:border-accent/40 transition-all text-xs font-semibold backdrop-blur-sm"
                  >
                    <GitHubIcon size={14} />
                    <span>GitHub</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {p.description}
              </p>

              {/* Impact metrics */}
              <div className="grid grid-cols-1 gap-1.5">
                {p.impact.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <Icon size={13} className="text-accent dark:text-accent-light shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-1.5 pt-1 mt-auto">
                {p.tech.map(t => (
                  <span key={t} className="tech-badge">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub profile CTA */}
        <div className="mt-10 text-center">
          <a
            href="https://github.com/mdizharul"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 btn btn-ghost text-sm"
          >
            <GitHubIcon size={16} />
            View all projects on GitHub
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
