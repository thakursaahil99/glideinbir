"use client";

import { useState } from "react";
import { BookingFooter, DateField, NumberField, TimeField, firstDate, timeRange } from "./booking-fields";

type Slot = {
  id: string;
  date: string;
  capacity: number;
  bookedUnits: number;
};

const ACTIVITY_TIMES = timeRange("07:00", "18:00", 60);
const DEFAULT_UNITS = 20;

export function BookAdventureWidget({
  itemId,
  slots,
  unitPrice,
  pricingUnit,
  isLoggedIn,
  customer,
}: {
  itemId: string;
  slots: Slot[];
  unitPrice: number;
  pricingUnit: string;
  isLoggedIn: boolean;
  customer?: { name: string; email: string; phone: string | null };
}) {
  const [date, setDate] = useState(() => firstDate(slots.map((s) => s.date)));
  const [time, setTime] = useState("");
  const [quantity, setQuantity] = useState(1);

  const opened = slots.find((s) => s.date.slice(0, 10) === date);
  const unitsLeft = opened ? opened.capacity - opened.bookedUnits : DEFAULT_UNITS;
  const isGroupPricing = pricingUnit === "PER_GROUP" || pricingUnit === "FIXED";
  const isStay = pricingUnit === "PER_NIGHT";
  const qty = isGroupPricing ? 1 : Math.min(quantity, Math.max(unitsLeft, 1));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <DateField label={isStay ? "Check-in date" : "Date"} value={date} onChange={setDate} />
        <TimeField
          label={isStay ? "Arrival time" : "Preferred time"}
          value={time}
          onChange={setTime}
          options={ACTIVITY_TIMES.map((t) => ({ time: t }))}
          date={date}
          optional
        />
      </div>
      {opened && unitsLeft <= 0 && (
        <p role="alert" className="text-sm text-red-600">
          This date is full — please pick another.
        </p>
      )}

      {!isGroupPricing && (
        <NumberField label={isStay ? "Guests" : "Quantity"} value={qty} onChange={setQuantity} max={unitsLeft} />
      )}

      <BookingFooter
        isLoggedIn={isLoggedIn}
        customer={customer}
        total={unitPrice * qty}
        disabled={unitsLeft <= 0}
        validate={() => (!date ? "Please pick a date." : null)}
        buildItems={() => [
          { itemType: "ADVENTURE", itemId, date, quantity: qty, ...(time ? { preferredTime: time } : {}) },
        ]}
      />
    </div>
  );
}
