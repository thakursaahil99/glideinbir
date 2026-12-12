"use client";

import { useState } from "react";
import { formatDate } from "@/lib/format";
import { BookingFooter, DateField, NumberField, inputClass, istDate } from "./booking-fields";

type Batch = {
  id: string;
  startDate: string;
  endDate: string;
  maxStudents: number;
  bookedSeats: number;
  instructor: { name: string };
};

const OWN_DATE = "own";
const DEFAULT_SEATS = 10;

export function BookSchoolWidget({
  courseId,
  batches,
  fee,
  isLoggedIn,
  customer,
}: {
  courseId: string;
  batches: Batch[];
  fee: number;
  isLoggedIn: boolean;
  customer?: { name: string; email: string; phone: string | null };
}) {
  const open = batches.filter((b) => b.maxStudents - b.bookedSeats > 0);
  // A scheduled batch if there is one, otherwise the customer's own start date.
  const [choice, setChoice] = useState(open[0]?.id ?? OWN_DATE);
  const [startDate, setStartDate] = useState(() => istDate(7));
  const [students, setStudents] = useState(1);

  const batch = batches.find((b) => b.id === choice);
  const seatsLeft = batch ? batch.maxStudents - batch.bookedSeats : DEFAULT_SEATS;
  const count = Math.min(students, Math.max(seatsLeft, 1));

  return (
    <div className="space-y-4">
      {batches.length > 0 && (
        <label className="block">
          <span className="mono-label text-muted">Batch</span>
          <select value={choice} onChange={(e) => setChoice(e.target.value)} className={inputClass}>
            {batches.map((b) => {
              const left = b.maxStudents - b.bookedSeats;
              return (
                <option key={b.id} value={b.id} disabled={left <= 0}>
                  {formatDate(b.startDate)} – {formatDate(b.endDate)} · {b.instructor.name} ·{" "}
                  {left > 0 ? `${left} seats left` : "Full"}
                </option>
              );
            })}
            <option value={OWN_DATE}>Choose my own start date</option>
          </select>
        </label>
      )}

      {choice === OWN_DATE && (
        <>
          <DateField label="Preferred start date" value={startDate} onChange={setStartDate} />
          <p className="-mt-1 text-xs text-muted">We confirm your batch and instructor on WhatsApp.</p>
        </>
      )}

      <NumberField label="Students" value={count} onChange={setStudents} max={seatsLeft} />

      <BookingFooter
        isLoggedIn={isLoggedIn}
        customer={customer}
        total={fee * count}
        submitLabel="Enroll & Pay"
        loginLabel="Log in to enroll"
        validate={() => (choice === OWN_DATE && !startDate ? "Please pick a start date." : null)}
        buildItems={() => [
          choice === OWN_DATE
            ? { itemType: "SCHOOL", courseId, startDate, students: count }
            : { itemType: "SCHOOL", courseId, batchId: choice, students: count },
        ]}
      />
    </div>
  );
}
