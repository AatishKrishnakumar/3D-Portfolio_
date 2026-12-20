import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { CONTACT_DATA, FOOTER_DATA } from '../data/contact'

const SOCIAL_ICON_MAP = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  email: Mail,
}

/**
 * Shared Footer with name, role label, social icons, dynamic copyright year,
 * and placeholder line for 3D model credits.
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/70 backdrop-blur-md">
      <div className="section-container flex flex-col gap-6 py-10 sm:py-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Link
              to="/#hero"
              className="font-display text-lg font-bold tracking-tight text-text-primary hover:text-accent-cyan transition-colors"
            >
              {FOOTER_DATA.name}
            </Link>
            <p className="mt-1 font-mono text-xs font-medium uppercase tracking-widest text-accent-cyan">
              {FOOTER_DATA.role}
            </p>
          </div>

          <ul className="flex items-center gap-3" aria-label="Social links">
            {CONTACT_DATA.socials.map((item) => {
              const Icon = SOCIAL_ICON_MAP[item.id] || Mail
              const isExternal = item.href.startsWith('http')
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-surface/60 text-text-secondary transition-all hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:text-accent-cyan"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-2 border-t border-border-subtle/70 pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {FOOTER_DATA.name}. All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right">{FOOTER_DATA.creditsNote}</p>
        </div>
      </div>
    </footer>
  )
}
