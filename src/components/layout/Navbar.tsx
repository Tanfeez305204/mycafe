import { useState } from "react"
import { Link } from "react-router-dom"
import "./Navbar.css"

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="nav-container">

        <div className="logo">
          CafeCabin
        </div>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/book" onClick={() => setOpen(false)}>Book Cabin</Link>
          <Link to="/status" onClick={() => setOpen(false)}>Booking Status</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          {/* ✅ ADMIN LOGIN */}
          <Link to="/admin-login" onClick={() => setOpen(false)}> Admin Login</Link>
        </nav>

        <div className="menu-btn" onClick={() => setOpen(!open)}>
          ☰
        </div>

      </div>
    </header>
  )
}

export default Navbar
