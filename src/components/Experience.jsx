import React from 'react'
import { Briefcase, CalendarDays, MapPin, TrendingUp } from 'lucide-react'

const EXPERIENCES = [
  {
    role: 'Software Engineer – Fullstack AI Developer',
    company: 'Genzeon Technology Solutions',
    location: 'Pune, Maharashtra',
    period: 'March 2023 – Present',
    current: true,
    highlights: [
      {
        metric: '40%',
        text: 'Elevated data security compliance by building HIPAA-compliant AI-powered medical claim review solutions using Python and Azure AI, automating manual clinical review workflows.',
      },
      {
        metric: '20+',
        text: 'Engineered and deployed Mirth Connect channels for healthcare interoperability, improving cross-system workflow efficiency across enterprise HL7/FHIR pipelines.',
      },
      {
        metric: '30%',
        text: 'Boosted data accuracy by designing an advanced de-duplication mechanism, reducing redundant API calls by 40% and lowering client operational costs.',
      },
      {
        metric: '25%',
        text: 'Cut average response latency by optimizing HL7-to-FHIR message transformation pipelines, accelerating data throughput for production healthcare systems.',
      },
      {
        metric: '50%',
        text: 'Reduced release time by automating channel deployment and environment setup via CI/CD pipelines, minimizing human errors across environments.',
      },
      {
        metric: '40%',
        text: 'Improved system modularity and maintainability by influencing architectural decisions promoting microservices across major healthcare platform projects.',
      },
      {
        metric: '30%',
        text: 'Drove productivity uplift by integrating AI dev tools (GitHub Copilot, Gemini CLI, Claude Code) into daily workflows, accelerating feature delivery cycles.',
      },
    ],
    tech: ['Python', 'Azure AI', 'React.js', 'ASP.NET Core', 'Mirth Connect', 'HL7/FHIR', 'C#', 'PostgreSQL', 'MongoDB', 'Docker', 'Jenkins', 'CI/CD', 'AWS'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Work <span>Experience</span></h2>
        <div className="section-divider" />

        <div className="relative pl-8 space-y-10">
          {/* Vertical line */}
          <div className="timeline-line" aria-hidden="true" />

          {EXPERIENCES.map((exp, i) => (
            <div key={i} className="relative">
              {/* Dot */}
              <div
                className="absolute -left-[1.85rem] top-5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900 shadow-glow"
                style={{ background: exp.current ? 'var(--accent)' : '#64748b' }}
              />

              <div className="glass-card p-6 space-y-4">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                    <div className="flex items-center gap-1.5 mt-1 text-accent dark:text-accent-light font-semibold text-sm">
                      <Briefcase size={13} />
                      <span>{exp.company}</span>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-1 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin size={11} />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <CalendarDays size={11} />
                        {exp.period}
                      </span>
                    </div>
                  </div>
                  {exp.current && (
                    <span className="self-start flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-accent/10 text-accent dark:text-accent-light border border-accent/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent dark:bg-accent-light animate-pulse" />
                      Current
                    </span>
                  )}
                </div>

                {/* Highlights */}
                <ul className="space-y-2.5">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                      {h.metric ? (
                        <span className="shrink-0 flex items-center gap-1 font-black text-accent dark:text-accent-light text-xs bg-accent/10 rounded-md px-2 py-0.5 mt-0.5 min-w-[3rem] justify-center">
                          <TrendingUp size={10} />
                          {h.metric}
                        </span>
                      ) : (
                        <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-accent/50 mt-2" />
                      )}
                      <span className="leading-relaxed">{h.text}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                {exp.tech.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {exp.tech.map(t => (
                      <span key={t} className="tech-badge">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
