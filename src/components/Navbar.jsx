import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="navbar">

      <Link to="/" className="logo" onClick={closeMenu}>
        ROO HEAVEN
        <span>VILLAS · HAPUTALE</span>
      </Link>

      <nav id="main-navigation" className={isMenuOpen ? 'is-open' : ''}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/#about" onClick={closeMenu}>About</Link>
        <Link to="/#villas" onClick={closeMenu}>Our Villas</Link>
        <Link to="/gallery" onClick={closeMenu}>Gallery</Link>
        <Link to="/#contact" onClick={closeMenu}>Contact</Link>
      </nav>

      <Link to="/#booking-form" className="nav-button" onClick={closeMenu}>
        Reserve Now
      </Link>

      <button
        type="button"
        className={`menu-toggle${isMenuOpen ? ' is-open' : ''}`}
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

    </header>
  )
}

export default Navbar
