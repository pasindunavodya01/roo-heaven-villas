import './App.css'

import { useEffect, useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import BookingForm from './components/BookingForm'
import LocationMap from './components/LocationMap'

import SmallVilla from './pages/SmallVilla'
import LargeVilla from './pages/LargeVilla'
import Gallery from './pages/Gallery'

import viewPhoto from './assets/small villa/view.jpg'
import smallVillaPhoto from './assets/small villa/bedroom.jpg'
import smallGardenPhoto from './assets/large villa/triple bed bedroom.jpg'
import largeVillaPhoto from './assets/large villa/double bed bedroom.jpg'
import largeLivingRoomPhoto from './assets/large villa/open bedroom.jpg'
import viewpointPhoto from './assets/viewpoint/viewpoint.jpg'
import smallBedroomPhoto from './assets/small villa/garden.jpg'  
import viewpointPhoto2 from './assets/small villa/view.jpg'

const heroSlides = [
  { image: viewPhoto, label: 'Mountain views' },
  { image: smallGardenPhoto, label: 'Triple Bed Bedroom' },
  { image: largeVillaPhoto, label: 'Large Villa bedroom' },
  { image: viewpointPhoto, label: 'Haputale viewpoint' },
  { image: largeLivingRoomPhoto, label: 'Open Bedroom' }
]

// HANDLE NAVIGATION SCROLLING
function ScrollToHash() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const sectionId = decodeURIComponent(
        location.hash.substring(1)
      )

      const scrollToSection = () => {
        const section = document.getElementById(sectionId)

        if (section) {
          section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
        }
      }

      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToSection)
      })
    } else if (location.pathname === '/') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }, [location.pathname, location.hash])

  return null
}

