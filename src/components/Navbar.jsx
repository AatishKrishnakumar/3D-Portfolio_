import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, SECTION_IDS } from '../data/navigation'
import { useActiveSection } from '../hooks/useActiveSection'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Sticky glass Navbar with:
 * - Skip-to-content link for keyboard users
 * - Router-aware hash links (works from any route)
 * - Active-section highlighting while scrolling on Home
 * - Accessible mobile hamburger menu (closes on Esc and link click)
 */
export function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const activeSection = useActiveSection(SECTION_IDS, isHome)
  const reducedMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Add subtle stronger backdrop once user scrolls past top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'glass-nav shadow-lg shadow-slate-950/35' : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Keyboard skip-to-content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-accent-cyan focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg-primary"
      >
        Skip to main content
      </a>

      <nav
        className="section-container flex h-16 items-center justify-between sm:h-[4.25rem]"
        aria-label="Primary navigation"
      >
        {/* Brand / Logo */}
        <Link
          to="/#hero"
          onClick={handleLinkClick}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-lg px-1 py-1 text-base font-bold tracking-tight text-text-primary transition-colors hover:text-accent-cyan sm:text-lg"
          aria-label="Aatish Krishnakumar — Home"
        >
          <span
            className="flex h-8 min-w-[2.25rem] shrink-0 items-center justify-center rounded-lg border border-accent-cyan/40 bg-accent-cyan/10 px-2 font-mono text-xs font-bold tracking-wider text-accent-cyan shadow-sm shadow-accent-cyan/20 transition-transform group-hover:scale-105"
            aria-hidden="true"
          >
            AK
          </span>
          <span>Aatish Krishnakumar</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = isHome && activeSection === link.id
            return (
              <li key={link.id}>
                <Link
                  to={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-accent-cyan'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {link.label}
                  {isActive &&
                    (reducedMotion ? (
                      <span
                        className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-accent-cyan"
                        aria-hidden="true"
                      />
                    ) : (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-gradient-to-r from-accent-cyan to-accent-blue"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                      />
                    ))}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-surface/60 text-text-primary transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={reducedMotion ? false : { opacity: 0, y: -8 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="glass-card-strong border-x-0 border-t border-border-subtle md:hidden"
          >
            <ul className="section-container flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = isHome && activeSection === link.id
                return (
                  <li key={link.id}>
                    <Link
                      to={link.href}
                      onClick={handleLinkClick}
                      aria-current={isActive ? 'true' : undefined}
                      className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-accent-cyan/12 text-accent-cyan border border-accent-cyan/30'
                          : 'text-text-secondary hover:bg-white/5 hover:text-text-primary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
