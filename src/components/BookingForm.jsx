
import { useState } from 'react'

function BookingForm() {
  const [name, setName] = useState('')
  const [country, setCountry] = useState('')
  const [villa, setVilla] = useState('Small Villa')
  const [guests, setGuests] = useState('2')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')

  const today = new Date()
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-')

  const maxGuests = {
    'Small Villa': 2,
    'Large Villa': 10,
    'Both Villas': 12
  }[villa]

  function handleVillaChange(event) {
    const selectedVilla = event.target.value
    const selectedMaxGuests = {
      'Small Villa': 2,
      'Large Villa': 10,
      'Both Villas': 12
    }[selectedVilla]
    setVilla(selectedVilla)
    setGuests(String(Math.min(Number(guests), selectedMaxGuests)))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (Number(guests) < 1 || Number(guests) > maxGuests) {
      alert(`Please enter between 1 and ${maxGuests} guests.`)
      return
    }

    if (checkOut <= checkIn) {
      alert('Check-out date must be after check-in date.')
      return
    }

    const message = `
Hello Roo Heaven Villas!

I would like to make a booking inquiry.

Name: ${name}
Country: ${country}
Villa: ${villa}
${villa === 'Large Villa' ? 'Booking type: Entire three-bedroom villa (not individual rooms)\n' : ''}
${villa === 'Both Villas' ? 'Booking type: Both villas booked together\n' : ''}
Number of guests: ${guests}
Check-in date: ${checkIn}
Check-out date: ${checkOut}

Please share the availability and rates. Thank you!
    `

    const whatsappURL = `https://wa.me/94701340039?text=${encodeURIComponent(message)}`

    window.open(whatsappURL, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="booking-form-section" id="booking-form">
      <div className="booking-form-container">

        <div className="booking-form-heading">
          <p className="eyebrow">PLAN YOUR ESCAPE</p>
          <h2>Let's Plan Your Stay.</h2>
          <p>
            Share your booking details with us.
            We'll get back to you through WhatsApp.
          </p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="guest-name">Your Name</label>
            <input
              id="guest-name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="country">Country</label>
            <input
              id="country"
              type="text"
              placeholder="Enter your country"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="villa">Choose Your Villa</label>
            <select
              id="villa"
              value={villa}
              onChange={handleVillaChange}
            >
              <option value="Small Villa">Small Villa</option>
              <option value="Large Villa">Large Villa — 3 bedrooms, whole villa</option>
              <option value="Both Villas">Both Villas — booked together</option>
            </select>
            {villa === 'Large Villa' && (
              <small>The entire villa is booked together; individual rooms are not available.</small>
            )}
            {villa === 'Both Villas' && (
              <small>Both complete villas are included in this inquiry.</small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="guests">Number of Guests</label>
            <input
              id="guests"
              type="number"
              min="1"
              max={maxGuests}
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
              required
            />
            <small>Maximum {maxGuests} guests</small>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="check-in">Check-in Date</label>
              <input
                id="check-in"
                type="date"
                min={todayString}
                value={checkIn}
                onChange={(event) => {
                  const newDate = event.target.value
                  setCheckIn(newDate)

                  if (checkOut && checkOut <= newDate) {
                    setCheckOut('')
                  }
                }}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="check-out">Check-out Date</label>
              <input
                id="check-out"
                type="date"
                min={checkIn || todayString}
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="primary-button">
            Send Booking Inquiry ↗
          </button>

          <p className="form-note">
            Your inquiry will be sent directly to our WhatsApp.
          </p>

        </form>
      </div>
    </section>
  )
}

export default BookingForm
