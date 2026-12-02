
function LocationMap() {
  return (
    <section className="location-section" id="location">
      <div className="location-container">

        <div className="location-heading">
          <p className="eyebrow">FIND YOUR WAY TO US</p>
          <h2>Our Location</h2>
          <p>
            Discover Roo Heaven Villas, nestled in the beautiful hills
            of Haputale, Sri Lanka.
          </p>
        </div>

        <div className="location-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.971327935006!2d80.9628808!3d6.773344100000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae47100336ca8c3%3A0xb85058a073cb270e!2sRoo%20Heaven%20Villas%20Haputhale!5e0!3m2!1sen!2slk!4v1796142389294!5m2!1sen!2slk"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Roo Heaven Villas location map"
          />
        </div>

        <a
          href="https://maps.app.goo.gl/GmBsNPYi3XUGmmHd9"
          target="_blank"
          rel="noopener noreferrer"
          className="map-link"
        >
          Get Directions ↗
        </a>

      </div>
    </section>
  )
}

export default LocationMap
