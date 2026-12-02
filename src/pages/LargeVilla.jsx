
import tripleBedroom from "../assets/large villa/triple bed bedroom.jpg";
import doubleBedroom from "../assets/large villa/double bed bedroom.jpg";
import openBedroom from "../assets/large villa/open bedroom.jpg";
import bathroom from "../assets/large villa/bathroom.jpg";
import entrance from "../assets/large villa/entrance.jpg";
import livingroom1 from "../assets/large villa/livingroom 1.jpg";
import livingroom2 from "../assets/large villa/livingroom2.jpg";
import livingroom3 from "../assets/large villa/livingroom3.jpg";
import livingroom4 from "../assets/large villa/livingroom4.jpg";
import swingChair from "../assets/large villa/swing chair.jpg";

import view1 from "../assets/viewpoint/view1.jpg";
import view2 from "../assets/viewpoint/view2.jpg";
import viewpoint from "../assets/viewpoint/viewpoint.jpg";

const largeVillaWhatsApp = `https://wa.me/94701340039?text=${encodeURIComponent(
  "Hello Roo Heaven Villas! I'm interested in booking the Large Villa for up to 10 guests. Could you please share the availability and rates?"
)}`;

function LargeVilla() {
  const rooms = [
    {
      image: tripleBedroom,
      title: "Bedroom 1",
      description: "A bedroom with a triple bed.",
    },
    {
      image: doubleBedroom,
      title: "Bedroom 2",
      description: "A bedroom with two double beds.",
    },
    {
      image: openBedroom,
      title: "Bedroom 3",
      description: "An open-plan bedroom with two double beds.",
    },
  ];

  const galleryImages = [
    { src: entrance, alt: "Large Villa entrance", title: "Villa Entrance" },
    { src: livingroom1, alt: "Large Villa living area", title: "Living Area" },
    { src: livingroom2, alt: "Large Villa interior", title: "Villa Interior" },
    { src: livingroom3, alt: "Large Villa living space", title: "Living Space" },
    { src: livingroom4, alt: "Large Villa interior", title: "Villa Interior 2" },
    { src: tripleBedroom, alt: "Bedroom with triple bed", title: "Triple Bedroom" },
    { src: doubleBedroom, alt: "Bedroom with double beds", title: "Double Bedroom" },
    { src: openBedroom, alt: "Open sleeping area", title: "Open Bedroom" },
    { src: bathroom, alt: "Large Villa bathroom", title: "Bathroom" },
    { src: swingChair, alt: "Villa swing chair", title: "Swing Chair" },
    {
      src: view1,
      alt: "Mountain view from the viewpoint",
      title: "Mountain View",
      viewpointPhoto: true,
    },
    {
      src: view2,
      alt: "Haputale mountain scenery",
      title: "Haputale Scenery",
      viewpointPhoto: true,
    },
    {
      src: viewpoint,
      alt: "Villa viewpoint seating area",
      title: "Viewpoint",
      viewpointPhoto: true,
    },
  ];

  return (
    <div className="villa-detail-page">

      {/* Hero Section */}
      <section className="detail-hero large-detail-hero">
        <div className="detail-hero-content">
          <p className="eyebrow">ROO HEAVEN VILLAS</p>
          <h1>
            Together in
            <br />
            the Hills.
          </h1>
          <p>
            A three-bedroom private villa for your family
            or group. Book the whole villa—not individual
            bedrooms—in the hills of Haputale.
          </p>
          <a
            href={largeVillaWhatsApp}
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
        <p className="eyebrow">THE LARGE VILLA</p>
        <h2>
          Three bedrooms.
          <br />
          One private villa.
        </h2>
        <p>
          Enjoy a relaxing group getaway in our spacious
          three-bedroom villa. A booking gives your group
          the entire villa, including all bedrooms and the
          shared living spaces. We do not offer rooms
          separately.
        </p>
        <div className="guest-info">
          <span>Up to 10 Guests</span>
          <span>3 Bedrooms</span>
          <span>Haputale, Sri Lanka</span>
        </div>
        <p className="whole-villa-note">
          <strong>Book the whole villa:</strong> all three bedrooms and
          shared spaces are included. Individual rooms are not available.
        </p>
      </section>

      {/* Accommodation */}
      <section className="detail-facilities">
        <div className="section-heading">
          <p className="eyebrow">YOUR ACCOMMODATION</p>
          <h2>Three bedrooms, all yours</h2>
          <p>
            All three bedrooms are included in one private
            villa booking. Bedrooms are not available to book
            individually.
          </p>
        </div>

        <div className="facility-grid">
          {rooms.map((room, index) => (
            <div className="facility-card" key={room.title}>
              <img
                src={room.image}
                alt={room.title}
                style={{
                  width: "100%",
                  height: "230px",
                  objectFit: "cover",
                  display: "block",
                  marginBottom: "22px",
                }}
              />
              <span>0{index + 1}</span>
              <h3>{room.title}</h3>
              <p>{room.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities */}
      <section className="large-facilities">
        <div className="section-heading">
          <p className="eyebrow">COMFORT & CONVENIENCE</p>
          <h2>Villa Facilities</h2>
        </div>

        <div className="facility-grid">
          <div className="facility-card">
            <span>01</span>
            <h3>Separate Kitchen</h3>
            <p>A private kitchen for your convenience during your stay.</p>
          </div>

          <div className="facility-card">
            <span>02</span>
            <h3>Large Bathroom</h3>
            <p>One spacious bathroom available within the villa.</p>
          </div>

          <div className="facility-card">
            <span>03</span>
            <h3>Free Wi-Fi</h3>
            <p>Complimentary Wi-Fi connection for guests.</p>
          </div>

          <div className="facility-card">
            <span>04</span>
            <h3>Shared Viewpoint</h3>
            <p>Enjoy access to the beautiful viewpoint shared by both villas.</p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="garden-section">
        <div>
          <p className="eyebrow">EXPERIENCE HAPUTALE</p>
          <h2>
            A beautiful place
            <br />
            to be together.
          </h2>
          <p>
            Spend quality time with your loved ones,
            enjoy the mountain scenery and create
            unforgettable memories in Haputale.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="detail-gallery">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE THE VILLA</p>
          <h2>Villa Gallery</h2>
          <p>
            Discover the bedrooms, living spaces
            and beautiful surroundings.
          </p>
        </div>

        <div className="large-villa-gallery">
          {galleryImages.map((photo) => (
            <div className="villa-photo" key={photo.title}>
              <img
                src={photo.src}
                alt={photo.alt}
                style={{
                  width: "100%",
                  height: "280px",
                  objectFit: "cover",
                  objectPosition: photo.viewpointPhoto
                    ? "center bottom"
                    : "center",
                  display: "block",
                }}
              />
              <p>{photo.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Booking */}
      <section className="detail-booking" id="large-booking">
        <p className="eyebrow">PLAN YOUR GROUP GETAWAY</p>
        <h2>Bring everyone together.</h2>
        <p>
          Reserve the complete three-bedroom villa for your
          group. Contact us for availability and rates.
        </p>
        <a
          href={largeVillaWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-button"
        >
          Make a Reservation
        </a>
      </section>

    </div>
  );
}

export default LargeVilla;
