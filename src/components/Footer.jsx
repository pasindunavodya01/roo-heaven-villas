
function Footer() {
  const whatsappLink = "https://wa.me/94701340039"
  const mapLink = "https://maps.app.goo.gl/GmBsNPYi3XUGmmHd9"

  return (
    <footer className="footer" id="contact">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>ROO HEAVEN VILLAS</h2>
          <p>A peaceful escape in the hills.</p>
        </div>

        <div className="footer-location">
          <h3>Our Location</h3>
          <p>Haputale, Sri Lanka</p>
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Find us on Google Maps ↗
          </a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>+94 70 134 0039</p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp ↗
          </a>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="/#home">Home</a>
          <a href="/#about">About Us</a>
          <a href="/#villas">Our Villas</a>
          <a href="/#booking-form">Reservations</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Roo Heaven Villas. All rights reserved.</p>
        <p>Made with care in Haputale.</p>
      </div>
    </footer>
  )
}

export default Footer
