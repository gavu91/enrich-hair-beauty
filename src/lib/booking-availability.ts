export type SlotStatus = "available" | "booked" | "expired" | "blocked";

export interface TimeSlot {
  time: string;
  status: SlotStatus;
}

const slotTimes = ["9:00 am", "10:30 am", "12:00 pm", "1:30 pm", "3:00 pm", "4:30 pm"];

export function toLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getDemoTimeSlots(
  dateKey: string,
  staffId: string,
  now: Date,
): TimeSlot[] {
  const [year, month, day] = dateKey.split("-").map(Number);
  const selectedDate = new Date(year, month - 1, day);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const isPastDate = selectedDate < today;
  const isToday = selectedDate.getTime() === today.getTime();
  const staffSeed = Array.from(staffId).reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  );

  return slotTimes.map((time, index) => {
    if (isPastDate) return { time, status: "expired" };

    if (isToday) {
      const [hourText, minuteText] = time.split(":");
      const hour = Number(hourText) + (time.includes("pm") && hourText !== "12" ? 12 : 0);
      const minutes = Number(minuteText.slice(0, 2));
      const slotDate = new Date(year, month - 1, day, hour, minutes);
      if (slotDate <= now) return { time, status: "expired" };
    }

    const seed = day + index + staffSeed;
    if (seed % 11 === 0) return { time, status: "blocked" };
    if (seed % 6 === 0) return { time, status: "booked" };
    return { time, status: "available" };
  });
}
