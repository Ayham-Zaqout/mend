"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CalendarCheck, Clock, Info } from "lucide-react";

import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { useAppointments } from "@/hooks/useAppointments";
import { useAuth } from "@/hooks/useAuth";
import { useIsClient } from "@/hooks/useIsClient";
import { useNow } from "@/hooks/useNow";
import { buildDays, dayPart, formatDateLong, formatTime } from "@/lib/slots";
import { appointmentService, isActiveAppointment } from "@/services/appointment-service";

const VISIT_REASONS = [
  "General consultation",
  "Follow-up visit",
  "Prescription review",
  "New symptom assessment",
  "Preventive check-up",
];
const PARTS = ["Morning", "Afternoon", "Evening"];

function SummaryRow({ label, children }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2 text-sm">
      <dt className="shrink-0 text-foreground-muted">{label}</dt>
      <dd className="text-end font-semibold text-foreground">{children}</dd>
    </div>
  );
}

export default function BookingPanel({ doctor, children }) {
  const router = useRouter();
  const params = useSearchParams();
  const toast = useToast();
  const isClient = useIsClient();
  const now = useNow();
  const { status, user } = useAuth();
  const appointments = useAppointments();

  const [slotKey, setSlotKey] = useState(() => params.get("slot"));
  const [chosenDate, setChosenDate] = useState(null);
  const [reason, setReason] = useState(VISIT_REASONS[0]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submitLock = useRef(false);

  // A time is unavailable if this doctor already has an active request for it,
  // or the signed-in patient has another active request at the same time.
  const takenKeys = useMemo(() => {
    const keys = new Set();
    for (const a of appointments) {
      if (!isActiveAppointment(a) || !a.slotKey) continue;
      if (a.doctorId === doctor.id || (user && a.patientId === user.id)) keys.add(a.slotKey);
    }
    return keys;
  }, [appointments, doctor.id, user]);

  const days = useMemo(
    () =>
      isClient
        ? buildDays(now, { includeToday: doctor.isAvailableToday, isTaken: (k) => takenKeys.has(k) })
        : [],
    [isClient, now, doctor.isAvailableToday, takenKeys],
  );

  const selectedSlot = days.flatMap((d) => d.slots).find((s) => s.key === slotKey && !s.taken) ?? null;
  const activeDayKey = chosenDate ?? selectedSlot?.key.slice(0, 10) ?? days.find((d) => d.slots.some((s) => !s.taken))?.key;
  const activeDay = days.find((d) => d.key === activeDayKey) ?? days[0];

  const signedIn = status === "authenticated";
  const selectedLabel = selectedSlot
    ? `${formatDateLong(selectedSlot.startsAt)}, ${formatTime(selectedSlot.startsAt)}`
    : null;

  const submit = async () => {
    if (!selectedSlot || submitLock.current) return;
    if (!signedIn) {
      const back = `/appointment/${doctor.id}?slot=${selectedSlot.key}`;
      router.push(`/login?redirect=${encodeURIComponent(back)}`);
      return;
    }
    submitLock.current = true;
    setSubmitting(true);
    try {
      await appointmentService.bookAppointment({
        doctorId: doctor.id,
        doctorName: doctor.name,
        doctorSpecialty: doctor.specialty,
        doctorImageUrl: doctor.imageUrl,
        doctorAddress: doctor.address.line1,
        consultationFee: doctor.consultationFee,
        patientId: user.id,
        patientName: user.name,
        patientEmail: user.email,
        reason,
        notes: notes.trim(),
        slotKey: selectedSlot.key,
        startsAt: selectedSlot.startsAt.toISOString(),
      });
      toast.success("Request saved on this device. It has not been sent to the clinic.");
      router.push("/my-appointment");
    } catch (error) {
      submitLock.current = false;
      setSubmitting(false);
      if (error.code === "SLOT_TAKEN") {
        setSlotKey(null);
        toast.error("That time was just requested by someone else. Please choose another.");
      } else if (error.code === "PATIENT_BUSY") {
        setSlotKey(null);
        toast.error("You already have an appointment request at that time.");
      } else {
        toast.error("We couldn't send your request. Please try again.");
      }
    }
  };

  const buttonLabel = !selectedSlot
    ? "Choose a time to continue"
    : signedIn
      ? "Save appointment request"
      : "Sign in to save request";

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <div className="min-w-0 space-y-6">
        {children}

        <section className="card space-y-6 p-4 sm:p-6" aria-labelledby="booking-heading">
          <div>
            <h2 id="booking-heading" className="text-xl font-extrabold tracking-tight">
              Choose a date and time
            </h2>
            <p className="mt-1 flex items-start gap-1.5 text-sm text-foreground-muted">
              <Info size={15} className="mt-0.5 shrink-0 text-info-ink" aria-hidden="true" />
              Demo booking: requests are saved only in this browser. The clinic is not contacted.
            </p>
          </div>

          {!isClient ? (
            <div className="space-y-3" aria-busy="true">
              <div className="skeleton h-16 w-full" />
              <div className="skeleton h-40 w-full" />
            </div>
          ) : (
            <>
              <div>
                <p className="mb-2 text-sm font-semibold">Date</p>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-7" role="group" aria-label="Choose a date">
                  {days.map((day) => {
                    const full = day.slots.every((s) => s.taken);
                    const active = activeDay?.key === day.key;
                    const isToday = day.date.toDateString() === now.toDateString();
                    return (
                      <button
                        key={day.key}
                        type="button"
                        disabled={full}
                        aria-pressed={active}
                        onClick={() => setChosenDate(day.key)}
                        className={`flex min-h-16 flex-col items-center justify-center rounded-lg border px-1 py-2 text-center transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                          active
                            ? "border-primary bg-primary text-white"
                            : "border-border bg-surface hover:border-primary"
                        }`}
                      >
                        <span className={`text-xs font-semibold ${active ? "text-white/80" : "text-subtle"}`}>
                          {isToday ? "Today" : day.date.toLocaleDateString([], { weekday: "short" })}
                        </span>
                        <span className="text-sm font-bold">
                          {day.date.toLocaleDateString([], { day: "numeric", month: "short" })}
                        </span>
                        {full && <span className="text-[0.6875rem]">Full</span>}
                      </button>
                    );
                  })}
                </div>
                {!doctor.isAvailableToday && (
                  <p className="mt-2 text-xs text-subtle">{doctor.name} is not taking requests for today.</p>
                )}
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold">Time</p>
                {activeDay ? (
                  <div className="space-y-4">
                    {PARTS.map((part) => {
                      const slots = activeDay.slots.filter((s) => dayPart(s.startsAt) === part);
                      if (!slots.length) return null;
                      return (
                        <div key={part}>
                          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-subtle">{part}</p>
                          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-6">
                            {slots.map((slot) => {
                              const active = selectedSlot?.key === slot.key;
                              return (
                                <button
                                  key={slot.key}
                                  type="button"
                                  disabled={slot.taken}
                                  aria-pressed={active}
                                  aria-label={`${formatTime(slot.startsAt)}${slot.taken ? ", already requested" : ""}`}
                                  onClick={() => setSlotKey(slot.key)}
                                  className={`min-h-10 rounded-lg border px-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-subtle disabled:line-through ${
                                    active
                                      ? "border-accent-ink bg-accent-ink text-white"
                                      : "border-border bg-surface hover:border-accent"
                                  }`}
                                >
                                  {formatTime(slot.startsAt)}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                    {activeDay.slots.some((s) => s.taken) && (
                      <p className="text-xs text-subtle">Crossed-out times already have a request.</p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-foreground-muted">No more times to request this week.</p>
                )}
              </div>
            </>
          )}

          <div className="grid gap-4 border-t border-border pt-5 md:grid-cols-2">
            <Field
              label="Reason for visit"
              as="select"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            >
              {VISIT_REASONS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Field>
            <Field
              label="Notes for the clinic"
              optional
              as="textarea"
              rows={3}
              maxLength={160}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              hint={`${notes.length}/160`}
              placeholder="Symptoms or preferences"
            />
          </div>
        </section>
      </div>

      <aside className="card p-4 sm:p-5 lg:sticky lg:top-20" aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="flex items-center gap-2 text-base font-bold">
          <CalendarCheck size={17} className="text-accent-ink" aria-hidden="true" />
          Your request
        </h2>

        <dl className="mt-2 divide-y divide-border">
          <SummaryRow label="Doctor">{doctor.name}</SummaryRow>
          <SummaryRow label="Location">{doctor.address.line1}</SummaryRow>
          <SummaryRow label="Date">
            {selectedSlot ? formatDateLong(selectedSlot.startsAt) : <span className="font-medium text-subtle">Not chosen</span>}
          </SummaryRow>
          <SummaryRow label="Time">
            {selectedSlot ? formatTime(selectedSlot.startsAt) : <span className="font-medium text-subtle">Not chosen</span>}
          </SummaryRow>
          <SummaryRow label="Visit">{reason}</SummaryRow>
          <SummaryRow label="Fee">${doctor.consultationFee}</SummaryRow>
          <SummaryRow label="Status">
            <span className="inline-flex items-center gap-1 text-warning-ink">
              <Clock size={13} aria-hidden="true" />
              Awaiting confirmation
            </span>
          </SummaryRow>
        </dl>

        <Button
          size="lg"
          className="mt-4 w-full"
          disabled={!selectedSlot}
          loading={submitting}
          onClick={submit}
          aria-describedby={selectedLabel ? "selected-slot" : undefined}
        >
          {buttonLabel}
        </Button>
        {selectedLabel && (
          <p id="selected-slot" className="sr-only">
            Selected {selectedLabel}
          </p>
        )}
        {status === "expired" && (
          <p className="mt-2 text-xs text-warning-ink">Your session expired. Sign in again to send this request.</p>
        )}
        {!signedIn && status !== "expired" && status !== "loading" && (
          <p className="mt-2 text-xs text-subtle">You will be asked to sign in. Your chosen time is kept.</p>
        )}
      </aside>
    </div>
  );
}
