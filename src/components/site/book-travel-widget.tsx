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
  departureTime: string;
  capacity: number;
  bookedSeats: number;
};

const DEPARTURE_TIMES = timeRange("05:00", "22:00", 60);

export function BookTravelWidget({
  routeId,
  slots,
  unitPrice,
  capacity,
  isLoggedIn,
  customer,
}: {
  routeId: string;
  slots: Slot[];
  unitPrice: number;
  /** Seats per departure, used when staff haven't opened that departure yet. */
  capacity: number;
  isLoggedIn: boolean;
  customer?: { name: string; email: string; phone: string | null };
}) {
  const [date, setDate] = useState(() => firstDate(slots.map((s) => s.date)));
  const [wantedTime, setWantedTime] = useState("");
  const [passengers, setPassengers] = useState(1);

  const onDate = slots.filter((s) => s.date.slice(0, 10) === date);
  const options = buildTimeOptions(
    DEPARTURE_TIMES,
    onDate.map((s) => ({ time: s.departureTime, left: s.capacity - s.bookedSeats })),
  );
  const time = pickTime(date, wantedTime, options);
  const opened = onDate.find((s) => s.departureTime === time);
  const seatsLeft = opened ? opened.capacity - opened.bookedSeats : capacity;
  const pax = Math.min(passengers, Math.max(seatsLeft, 1));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <DateField label="Travel date" value={date} onChange={setDate} />
        <TimeField label="Departure" value={time} onChange={setWantedTime} options={options} date={date} />
      </div>
      <p className="-mt-1 text-xs text-muted">We confirm the exact pickup time and point on WhatsApp.</p>

      <NumberField label="Passengers" value={pax} onChange={setPassengers} max={seatsLeft} />

      <BookingFooter
        isLoggedIn={isLoggedIn}
        customer={customer}
        total={unitPrice * pax}
        disabled={!time || seatsLeft <= 0}
        validate={() => (!date || !time ? "Please pick a date and departure time." : null)}
        buildItems={() => [{ itemType: "TRAVEL", routeId, date, departureTime: time, passengers: pax }]}
      />
    </div>
  );
}
