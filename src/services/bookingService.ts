import { supabase } from "./supabase"

export async function getBookings(date: string) {
  const { data, error } = await supabase
    .from("cabin_bookings")
    .select("*")
    .eq("booking_date", date)

  if (error) {
    console.error("Supabase error:", error)
    return []
  }

  return data
}
