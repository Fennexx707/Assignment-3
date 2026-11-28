
import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { navigationLinks } from '../data/portfolioData.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function NavBar() {

  const [menuIsOpen, setMenuIsOpen] = useState(false)
  const { user, isAdmin, signout } = useAuth()

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={() => setMenuIsOpen(false)}>
          <Logo />
          <span>Nuha</span>
        </Link>

        <button
          className="menu-button"
          aria-expanded={menuIsOpen}
          aria-controls="nav-links"
          onClick={() => setMenuIsOpen(!menuIsOpen)}
        >
          {menuIsOpen ? 'Close' : 'Menu'}
        </button>

        <ul id="nav-links" className={menuIsOpen ? 'nav-links open' : 'nav-links'}>
          {navigationLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMenuIsOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          {isAdmin && (
            <li>
              <NavLink to="/messages" onClick={() => setMenuIsOpen(false)}>Messages</NavLink>
            </li>
          )}
          {user ? (
            <li>
              <button className="nav-signout" onClick={() => { setMenuIsOpen(false); signout() }}>
                Sign out ({user.name})
              </button>
            </li>
          ) : (
            <>
              <li><NavLink to="/signin" onClick={() => setMenuIsOpen(false)}>Sign in</NavLink></li>
              <li><NavLink to="/signup" onClick={() => setMenuIsOpen(false)}>Sign up</NavLink></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  )
}
