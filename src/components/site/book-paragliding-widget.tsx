"use client";

import { useState } from "react";
import {
  BookingFooter,
  DateField,
  NumberField,
  TimeField,
  buildTimeOptions,
  firstDate,
  pickTime,
  timeRange,
} from "./booking-fields";

type Slot = {
  id: string;
  date: string;
  startTime: string;
  capacity: number;
  bookedSeats: number;
};

// Tandem flights run from the morning into the early afternoon.
const FLIGHT_TIMES = timeRange("09:00", "15:00", 60);
const DEFAULT_SEATS = 10;

export function BookParaglidingWidget({
  packageId,
  slots,
  pricePerPerson,
  isLoggedIn,
  customer,
}: {
  packageId: string;
  slots: Slot[];
  pricePerPerson: number;
  isLoggedIn: boolean;
  customer?: { name: string; email: string; phone: string | null };
}) {
  const [date, setDate] = useState(() => firstDate(slots.map((s) => s.date)));
  const [wantedTime, setWantedTime] = useState("");
  const [passengers, setPassengers] = useState(1);

  const onDate = slots.filter((s) => s.date.slice(0, 10) === date);
  const options = buildTimeOptions(
    FLIGHT_TIMES,
    onDate.map((s) => ({ time: s.startTime, left: s.capacity - s.bookedSeats })),
  );
  const time = pickTime(date, wantedTime, options);
  const opened = onDate.find((s) => s.startTime === time);
  const seatsLeft = opened ? opened.capacity - opened.bookedSeats : DEFAULT_SEATS;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <DateField value={date} onChange={setDate} />
        <TimeField value={time} onChange={setWantedTime} options={options} date={date} />
      </div>
      <p className="-mt-1 text-xs text-muted">Your pilot confirms the exact takeoff time on WhatsApp.</p>

      <NumberField label="Passengers" value={Math.min(passengers, seatsLeft)} onChange={setPassengers} max={seatsLeft} />

      <BookingFooter
        isLoggedIn={isLoggedIn}
        customer={customer}
        total={pricePerPerson * Math.min(passengers, seatsLeft)}
        disabled={!time}
        validate={() => (!date || !time ? "Please pick a date and time." : null)}
        buildItems={() => [
          { itemType: "PARAGLIDING", packageId, date, startTime: time, passengers: Math.min(passengers, seatsLeft) },
        ]}
      />
    </div>
  );
}
