import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeToggle from './ThemeToggle'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/how-to-use', label: 'How To Use' },
  { to: '/using-modal', label: 'Using Modal' },
  { to: '/team', label: 'Team' },
  { to: '/contact', label: 'Contact' }
]

export default function Layout({ children }) {
  const location = useLocation()

  return (
    <div className="app-container">
      <header className="app-header">
        <nav className="nav">
          <div className="brand">TextAnalyzer</div>
          <ul className="nav-links">
            {navItems.map(item => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => isActive ? 'active' : ''}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </nav>
      </header>

      <main className="app-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="app-footer">
        <div>© {new Date().getFullYear()} TextAnalyzer. All rights reserved.</div>
      </footer>
    </div>
  )
}


