
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">

      <Link to="/" className="logo">
        ROO HEAVEN
        <span>VILLAS · HAPUTALE</span>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/#about">About</Link>
        <Link to="/#villas">Our Villas</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/#contact">Contact</Link>
      </nav>

      <Link to="/#booking-form" className="nav-button">
        Reserve Now
      </Link>

    </header>
  )
}

export default Navbar
