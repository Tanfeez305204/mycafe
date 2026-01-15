import { useState } from "react";
import { supabase } from "../services/supabase";
import "./BookCabin.css";

const AdminForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleReset = async () => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/admin-reset",
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Password reset link sent to your email 📧");
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-form">
        <h2>Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter your admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleReset}>Send Reset Link</button>
      </div>
    </div>
  );
};

export default AdminForgotPassword;
