import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"

const Layout = () => {
  return (
    <>
      {/* Navbar yahan aayega */}
      <main>
        <Navbar/>
        <Outlet />
         <Footer />
      </main>
    </>
  )
}

export default Layout
