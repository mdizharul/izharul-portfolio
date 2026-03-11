import React, { useEffect, useRef, useState } from 'react'
import {
  Brain, Code2, Globe, Server, Cloud, Database,
  Activity, Cpu, Users
} from 'lucide-react'

const SKILL_CATEGORIES = [
  {
    icon: Brain,
    label: 'AI / ML',
    color: 'from-violet-500 to-indigo-500',
    skills: [
      { name: 'Azure AI Services',     level: 88 },
      { name: 'Prompt Engineering',    level: 85 },
      { name: 'LangChain / RAG',       level: 78 },
      { name: 'Hugging Face / LLMs',   level: 75 },
      { name: 'Python (AI)',           level: 90 },
    ],
  },
  {
    icon: Code2,
    label: 'Languages',
    color: 'from-sky-500 to-cyan-500',
    skills: [
      { name: 'Python',      level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'TypeScript', level: 82 },
      { name: 'C#',         level: 85 },
      { name: 'Java',       level: 70 },
    ],
  },
  {
    icon: Globe,
    label: 'Frontend',
    color: 'from-teal-500 to-emerald-500',
    skills: [
      { name: 'React.js',     level: 90 },
      { name: 'Next.js',      level: 78 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Material UI',  level: 82 },
      { name: 'Redux',        level: 75 },
    ],
  },
  {
    icon: Server,
    label: 'Backend',
    color: 'from-orange-500 to-amber-500',
    skills: [
      { name: 'ASP.NET Core', level: 85 },
      { name: 'FastAPI',      level: 82 },
      { name: 'Node.js',      level: 78 },
      { name: 'REST APIs',    level: 90 },
      { name: 'GraphQL',      level: 68 },
    ],
  },
  {
    icon: Activity,
    label: 'Healthcare / Interop',
    color: 'from-rose-500 to-pink-500',
    skills: [
      { name: 'Mirth Connect', level: 92 },
      { name: 'HL7',           level: 90 },
      { name: 'FHIR',          level: 88 },
      { name: 'HIPAA',         level: 85 },
    ],
  },
  {
    icon: Cloud,
    label: 'Cloud & DevOps',
    color: 'from-blue-500 to-sky-500',
    skills: [
      { name: 'Azure',          level: 85 },
      { name: 'AWS (EC2/S3/RDS)', level: 78 },
      { name: 'Docker',         level: 82 },
      { name: 'CI/CD / Jenkins', level: 85 },
      { name: 'GitHub Actions', level: 80 },
    ],
  },
  {
    icon: Database,
    label: 'Databases',
    color: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'PostgreSQL', level: 82 },
      { name: 'MongoDB',    level: 78 },
      { name: 'Redis',      level: 72 },
      { name: 'MySQL',      level: 78 },
      { name: 'Snowflake',  level: 70 },
    ],
  },
  {
    icon: Users,
    label: 'AI Dev Tools',
    color: 'from-green-500 to-teal-500',
    skills: [
      { name: 'GitHub Copilot', level: 88 },
      { name: 'Claude Code',    level: 85 },
      { name: 'Gemini CLI',     level: 78 },
    ],
  },
]

function SkillBar({ name, level, animate }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center text-sm">
        <span className="font-medium text-slate-700 dark:text-slate-200">{name}</span>
        <span className="text-xs font-bold text-accent dark:text-accent-light tabular-nums">{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className="skill-bar-fill"
          style={{ width: animate ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}

function CategoryCard({ icon: Icon, label, color, skills }) {
  const ref = useRef(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAnimate(true); observer.disconnect() } },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="glass-card p-5 space-y-4">
      <div className="flex items-center gap-3">
        <div className={`flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br ${color} text-white shadow-md`}>
          <Icon size={16} />
        </div>
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{label}</h3>
      </div>
      <div className="space-y-3">
        {skills.map(s => (
          <SkillBar key={s.name} name={s.name} level={s.level} animate={animate} />
        ))}
      </div>
    </div>
  )
}

const TECH_PILLS = [
  'Python', 'C#', 'JavaScript', 'TypeScript', 'React.js', 'Next.js',
  'ASP.NET Core', 'FastAPI', 'Node.js', 'Mirth Connect', 'HL7', 'FHIR',
  'Azure AI', 'LangChain', 'RAG', 'Docker', 'PostgreSQL', 'MongoDB',
  'Redis', 'Snowflake', 'AWS', 'CI/CD', 'GitHub Actions', 'Tailwind CSS',
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Technical <span>Skills</span></h2>
        <div className="section-divider" />

        {/* Skill category grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map(cat => (
            <CategoryCard key={cat.label} {...cat} />
          ))}
        </div>

        {/* Quick-scan tech pills */}
        <div className="mt-10">
          <div className="flex items-center gap-2 mb-4">
            <Cpu size={15} className="text-accent dark:text-accent-light" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Full Tech Stack
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {TECH_PILLS.map(t => (
              <span key={t} className="tech-badge">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
