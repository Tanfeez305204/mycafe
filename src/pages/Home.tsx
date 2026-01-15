import "./Home.css"

const Home = () => {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Book Your Private Cafe Cabin</h1>
          <p>
            Perfect space for meetings, study, work or private moments —
            book your cabin in seconds.
          </p>
          <button className="primary-btn">Book a Cabin</button>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps">
        <h2>How It Works</h2>
        <div className="step-grid">
          <div className="step">Choose Cabin</div>
          <div className="step">Select Time Slot</div>
          <div className="step">Confirm Booking</div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Cabin Features</h2>
        <div className="feature-grid">
          <div className="feature-card">🔒 Private & Silent</div>
          <div className="feature-card">📶 High Speed Wi-Fi</div>
          <div className="feature-card">☕ Cafe Service</div>
          <div className="feature-card">❄️ AC Environment</div>
        </div>
      </section>

      {/* 🍽️ FOOD MENU */}
      <section className="menu">
        <h2>Our Food Menu</h2>

        <div className="menu-grid">
          <div className="menu-card">
            <h3>Cappuccino <span>₹120</span></h3>
            <p>Rich espresso with steamed milk and creamy foam.</p>
          </div>

          <div className="menu-card">
            <h3>Cold Coffee <span>₹150</span></h3>
            <p>Chilled coffee blended with milk and ice.</p>
          </div>

          <div className="menu-card">
            <h3>Veg Sandwich <span>₹90</span></h3>
            <p>Fresh veggies with buttered bread, lightly grilled.</p>
          </div>

          <div className="menu-card">
            <h3>Cheese Pasta <span>₹180</span></h3>
            <p>Creamy cheese sauce with perfectly cooked pasta.</p>
          </div>

          <div className="menu-card">
            <h3>French Fries <span>₹80</span></h3>
            <p>Crispy golden fries served hot.</p>
          </div>

          <div className="menu-card">
            <h3>Chocolate Brownie <span>₹110</span></h3>
            <p>Soft chocolate brownie with rich cocoa taste.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to Book Your Cabin?</h2>
        <button className="primary-btn">Check Availability</button>
      </section>

    </div>
  )
}

export default Home
