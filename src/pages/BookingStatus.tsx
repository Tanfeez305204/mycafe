import { useState } from "react";
import { supabase } from "../services/supabase";
import "./BookCabin.css";

type Booking = {
  id: string;
  cabin_id: string;
  booking_date: string;
  start_time: string;
  end_time: string;
  user_name: string;
};

const BookingStatus = () => {
  const [name, setName] = useState("");
  const [results, setResults] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchStatus = async () => {
    if (!name.trim()) return;

    setHasSearched(true);
    setLoading(true);

    const { data } = await supabase
      .from("cabin_bookings")
      .select("*")
      .ilike("user_name", `%${name}%`)
      .order("booking_date", { ascending: false });

    setResults(data || []);
    setLoading(false);
  };

  return (
    <div className="booking-page">
      {/* LEFT: SEARCH FORM */}
      <div className="booking-form">
        <h2>Check Booking Status</h2>

        <input
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={fetchStatus}>
          Check Status
        </button>
      </div>

      {/* RIGHT: RESULTS */}
      {hasSearched && (
        <div className="availability">
          <h2>Your Bookings</h2>

          {loading && <p>Loading your bookings...</p>}

          {!loading && results.length === 0 && (
            <p>No bookings found for this name.</p>
          )}

          {!loading && results.length > 0 && (
            <div className="cabin-grid">
              {results.map((b) => (
                <div key={b.id} className="booking-card">
                  <div className="booking-header">
                    You have booked <span>Cabin {b.cabin_id}</span>
                  </div>

                  <div className="booking-row">
                    📅 <strong>Date:</strong>{" "}
                    {new Date(b.booking_date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>

                  <div className="booking-row">
                    ⏰ <strong>Time:</strong>{" "}
                    {b.start_time.slice(0, 5)} – {b.end_time.slice(0, 5)}
                  </div>

                  <div className="booking-row">
                    ☕ Please arrive 5 minutes early
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BookingStatus;
