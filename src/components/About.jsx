import React from 'react'
import { MapPin, Briefcase, GraduationCap, Award, TrendingUp, Shield, Zap } from 'lucide-react'

const STATS = [
  { icon: Briefcase,   value: '3+',  label: 'Years Experience' },
  { icon: TrendingUp,  value: '50%', label: 'Faster Releases' },
  { icon: Shield,      value: '40%', label: 'Compliance Uplift' },
  { icon: Zap,         value: '30%', label: 'Data Accuracy Boost' },
]

const CERTS = [
  { label: 'Microsoft Azure Fundamentals', code: 'AZ-900' },
  { label: 'Microsoft AI Fundamentals',    code: 'AI-900' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About <span>Me</span></h2>
        <div className="section-divider" />

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left — bio */}
          <div className="space-y-6">
            <div className="glass-card p-6 space-y-4">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[0.95rem]">
                I&apos;m a <span className="font-semibold text-slate-800 dark:text-slate-100">Fullstack AI Developer</span> with
                a rare combination of AI/ML engineering and clinical healthcare interoperability expertise.
                I build HIPAA-compliant AI-powered platforms using{' '}
                <span className="font-semibold text-accent dark:text-accent-light">Python, Azure AI,</span> and
                modern web stacks &mdash; while also engineering complex{' '}
                <span className="font-semibold text-accent dark:text-accent-light">HL7/FHIR pipelines</span> via Mirth Connect
                for enterprise healthcare clients.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[0.95rem]">
                I apply LLMs, prompt engineering, and AI automation to transform healthcare workflows
                where few engineers combine both domains. Passionate about delivering production-grade
                solutions with{' '}
                <span className="font-semibold text-slate-800 dark:text-slate-100">measurable, quantifiable impact.</span>
              </p>

              {/* Quick info */}
              <div className="pt-2 space-y-2 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin size={15} className="text-accent dark:text-accent-light shrink-0" />
                  <span>Pune, Maharashtra, India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase size={15} className="text-accent dark:text-accent-light shrink-0" />
                  <span>Software Engineer – Fullstack AI Developer @ Genzeon Technology Solutions</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap size={15} className="text-accent dark:text-accent-light shrink-0" />
                  <span>PG Diploma in Advanced Computing (C-DAC) &mdash; All India Rank 48</span>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-1.5">
                <Award size={13} />
                Certifications
              </h3>
              <div className="flex flex-wrap gap-3">
                {CERTS.map(({ label, code }) => (
                  <div key={code} className="cert-badge">
                    <Award size={13} />
                    <span>{label} ({code})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Award */}
            <div className="glass-card p-4 flex items-start gap-3 border-l-4 border-accent">
              <Award size={20} className="text-accent dark:text-accent-light shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Hackathon Runner-Up</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Secured 2nd place in the company-wide hackathon at Genzeon Technology Solutions,
                  competing across all engineering teams.
                </p>
              </div>
            </div>
          </div>

          {/* Right — stats + education */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="stat-card group">
                <div className="icon-circle mx-auto mb-3 group-hover:scale-110 transition-transform duration-200">
                  <Icon size={20} />
                </div>
                <div className="text-3xl font-black gradient-text mb-1">{value}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">{label}</div>
              </div>
            ))}

            {/* Education */}
            <div className="col-span-2 glass-card p-5 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                <GraduationCap size={13} />
                Education
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="timeline-dot mt-1.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      PG Diploma in Advanced Computing (C-DAC)
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Sunbeam Institute of Technology, Pune &mdash; 2022–2023
                    </p>
                    <span className="inline-block mt-1 text-xs font-bold text-accent dark:text-accent-light">
                      All India Rank 48
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="timeline-dot mt-1.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      B.E. – Electrical Engineering
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      IEC College of Engineering &amp; Technology, Greater Noida &mdash; 2013–2017
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
