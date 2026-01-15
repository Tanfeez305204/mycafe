import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"

const Layout = () => {
  return (
    <>
      {/* Navbar yahan aayega */}
      <main>
        <Navbar/>
        <Outlet />
      </main>
    </>
  )
}

export default Layout
