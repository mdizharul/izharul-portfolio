import React from 'react'
import { Mail, Phone, MapPin, ArrowUpRight, Send } from 'lucide-react'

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

const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'mohdizhar7398@gmail.com',
    href: 'mailto:mohdizhar7398@gmail.com',
    external: false,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 75036 75990',
    href: 'tel:+917503675990',
    external: false,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Pune, Maharashtra, India',
    href: null,
    external: false,
  },
]

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/mdizharul',
    icon: GitHubIcon,
    handle: '@mdizharul',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/izharulansari-66a853220',
    icon: LinkedInIcon,
    handle: 'izharulansari-66a853220',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container max-w-4xl">
        <h2 className="section-title text-center">Get In <span>Touch</span></h2>
        <div className="section-divider mx-auto" />

        <p className="text-center text-slate-500 dark:text-slate-400 mb-10 max-w-xl mx-auto">
          Open to new opportunities in Fullstack AI, Healthcare Interoperability, or Azure AI-driven roles.
          Let&apos;s build something impactful together.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Contact details */}
          <div className="glass-card p-6 space-y-5">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Send size={16} className="text-accent dark:text-accent-light" />
              Contact Details
            </h3>

            <div className="space-y-4">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="icon-circle shrink-0">
                    <Icon size={15} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wide mb-0.5">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-accent dark:hover:text-accent-light transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Availability badge */}
            <div className="pt-2 border-t border-white/20 dark:border-slate-700/40">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for new opportunities
              </div>
            </div>
          </div>

          {/* Social links + CTA */}
          <div className="flex flex-col gap-4">
            {/* Social cards */}
            {SOCIAL_LINKS.map(({ label, href, icon: Icon, handle }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="glass-card p-5 flex items-center justify-between group hover:shadow-glow transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="icon-circle group-hover:scale-110 transition-transform duration-200">
                    <Icon size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{handle}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-slate-400 dark:text-slate-500 group-hover:text-accent dark:group-hover:text-accent-light transition-colors"
                />
              </a>
            ))}

            {/* Direct email CTA */}
            <a
              href="mailto:mohdizhar7398@gmail.com?subject=Let's Connect – Portfolio"
              className="btn btn-primary justify-center text-center mt-2"
            >
              <Mail size={16} />
              Send Me an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
