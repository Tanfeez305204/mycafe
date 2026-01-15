import "./Home.css"

const Home = () => {
  return (
    <div className="home">

      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-tag">Welcome!</span>
          <h1>We serve the richest coffee<br />in the city!</h1>
          <button className="primary-btn">Order Now</button>
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}
      <section className="categories">
        <div className="cat">☕ Hot Coffee</div>
        <div className="cat">🥤 Cold Coffee</div>
        <div className="cat">🧁 Cup Coffee</div>
        <div className="cat">🍰 Dessert</div>
      </section>

      {/* ================= SPECIAL COFFEE ================= */}
      <section className="product-section">
        <h2>Our Special Coffee</h2>
        <div className="product-grid">
          {[
            ["Lungo Coffee", "₹199"],
            ["Dalgona Coffee", "₹159"],
            ["Iced Coffee", "₹149"],
            ["Filter Coffee", "₹59"],
          ].map(([name, price]) => (
            <div className="product-card" key={name}>
              <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348" />
              <h3>{name}</h3>
              <p>{price}</p>
              <button>Order Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* ================= DESSERT ================= */}
      <section className="product-section">
        <h2>Our Special Dessert</h2>
        <div className="product-grid">
          {[
            ["Gulab Jamun", "₹199"],
            ["Chocolate Tiramisu", "₹250"],
            ["Churros", "₹170"],
            ["Lamingtons", "₹280"],
          ].map(([name, price]) => (
            <div className="product-card" key={name}>
              <img src="https://images.unsplash.com/photo-1601979031925-424e53b6caaa" />
              <h3>{name}</h3>
              <p>{price}</p>
              <button>Order Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* ================= BEANS CTA ================= */}
      <section className="beans">
        <h2>Check out our best coffee beans</h2>
        <button className="primary-btn">Explore Products</button>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="testimonials">
        <h2>Our Happy Customers</h2>
        <div className="testimonial-grid">
          <div className="testimonial">
            ⭐⭐⭐⭐⭐
            <p>Best coffee experience ever. Totally worth it!</p>
            <strong>— Sam Williams</strong>
          </div>
          <div className="testimonial">
            ⭐⭐⭐⭐⭐
            <p>Amazing taste and cozy ambience.</p>
            <strong>— Angela Gonzales</strong>
          </div>
        </div>
      </section>

      {/* ================= NEWSLETTER ================= */}
      <section className="newsletter">
        <h2>Join in and get 15% Off!</h2>
        <div className="newsletter-box">
          <input placeholder="Email address" />
          <button>Subscribe</button>
        </div>
      </section>

    </div>
  )
}

export default Home
