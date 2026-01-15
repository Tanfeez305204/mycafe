import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import "./BookCabin.css";

type Booking = {
  id: string;
  cabin_id: string;
  booking_date: string;
  start_time: string;
  end_time: string;
  user_name: string;
  status: string;
};

type FilterType = "upcoming" | "past" | "cancelled";

const AdminDashboard = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<FilterType>("upcoming");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);

    const { data } = await supabase
      .from("cabin_bookings")
      .select("*")
      .order("booking_date", { ascending: false });

    setBookings(data || []);
    setLoading(false);
  };

  const today = new Date().toISOString().split("T")[0];

  const filteredBookings = bookings.filter((b) => {
    if (filter === "cancelled") return b.status === "cancelled";
    if (filter === "past")
      return b.booking_date < today && b.status === "booked";
    return b.booking_date >= today && b.status === "booked";
  });

  return (
    <div className="booking-page">
      {/* LEFT PANEL */}
      <div className="booking-form">
        <h2>Admin Dashboard</h2>

        <p><strong>Total Bookings:</strong> {bookings.length}</p>

        {/* FILTER BUTTONS */}
        <div className="filter-group">
          <button
            className={filter === "upcoming" ? "active" : ""}
            onClick={() => setFilter("upcoming")}
          >
            Upcoming
          </button>

          <button
            className={filter === "past" ? "active" : ""}
            onClick={() => setFilter("past")}
          >
            Past
          </button>

          <button
            className={filter === "cancelled" ? "active" : ""}
            onClick={() => setFilter("cancelled")}
          >
            Cancelled
          </button>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="availability">
        <h2>
          {filter.charAt(0).toUpperCase() + filter.slice(1)} Bookings
        </h2>

        {loading && <p>Loading bookings...</p>}

        {!loading && filteredBookings.length === 0 && (
          <p>No bookings found.</p>
        )}

        {!loading && filteredBookings.length > 0 && (
          <div className="table-wrapper">
            <table className="booking-table">
              <thead>
                <tr>
                  <th>Cabin</th>
                  <th>User</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map((b) => (
                  <tr key={b.id}>
                    <td>{b.cabin_id}</td>
                    <td>{b.user_name}</td>
                    <td>
                      {new Date(b.booking_date).toLocaleDateString("en-IN")}
                    </td>
                    <td>
                      {b.start_time.slice(0, 5)} – {b.end_time.slice(0, 5)}
                    </td>
                    <td className={`status ${b.status}`}>
                      {b.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
