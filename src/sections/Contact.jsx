import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { CONTACT_DATA } from '../data/contact'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

const SOCIAL_ICONS = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  email: Mail,
}

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
  // Honeypot field — bots fill it, real users never see it
  companyWebsite: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values) {
  const errors = {}
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a short message (at least 10 characters).'
  }
  return errors
}

const DEFAULT_FORMSUBMIT_EMAIL = 'aatishkrishna28@gmail.com'
const DEFAULT_FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${DEFAULT_FORMSUBMIT_EMAIL}`

/**
 * Contact section featuring social links, resume download, and a validated
 * contact form with honeypot spam protection and automated email delivery
 * (uses VITE_FORMSPREE_ENDPOINT if configured, otherwise FormSubmit.co).
 */
export function Contact() {
  const [formValues, setFormValues] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'
  const [feedback, setFeedback] = useState('')

  const configuredFormspree = import.meta.env.VITE_FORMSPREE_ENDPOINT
  const useFormspree =
    Boolean(configuredFormspree) && !configuredFormspree.includes('your-form-id')
  const endpoint = useFormspree ? configuredFormspree : DEFAULT_FORMSUBMIT_ENDPOINT

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    // Silently succeed if the honeypot field was filled by a bot
    if (formValues.companyWebsite.trim()) {
      setStatus('success')
      setFeedback('Thanks! Your message has been received.')
      setFormValues(INITIAL_FORM)
      return
    }

    const validationErrors = validateForm(formValues)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus('idle')
      return
    }

    setStatus('loading')
    setFeedback('')

    const payload = useFormspree
      ? {
          name: formValues.name.trim(),
          email: formValues.email.trim(),
          message: formValues.message.trim(),
        }
      : {
          name: formValues.name.trim(),
          email: formValues.email.trim(),
          message: formValues.message.trim(),
          _subject: `Portfolio Message from ${formValues.name.trim()}`,
          _template: 'table',
          _captcha: 'false',
          _url: window.location.href,
        }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json().catch(() => ({}))
      const serverMessage = typeof data.message === 'string' ? data.message : ''
      const needsActivation =
        !useFormspree && serverMessage.toLowerCase().includes('activat')

      if (needsActivation) {
        setStatus('success')
        setFeedback(
          'Almost done! FormSubmit sent a one-time activation email to aatishkrishna28@gmail.com (check Inbox and Spam). Click "Activate Form" once to receive all future messages automatically.'
        )
        return
      }

      if (
        !response.ok ||
        (!useFormspree && (data.success === 'false' || data.success === false))
      ) {
        throw new Error(serverMessage || 'Submission failed')
      }

      setStatus('success')
      setFeedback('Message sent successfully! I will get back to you soon.')
      setFormValues(INITIAL_FORM)
      setErrors({})
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('[Contact] Form submission failed:', error)
      }
      const isNetworkError = error instanceof TypeError
      setStatus('error')
      setFeedback(
        isNetworkError
          ? 'Could not reach the mail service (a browser extension, adblocker, or network restriction may be blocking formsubmit.co). Please try again or email directly.'
          : error?.message && error.message !== 'Submission failed'
            ? error.message
            : 'Something went wrong while sending your message. Please try again or reach out directly by email.'
      )
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow={CONTACT_DATA.eyebrow}
          title={CONTACT_DATA.heading}
          subtitle={CONTACT_DATA.description}
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          {/* Left Column: Direct Links & Resume */}
          <Reveal className="flex flex-col gap-5">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-text-primary">
                Connect Directly
              </h3>
              <ul className="mt-4 space-y-3">
                {CONTACT_DATA.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id] || Mail
                  const isExternal = social.href.startsWith('http')
                  return (
                    <li key={social.id}>
                      <a
                        href={social.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-3.5 rounded-xl border border-border-subtle bg-bg-surface/45 p-3.5 transition-all hover:border-border-glow hover:bg-white/[0.04]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-cyan/12 text-accent-cyan">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-text-primary">
                            {social.label}
                          </p>
                          <p className="truncate font-mono text-xs text-text-muted">
                            {social.handle}
                          </p>
                        </div>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-text-primary">
                Resume
              </h3>
              <p className="mt-1.5 text-sm text-text-secondary">
                Grab a copy of my latest resume for internships and junior full-stack roles.
              </p>
              <a
                href={CONTACT_DATA.resumeUrl}
                download="Aatish-Krishnakumar-Resume.pdf"
                className="btn-secondary mt-4 w-full sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </Reveal>

          {/* Right Column: Validated Contact Form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card-strong rounded-2xl p-6 sm:p-8"
              aria-label="Send a message"
            >
              {/* Hidden honeypot input for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Leave this field empty</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formValues.companyWebsite}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-text-primary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={formValues.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:border-accent-cyan focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-text-primary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formValues.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:border-accent-cyan focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium text-text-primary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about the role, project, or question..."
                    value={formValues.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="w-full resize-y rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/70 transition-colors focus:border-accent-cyan focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                      status === 'success'
                        ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-200'
                        : 'border-rose-400/35 bg-rose-400/10 text-rose-200'
                    }`}
                  >
                    {status === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{feedback}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
