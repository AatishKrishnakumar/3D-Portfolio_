import { useEffect, useState } from 'react'

/**
 * Observes visible sections on the home page and returns the currently active section ID.
 * Falls back cleanly when navigating away from the home page.
 */
export function useActiveSection(sectionIds, enabled = true) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '')

  useEffect(() => {
    if (!enabled || !sectionIds.length || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the intersecting section closest to the top of the viewport
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionIds, enabled])

  return enabled ? activeId : ''
}
