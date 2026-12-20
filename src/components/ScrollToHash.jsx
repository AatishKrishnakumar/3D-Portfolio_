import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Keeps scrolling in sync with React Router navigation:
 * - If the URL contains a hash (e.g. "/#projects"), scrolls to that section
 *   even when navigating from another route such as "/projects/:id".
 * - Otherwise, scrolls smoothly (or instantly with reduced motion) to the top.
 */
export function ScrollToHash() {
  const { pathname, hash, key } = useLocation()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const behavior = reducedMotion ? 'auto' : 'smooth'

    if (hash) {
      const targetId = hash.replace('#', '')
      // Retry briefly so lazily mounted sections on route change are present
      let attempts = 0
      let timerId

      const tryScroll = () => {
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({ behavior, block: 'start' })
          return
        }
        attempts += 1
        if (attempts < 15) {
          timerId = window.setTimeout(tryScroll, 60)
        }
      }

      tryScroll()
      return () => {
        if (timerId) window.clearTimeout(timerId)
      }
    }

    window.scrollTo({ top: 0, behavior: pathname === '/' ? behavior : 'auto' })
    return undefined
  }, [pathname, hash, key, reducedMotion])

  return null
}
