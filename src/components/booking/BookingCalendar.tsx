"use client";

import { useMemo } from "react";
import { toLocalDateKey } from "@/lib/booking-availability";

interface BookingCalendarProps {
  month: Date;
  today: Date;
  selectedDate: string;
  onSelect: (date: string) => void;
  onMonthChange: (month: Date) => void;
}

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function BookingCalendar({
  month,
  today,
  selectedDate,
  onSelect,
  onMonthChange,
}: BookingCalendarProps) {
  const days = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [
      ...Array.from({ length: offset }, () => null),
      ...Array.from({ length: count }, (_, index) => index + 1),
    ];
  }, [month]);

  const todayKey = toLocalDateKey(today);
  const previousMonth = new Date(month.getFullYear(), month.getMonth() - 1, 1);
  const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const canGoBack = previousMonth >= currentMonth;

  return (
    <div className="border border-border bg-white p-4 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={!canGoBack}
          onClick={() => onMonthChange(previousMonth)}
          className="flex h-10 w-10 items-center justify-center border border-border text-charcoal disabled:cursor-not-allowed disabled:opacity-35"
        >
          ←
        </button>
        <h3 className="font-serif text-2xl text-charcoal">
          {month.toLocaleDateString("en-AU", { month: "long", year: "numeric" })}
        </h3>
        <button
          type="button"
          aria-label="Next month"
          onClick={() =>
            onMonthChange(new Date(month.getFullYear(), month.getMonth() + 1, 1))
          }
          className="flex h-10 w-10 items-center justify-center border border-border text-charcoal"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {weekdays.map((weekday) => (
          <div
            key={weekday}
            className="py-2 text-center text-[9px] font-semibold uppercase tracking-[0.12em] text-muted"
          >
            {weekday}
          </div>
        ))}
        {days.map((day, index) => {
          if (day === null) return <span key={`blank-${index}`} aria-hidden="true" />;
          const date = new Date(month.getFullYear(), month.getMonth(), day);
          const dateKey = toLocalDateKey(date);
          const past = dateKey < todayKey;
          const selected = dateKey === selectedDate;
          return (
            <button
              key={dateKey}
              type="button"
              disabled={past}
              aria-pressed={selected}
              aria-label={date.toLocaleDateString("en-AU", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
              onClick={() => onSelect(dateKey)}
              className={`aspect-square min-h-9 border text-xs transition-colors sm:min-h-11 ${
                selected
                  ? "border-obsidian bg-obsidian font-semibold text-ivory"
                  : past
                    ? "cursor-not-allowed border-transparent text-muted/40 line-through"
                    : "border-transparent text-charcoal hover:border-gold hover:bg-[#f6f1e8]"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-[9px] leading-5 text-muted">
        Dates shown in your local calendar. Past dates cannot be selected.
      </p>
    </div>
  );
}
