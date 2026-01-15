export const generateTimeSlots = (
  startHour: number,
  endHour: number,
  duration: number
): string[] => {
  const slots: string[] = []

  for (let hour = startHour; hour + duration <= endHour; hour++) {
    const start = `${hour.toString().padStart(2, "0")}:00`
    const end = `${(hour + duration).toString().padStart(2, "0")}:00`
    slots.push(`${start} - ${end}`)
  }

  return slots
}
