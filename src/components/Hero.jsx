import React, { useEffect, useRef } from 'react'
import { Mail, Phone, ArrowDown, Sparkles, Download } from 'lucide-react'

const ROLES = [
  'Fullstack AI Developer',
  'Healthcare Interop Engineer',
  'Azure AI Specialist',
  'HL7 / FHIR Expert',
]

function GitHubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" />
    </svg>
  )
}

function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export default function Hero() {
  const roleRef = useRef(null)
  const indexRef = useRef(0)
  const charRef = useRef(0)
  const deletingRef = useRef(false)
  const timerRef = useRef(null)

  useEffect(() => {
    const type = () => {
      const current = ROLES[indexRef.current]
      const el = roleRef.current
      if (!el) return

      if (!deletingRef.current) {
        el.textContent = current.slice(0, charRef.current + 1)
        charRef.current++
        if (charRef.current === current.length) {
          deletingRef.current = true
          timerRef.current = setTimeout(type, 1800)
          return
        }
      } else {
        el.textContent = current.slice(0, charRef.current - 1)
        charRef.current--
        if (charRef.current === 0) {
          deletingRef.current = false
          indexRef.current = (indexRef.current + 1) % ROLES.length
        }
      }
      timerRef.current = setTimeout(type, deletingRef.current ? 45 : 80)
    }
    timerRef.current = setTimeout(type, 600)
    return () => clearTimeout(timerRef.current)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center section overflow-hidden"
    >
      {/* Decorative grid */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10 flex flex-col items-center text-center gap-6">
        {/* Badge */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent dark:text-accent-light text-sm font-medium backdrop-blur-sm">
          <Sparkles size={14} />
          <span>Open to Work &mdash; Fullstack AI &amp; Healthcare</span>
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight text-slate-900 dark:text-white">
          MD Izharul
          <br />
          <span className="gradient-text">Ansari</span>
        </h1>

        {/* Animated role */}
        <div className="h-8 flex items-center justify-center text-xl sm:text-2xl font-semibold text-slate-600 dark:text-slate-300">
          <span ref={roleRef} />
          <span className="ml-0.5 inline-block w-0.5 h-6 bg-accent animate-pulse rounded-full" />
        </div>

        {/* Summary */}
        <p className="max-w-2xl text-base sm:text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
          3+ years building{' '}
          <span className="font-semibold text-slate-700 dark:text-slate-200">HIPAA-compliant AI platforms</span>,
          20+ Mirth Connect HL7/FHIR pipelines, and production-grade APIs &mdash;
          delivering <span className="font-semibold text-slate-700 dark:text-slate-200">30&ndash;50% measurable impact</span> for enterprise healthcare clients.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <a href="#projects" className="btn btn-primary">
            <Sparkles size={16} />
            View Projects
          </a>
          <a href="#contact" className="btn btn-ghost">
            <Mail size={16} />
            Get In Touch
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <Download size={16} />
            View Resume
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4 mt-2">
          {[
            {
              href: 'https://github.com/mdizharul',
              label: 'GitHub',
              icon: <GitHubIcon size={18} />,
            },
            {
              href: 'https://linkedin.com/in/izharulansari-66a853220',
              label: 'LinkedIn',
              icon: <LinkedInIcon size={18} />,
            },
            {
              href: 'mailto:mohdizhar7398@gmail.com',
              label: 'Email',
              icon: <Mail size={18} />,
            },
            {
              href: 'tel:+917503675990',
              label: 'Phone',
              icon: <Phone size={18} />,
            },
          ].map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              className="flex items-center justify-center w-10 h-10 rounded-xl glass-card text-slate-500 dark:text-slate-400 hover:text-accent dark:hover:text-accent-light hover:shadow-glow transition-all duration-200"
            >
              {icon}
            </a>
          ))}
        </div>

        {/* Scroll cue */}
        <a
          href="#about"
          aria-label="Scroll down"
          className="mt-8 flex flex-col items-center gap-1 text-slate-400 dark:text-slate-600 hover:text-accent dark:hover:text-accent-light transition-colors"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </a>
      </div>
    </section>
  )
}
