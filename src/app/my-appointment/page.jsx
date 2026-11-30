"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarClock, CalendarX, Clock, Lock, MapPin, Wallet } from "lucide-react";

import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import { useToast } from "@/components/ui/Toast";
import { getTone } from "@/data/specialties";
import { useAppointments } from "@/hooks/useAppointments";
import { useAuth } from "@/hooks/useAuth";
import { useIsClient } from "@/hooks/useIsClient";
import { formatDateLong, formatTime } from "@/lib/slots";
import { appointmentService, isActiveAppointment } from "@/services/appointment-service";

const TABS = [
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past and cancelled" },
];

// Older records only have text labels; newer ones carry startsAt.
function whenOf(item) {
  if (!item.startsAt) return { date: item.dateLabel, time: item.timeLabel, past: false };
  const start = new Date(item.startsAt);
  return { date: formatDateLong(start), time: formatTime(start), past: start < new Date() };
}

function AppointmentCard({ item, onCancel }) {
  const { date, time } = whenOf(item);
  const cancellable = isActiveAppointment(item);
  return (
    <li
      className={`tone-${getTone(item.doctorSpecialty)} card flex flex-col gap-4 p-4 transition-colors duration-200 hover:border-(--tone) sm:flex-row sm:items-start`}
    >
      <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-(--tone-soft)">
        {item.doctorImageUrl && (
          <Image
            src={item.doctorImageUrl}
            alt=""
            fill
            sizes="64px"
            className="object-cover object-top"
          />
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-base font-bold">{item.doctorName}</p>
            <p className="text-sm font-semibold text-(--tone-ink)">{item.doctorSpecialty}</p>
          </div>
          <StatusBadge status={item.status} />
        </div>

        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock size={15} className="text-(--tone-ink)" aria-hidden="true" />
            {date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={15} className="text-(--tone-ink)" aria-hidden="true" />
            {time}
          </span>
        </p>

        <p className="text-sm text-foreground-muted">
          {item.reason}
          {item.notes ? ` — ${item.notes}` : ""}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-2.5 text-xs text-subtle">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {item.doctorAddress && (
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} aria-hidden="true" />
                {item.doctorAddress}
              </span>
            )}
            {typeof item.consultationFee === "number" && (
              <span className="inline-flex items-center gap-1">
                <Wallet size={12} aria-hidden="true" />${item.consultationFee} fee
              </span>
            )}
          </span>
          {cancellable && (
            <Button size="sm" variant="danger" onClick={() => onCancel(item)}>
              Cancel request
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}

function ListSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading appointments">
      {[0, 1, 2].map((i) => (
        <div key={i} className="skeleton h-36 w-full" />
      ))}
    </div>
  );
}

export default function MyAppointmentPage() {
  const pathname = usePathname();
  const toast = useToast();
  const isClient = useIsClient();
  const { status, user } = useAuth();
  const all = useAppointments();
  const [tab, setTab] = useState("upcoming");
  const [target, setTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const mine = useMemo(
    () =>
      user
        ? all
            .filter((a) => a.patientId === user.id)
            .sort((a, b) => (a.startsAt ?? a.createdAt).localeCompare(b.startsAt ?? b.createdAt))
        : [],
    [all, user],
  );

  const upcoming = mine.filter((a) => isActiveAppointment(a) && !whenOf(a).past);
  const past = mine.filter((a) => !upcoming.includes(a)).reverse();
  const visible = tab === "upcoming" ? upcoming : past;

  const confirmCancel = async () => {
    if (!target || cancelling) return;
    setCancelling(true);
    try {
      await appointmentService.cancelAppointment(target.id, user.id);
      toast.success(`Your request with ${target.doctorName} was cancelled.`);
      setTarget(null);
    } catch {
      toast.error("We couldn't cancel this request. It may already have changed.");
      setTarget(null);
    } finally {
      setCancelling(false);
    }
  };

  let body;
  if (!isClient || status === "loading") {
    body = <ListSkeleton />;
  } else if (status !== "authenticated") {
    body = (
      <div className="card">
        <EmptyState
          icon={Lock}
          title={status === "expired" ? "Your session expired" : "Sign in to see your appointments"}
          description="Your requests are linked to your account."
        >
          <Button href={`/login?redirect=${encodeURIComponent(pathname)}`}>Sign in</Button>
        </EmptyState>
      </div>
    );
  } else {
    body = (
      <>
        <div role="tablist" aria-label="Appointments" className="mb-4 inline-flex rounded-xl border border-border bg-surface-muted p-1">
          {TABS.map(({ id, label }) => {
            const count = (id === "upcoming" ? upcoming : past).length;
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(id)}
                className={`min-h-9 rounded-lg px-3.5 text-sm font-semibold transition-colors ${
                  active ? "bg-surface text-foreground shadow-soft" : "text-foreground-muted hover:text-foreground"
                }`}
              >
                {label} <span className="ms-1 text-xs text-subtle">{count}</span>
              </button>
            );
          })}
        </div>

        {visible.length ? (
          <ul className="space-y-3" role="tabpanel">
            {visible.map((item) => (
              <AppointmentCard key={item.id} item={item} onCancel={setTarget} />
            ))}
          </ul>
        ) : (
          <div className="card" role="tabpanel">
            <EmptyState
              icon={tab === "upcoming" ? CalendarClock : CalendarX}
              title={tab === "upcoming" ? "No upcoming appointments" : "Nothing here yet"}
              description={
                tab === "upcoming"
                  ? "Find a doctor and send a request for a time that suits you."
                  : "Completed and cancelled requests will appear here."
              }
            >
              {tab === "upcoming" && <Button href="/doctors">Find a doctor</Button>}
            </EmptyState>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="container max-w-3xl py-8 md:py-10">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">My appointments</h1>
          <p className="mt-1 text-foreground-muted">Requests stay pending until the clinic confirms them.</p>
        </div>
        {status === "authenticated" && (
          <Link href="/doctors" className="text-sm font-semibold text-accent-ink hover:underline">
            Book another
          </Link>
        )}
      </header>

      {body}

      <ConfirmDialog
        open={Boolean(target)}
        title="Cancel this request?"
        description={
          target
            ? `Your request with ${target.doctorName} will be cancelled and the time will be released.`
            : ""
        }
        confirmLabel="Cancel request"
        loading={cancelling}
        onConfirm={confirmCancel}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}
