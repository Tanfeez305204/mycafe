import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { generateTimeSlots } from "../utils/timeUtils";
import "./BookCabin.css";

const cabins = Array.from({ length: 15 }, (_, i) => `C${i + 1}`);

const BookCabin = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [date, setDate] = useState("");
  const [duration, setDuration] = useState<number | "">("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedCabin, setSelectedCabin] = useState<string | null>(null);

  const [bookedCabins, setBookedCabins] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  /* ---------------- TIME SLOTS ---------------- */
  const timeSlots =
    duration !== ""
      ? generateTimeSlots(9, 22, Number(duration)) // 9 AM – 10 PM
      : [];

  const [startTime, endTime] = selectedSlot
    ? selectedSlot.split(" - ")
    : ["", ""];

  /* ---------------- FETCH AVAILABILITY ---------------- */
  useEffect(() => {
    if (!date || !selectedSlot) return;

    const fetchBookedCabins = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("cabin_bookings")
        .select("cabin_id, start_time, end_time")
        .eq("booking_date", date);

      if (!error && data) {
        const blocked = data
          .filter(
            (b) => startTime < b.end_time && endTime > b.start_time
          )
          .map((b) => b.cabin_id);

        setBookedCabins(blocked);
      } else {
        setBookedCabins([]);
      }

      setLoading(false);
    };

    fetchBookedCabins();
  }, [date, selectedSlot]);

  /* ---------------- BOOK CABIN ---------------- */
  const handleBooking = async () => {
    if (!name || !phone || !date || !selectedSlot || !selectedCabin) {
      alert("Please fill all details");
      return;
    }

    const { error } = await supabase.rpc("book_cabin", {
      p_cabin_id: selectedCabin,
      p_date: date,
      p_start: startTime,
      p_end: endTime,
      p_user: name,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Booking Confirmed 🎉");
      setSelectedCabin(null);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="booking-page">
      {/* FORM */}
      <div className="booking-form">
        <h2>Book Your Cabin</h2>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {/* DATE */}
        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setSelectedSlot("");
            setSelectedCabin(null);
          }}
        />

        {/* DURATION */}
        <select
          value={duration}
          onChange={(e) => {
            setDuration(e.target.value ? Number(e.target.value) : "");
            setSelectedSlot("");
            setSelectedCabin(null);
          }}
        >
          <option value="">Select Duration</option>
          <option value="1">1 Hour</option>
          <option value="3">3 Hours</option>
          <option value="6">6 Hours</option>
        </select>

        {/* TIME SLOT */}
        <select
          value={selectedSlot}
          onChange={(e) => {
            setSelectedSlot(e.target.value);
            setSelectedCabin(null);
          }}
          disabled={!date || !duration}
        >
          <option value="">
            {!date
              ? "Select Date First"
              : !duration
              ? "Select Duration First"
              : "Select Time Slot"}
          </option>

          {timeSlots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>

        <button
          disabled={!date || !duration || !selectedSlot || !selectedCabin}
          onClick={handleBooking}
        >
          Pay & Book
        </button>
      </div>

      {/* AVAILABILITY */}
      {date && duration && selectedSlot && (
        <div className="availability">
          <h2>Available Cabins</h2>

          {loading && <p>Checking availability...</p>}

          {!loading && (
            <div className="cabin-grid">
              {cabins.map((cabin) => {
                const isBooked = bookedCabins.includes(cabin);

                return (
                  <div
                    key={cabin}
                    className={`cabin ${
                      isBooked ? "booked" : ""
                    } ${selectedCabin === cabin ? "selected" : ""}`}
                    onClick={() =>
                      !isBooked && setSelectedCabin(cabin)
                    }
                  >
                    {cabin}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BookCabin;
