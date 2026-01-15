import { useState } from "react";
import { supabase } from "../services/supabase";
import "./BookCabin.css";

const AdminResetPassword = () => {
  const [password, setPassword] = useState("");

  const handleUpdate = async () => {
    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Password updated successfully!");
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-form">
        <h2>Reset Password</h2>

        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleUpdate}>Update Password</button>
      </div>
    </div>
  );
};

export default AdminResetPassword;
