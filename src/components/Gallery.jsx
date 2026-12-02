
import smallBedroom from '../assets/small villa/bedroom.jpg'
import smallGarden from '../assets/small villa/garden.jpg'
import smallLiving from '../assets/small villa/living area.jpg'
import smallView from '../assets/small villa/view.jpg'
import smallBathroom from '../assets/small villa/washroom.jpg'

import largeBathroom from '../assets/large villa/bathroom.jpg'
import largeBedroom from '../assets/large villa/double bed bedroom.jpg'
import largeEntrance from '../assets/large villa/entrance.jpg'
import largeLiving1 from '../assets/large villa/livingroom 1.jpg'
import largeLiving2 from '../assets/large villa/livingroom2.jpg'
import largeLiving3 from '../assets/large villa/livingroom3.jpg'
import largeLiving4 from '../assets/large villa/livingroom4.jpg'
import largeOpenBedroom from '../assets/large villa/open bedroom.jpg'
import largeSwing from '../assets/large villa/swing chair.jpg'
import largeTripleBedroom from '../assets/large villa/triple bed bedroom.jpg'

import viewpoint1 from '../assets/viewpoint/view1.jpg'
import viewpoint2 from '../assets/viewpoint/view2.jpg'
import viewpoint3 from '../assets/viewpoint/viewpoint.jpg'

function Gallery() {
  const smallVillaPhotos = [
    { image: smallBedroom, title: 'Bedroom' },
    { image: smallGarden, title: 'Garden' },
    { image: smallLiving, title: 'Living Area' },
    { image: smallView, title: 'Mountain View' },
    { image: smallBathroom, title: 'Washroom' },
  ]

  const largeVillaPhotos = [
    { image: largeEntrance, title: 'Villa Entrance' },
    { image: largeBedroom, title: 'Double Bed Bedroom' },
    { image: largeTripleBedroom, title: 'Triple Bed Bedroom' },
    { image: largeOpenBedroom, title: 'Open Sleeping Area' },
    { image: largeLiving1, title: 'Living Area' },
    { image: largeLiving2, title: 'Living Space' },
    { image: largeLiving3, title: 'Interior' },
    { image: largeLiving4, title: 'Living Area' },
    { image: largeBathroom, title: 'Bathroom' },
    { image: largeSwing, title: 'Swing Chair' },
  ]

  const viewpointPhotos = [
    { image: viewpoint1, title: 'Viewpoint', crop: true },
    { image: viewpoint2, title: 'Mountain Scenery', crop: true },
    { image: viewpoint3, title: 'Haputale Views', crop: true },
  ]

  function renderPhotos(photos) {
    return (
      <div className="gallery-page-grid">
        {photos.map((photo, index) => (
          <div className="gallery-page-card" key={index}>
            <div className="gallery-page-image">
              <img
                src={photo.image}
                alt={photo.title}
                loading="lazy"
                className={photo.crop ? 'viewpoint-crop' : ''}
              />
            </div>

            <p>{photo.title}</p>
          </div>
        ))}
      </div>
    )
  }

  return (
    <main className="gallery-page">

      {/* Gallery Hero */}
      <section className="gallery-page-hero">
        <p className="eyebrow">A GLIMPSE OF ROO HEAVEN</p>
        <h1>Our Gallery</h1>
        <p>
          Explore our villas, beautiful interiors and
          the natural surroundings of Haputale.
        </p>
      </section>

      {/* Small Villa Gallery */}
      <section className="gallery-category">
        <div className="gallery-category-heading">
          <p className="eyebrow">A COSY PRIVATE ESCAPE</p>
          <h2>Small Villa</h2>
          <p>Take a look inside our cosy two-guest villa.</p>
        </div>

        {renderPhotos(smallVillaPhotos)}
      </section>

      {/* Large Villa Gallery */}
      <section className="gallery-category gallery-category-alt">
        <div className="gallery-category-heading">
          <p className="eyebrow">SPACE FOR FAMILY & FRIENDS</p>
          <h2>Large Villa</h2>
          <p>Discover the spaces and comforts of our large villa.</p>
        </div>

        {renderPhotos(largeVillaPhotos)}
      </section>

      {/* Views and Surroundings */}
      <section className="gallery-category">
        <div className="gallery-category-heading">
          <p className="eyebrow">BEAUTY OF HAPUTALE</p>
          <h2>Views & Surroundings</h2>
          <p>Enjoy the beautiful scenery around Roo Heaven Villas.</p>
        </div>

        {renderPhotos(viewpointPhotos)}
      </section>

    </main>
  )
}

export default Gallery
