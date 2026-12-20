import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { ScrollToHash } from './ScrollToHash'

/**
 * Shared application layout wrapper: Navbar + main Outlet + Footer.
 * Ensures consistent navigation and hash-scroll handling across every route.
 */
export function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <ScrollToHash />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