// HOME PAGE
function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isSlideshowPaused, setIsSlideshowPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = (event) => {
      setPrefersReducedMotion(event.matches)
    }

    motionPreference.addEventListener('change', updateMotionPreference)
    return () => motionPreference.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    if (isSlideshowPaused || prefersReducedMotion) return

    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length)
    }, 6500)

    return () => window.clearInterval(intervalId)
  }, [isSlideshowPaused, prefersReducedMotion])

  return (
    <>
      {/* Hero Section */}
      <section
        className="hero"
        id="home"
      >
        <img
          key={heroSlides[activeSlide].image}
          className="hero-backdrop"
          src={heroSlides[activeSlide].image}
          alt=""
          aria-hidden="true"
        />
        <div className="hero-content">
          <p className="eyebrow">
            WELCOME TO ROO HEAVEN VILLAS
          </p>

          <h1>
            Find Your Peace
            <br />
            in the Hills.
          </h1>

          <p className="hero-description">
            Experience a peaceful private escape
            surrounded by the beautiful mountains
            of Haputale, Sri Lanka.
          </p>

          <div className="hero-buttons">
            <a href="#villas" className="primary-button">
              Explore Our Villas
            </a>

            <a href="#location" className="secondary-button">
              Find Us
            </a>
          </div>

          <div
            className="hero-carousel-controls"
            role="group"
            aria-label="Hero photo controls"
          >
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => setActiveSlide((activeSlide - 1 + heroSlides.length) % heroSlides.length)}
              aria-label="Show previous photo"
            >
              ‹
            </button>
            <div className="carousel-dots">
              {heroSlides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.label}
                  className={`carousel-dot${index === activeSlide ? ' is-active' : ''}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show photo: ${slide.label}`}
                  aria-current={index === activeSlide ? 'true' : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => setActiveSlide((activeSlide + 1) % heroSlides.length)}
              aria-label="Show next photo"
            >
              ›
            </button>
            <button
              type="button"
              className="carousel-pause"
              onClick={() => setIsSlideshowPaused((paused) => !paused)}
              aria-label={isSlideshowPaused ? 'Play slideshow' : 'Pause slideshow'}
            >
              {isSlideshowPaused ? 'Play' : 'Pause'}
            </button>
          </div>
        </div>

        <div className="hero-note">
          {heroSlides[activeSlide].label} · HAPUTALE, SRI LANKA
        </div>
      </section>

      {/* Introduction */}
      <section className="intro" id="about">
        <p className="eyebrow">A LITTLE ESCAPE</p>

        <h2>
          Where comfort meets
          <br />
          the beauty of nature.
        </h2>

        <p>
          Choose a private one-bedroom villa for a quiet
          escape, or book our three-bedroom villa for your
          whole group. The Large Villa is always reserved
          as one complete villa, never room by room.
        </p>
      </section>

      {/* Villas */}
      <section className="villas" id="villas">
        <div className="section-heading">
          <p className="eyebrow">TWO PRIVATE VILLAS</p>

          <h2>Find the right space for your stay</h2>

          <p>
            A peaceful base in Haputale, with room for couples,
            families and groups.
          </p>
        </div>

        <div className="villa-grid">

          {/* Small Villa */}
          <article className="villa-card">
            <div className="villa-card-image">
              <img
                src={smallVillaPhoto}
                alt="Bedroom of the Small Villa"
              />
            </div>

            <div className="villa-info">
              <span className="villa-type">1 BEDROOM · PRIVATE VILLA</span>

              <h3>The Small Villa</h3>

              <p>
                A cosy, private one-bedroom stay for up to
                two guests, with a small garden and mountain views.
              </p>

              <div className="villa-bottom">
                <span>Up to 2 Guests</span>

                <Link to="/small-villa">
                  Discover Villa
                </Link>
              </div>
            </div>
          </article>

          {/* Large Villa */}
          <article className="villa-card">
            <div className="villa-card-image">
              <img
                src={largeVillaPhoto}
                alt="Bedroom with double beds in the Large Villa"
              />
            </div>

            <div className="villa-info">
              <span className="villa-type">
                3 BEDROOMS · BOOKED AS A WHOLE VILLA
              </span>

              <h3>The Large Villa</h3>

              <p>
                A spacious three-bedroom villa for families
                and groups. Your booking includes the entire
                villa; bedrooms are not rented separately.
              </p>

              <div className="villa-bottom">
                <span>Up to 10 Guests · Entire Villa</span>

                <Link to="/large-villa">
                  Discover Villa
                </Link>
              </div>
            </div>
          </article>

        </div>
      </section>

      {/* Gallery Preview */}
      <section className="gallery-section" id="gallery-preview">
        <div className="gallery-container">
          <div className="gallery-heading">
            <p className="eyebrow">A GLIMPSE OF ROO HEAVEN</p>
            <h2>See the villas, garden and views</h2>
            <p>
              Explore peaceful interiors, green surroundings and the beautiful
              landscape of Haputale.
            </p>
          </div>

          <div className="home-gallery-grid">
            <article className="home-gallery-card">
              <div className="home-gallery-image">
                <img
                  src={smallBedroomPhoto}
                  alt="Garden at the Small Villa"
                />
              </div>
              <div className="home-gallery-caption">
                <h3>Garden & Villa Life</h3>
                <p>Quiet outdoor spaces made for slow, relaxed stays.</p>
              </div>
            </article>

            <article className="home-gallery-card">
              <div className="home-gallery-image">
                <img
                  src={largeLivingRoomPhoto}
                  alt="Living area in the Large Villa"
                />
              </div>
              <div className="home-gallery-caption">
                <h3>Comfortable Interiors</h3>
                <p>Warm, spacious rooms for couples, families and groups.</p>
              </div>
            </article>

            <article className="home-gallery-card">
              <div className="home-gallery-image">
                <img
                  src={viewpointPhoto2}
                  alt="View near Haputale"
                />
              </div>
              <div className="home-gallery-caption">
                <h3>Views of Haputale</h3>
                <p>Mountain scenery and fresh air surrounding the villas.</p>
              </div>
            </article>
          </div>

          <div className="gallery-section-action">
            <Link to="/gallery" className="primary-button">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Location Map */}
      <LocationMap />

      {/* Booking Form */}
      <BookingForm />
    </>
  )
}

// MAIN APP
function App() {
  return (
    <div className="website">

      <Navbar />

      <ScrollToHash />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/small-villa"
          element={<SmallVilla />}
        />

        <Route
          path="/large-villa"
          element={<LargeVilla />}
        />

        <Route
          path="/gallery"
          element={<Gallery />}
        />

        <Route
          path="*"
          element={
            <div className="intro">
              <h2>Page Not Found</h2>

              <p>
                Sorry, the page you are looking for does not exist.
              </p>

              <Link to="/" className="primary-button">
                Back to Home
              </Link>
            </div>
          }
        />
      </Routes>

      <Footer />

      <WhatsAppButton />

    </div>
  )
}

export default App
