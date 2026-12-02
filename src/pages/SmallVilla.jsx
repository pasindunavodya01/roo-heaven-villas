
import bedroom from '../assets/small villa/bedroom.jpg'
import garden from '../assets/small villa/garden.jpg'
import livingArea from '../assets/small villa/living area.jpg'
import view from '../assets/small villa/view.jpg'
import washroom from '../assets/small villa/washroom.jpg'

const smallVillaWhatsApp = `https://wa.me/94701340039?text=${encodeURIComponent(
  "Hello Roo Heaven Villas! I'm interested in booking the Small Villa for up to 2 guests. Could you please share the availability and rates?"
)}`

function SmallVilla() {
  const photos = [
    { image: bedroom, title: 'Bedroom' },
    { image: garden, title: 'Garden' },
    { image: livingArea, title: 'Living Area' },
    { image: view, title: 'Mountain View' },
    { image: washroom, title: 'Washroom' },
  ]

  return (
    <div className="villa-detail-page">

      {/* Hero Section */}
      <section className="detail-hero small-detail-hero">
        <div className="detail-hero-content">
          <p className="eyebrow">ROO HEAVEN VILLAS</p>
          <h1>
            A Little Escape
            <br />
            in the Hills.
          </h1>
          <p>
            A peaceful private retreat designed for two,
            surrounded by the beautiful mountains of Haputale.
          </p>
          <a
            href={smallVillaWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            Book Your Stay
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="detail-intro">
        <p className="eyebrow">THE SMALL VILLA</p>
        <h2>
          Your own peaceful corner
          <br />
          of paradise.
        </h2>
        <p>
          Escape the everyday and enjoy a relaxing stay in our
          cosy one-bedroom private villa. Perfect for couples or two guests
          looking for comfort, privacy and beautiful mountain views.
        </p>

        <div className="guest-info">
          <span>2 Guests</span>
          <span>1 Bedroom</span>
          <span>Private Villa</span>
          <span>Haputale, Sri Lanka</span>
        </div>
      </section>

      {/* Facilities */}
      <section className="detail-facilities">
        <div className="section-heading">
          <p className="eyebrow">COMFORT & CONVENIENCE</p>
          <h2>Everything You Need</h2>
        </div>

        <div className="facility-grid">
          <div className="facility-card">
            <span>01</span>
            <h3>Private Kitchen</h3>
            <p>Enjoy the convenience of a separate private kitchen.</p>
          </div>

          <div className="facility-card">
            <span>02</span>
            <h3>Small Garden</h3>
            <p>Relax and enjoy the peaceful atmosphere of your own small garden.</p>
          </div>

          <div className="facility-card">
            <span>03</span>
            <h3>Mountain Views</h3>
            <p>Wake up surrounded by the beautiful mountain scenery of Haputale.</p>
          </div>

          <div className="facility-card">
            <span>04</span>
            <h3>Free Wi-Fi</h3>
            <p>Stay connected throughout your visit with complimentary Wi-Fi.</p>
          </div>

          <div className="facility-card">
            <span>05</span>
            <h3>Viewpoint</h3>
            <p>Enjoy access to the beautiful viewpoint shared by both villas.</p>
          </div>
        </div>
      </section>

      {/* Garden Experience */}
      <section className="garden-section">
        <div>
          <p className="eyebrow">SLOW DOWN & RELAX</p>
          <h2>
            Find peace in
            <br />
            the beauty of nature.
          </h2>
          <p>
            Spend quiet moments in the garden, breathe in the
            fresh mountain air and enjoy the natural surroundings.
          </p>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="detail-gallery" id="small-gallery">
        <div className="section-heading">
          <p className="eyebrow">A GLIMPSE OF YOUR STAY</p>
          <h2>Villa Gallery</h2>
          <p>
            Discover the spaces and surroundings of our Small Villa.
          </p>
        </div>

        <div
          className="villa-photo-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
            marginTop: '40px',
          }}
        >
          {photos.map((photo) => (
            <div
              className="villa-photo"
              key={photo.title}
              style={{ overflow: 'hidden' }}
            >
              <img
                src={photo.image}
                alt={photo.title}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '280px',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <p>{photo.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Booking */}
      <section className="detail-booking" id="small-booking">
        <p className="eyebrow">YOUR PRIVATE ESCAPE AWAITS</p>
        <h2>Ready for a peaceful getaway?</h2>
        <p>Contact us to plan your stay at Roo Heaven Villas.</p>
        <a
          href={smallVillaWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-button"
        >
          Make a Reservation
        </a>
      </section>

    </div>
  )
}

export default SmallVilla
