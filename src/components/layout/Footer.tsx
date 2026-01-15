import "./Footer.css"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-section">
          <h3>Cafe Cabin</h3>
          <p>
            Book private café cabins for meetings, study,
            work and peaceful moments.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/book">Book Cabin</a></li>
            <li><a href="/status">Booking Status</a></li>
            <li><a href="/about">About</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📍 Bagaha-Ramnagar Road behind Block, India</p>
          <p>📞 +91 80840 48167</p>
          <p>✉️ ta2nfeez@gmail.com</p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Cafe Cabin. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
