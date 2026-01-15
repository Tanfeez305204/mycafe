import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "../components/layout/Layout"
import Home from "../pages/Home"
import BookCabin from "../pages/BookCabin"
import BookingStatus from "../pages/BookingStatus";
import AdminLogin from "../pages/AdminLogin";
import AdminForgotPassword from "../pages/AdminForgotPassword";
import AdminResetPassword from "../pages/AdminResetPassword";
import ProtectedAdminRoute from "../components/ProtectedAdminRoute";
import AdminDashboard from "../pages/AdminDashboard"

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<BookCabin />} />
          <Route path="/status" element={<BookingStatus />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-forgot" element={<AdminForgotPassword />} />
          <Route path="/admin-reset" element={<AdminResetPassword />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route
  path="/admin"
  element={
    <ProtectedAdminRoute>
      <AdminDashboard />
    </ProtectedAdminRoute>
  }
/>
        </Route>
        
      </Routes>
      
    </BrowserRouter>
  )
}

export default AppRoutes
