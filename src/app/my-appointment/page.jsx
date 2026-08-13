"use client";

import { useMemo, useState } from "react";
import { Calendar, CalendarCheck, CheckCircle, ChevronRight, Clock, CreditCard, Hourglass, X, XCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import { sampleAppointments } from "@/data/appointments";

const STAT_TONE_CLASSES = {
    primary: "bg-primary-soft text-primary",
    warning: "bg-amber-50 text-amber-600",
    success: "bg-emerald-50 text-emerald-600",
    danger: "bg-rose-50 text-rose-600",
};

function StatCard({ label, value, meta, icon, tone }) {
    return (
        <div className="rounded-xl border border-border bg-surface p-5 shadow-soft">
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${STAT_TONE_CLASSES[tone] || STAT_TONE_CLASSES.primary}`}>
                {icon}
            </div>
            <p className="text-2xl font-extrabold tracking-tight text-foreground">{value}</p>
            <p className="mt-1 text-sm font-semibold text-foreground-muted">{label}</p>
            <p className="mt-0.5 text-xs font-medium text-text-subtle">{meta}</p>
        </div>
    );
}

const STATUS_CLASSES = {
    confirmed: "border-emerald-200 bg-emerald-50 text-emerald-700",
    pending: "border-amber-200 bg-amber-50 text-amber-700",
    cancelled: "border-rose-200 bg-rose-50 text-rose-700",
    completed: "border-slate-200 bg-slate-100 text-slate-600",
};

function StatusBadge({ status }) {
    const classes = STATUS_CLASSES[status] || "border-accent/20 bg-accent-soft text-accent";
    return (
        <span className={`inline-block shrink-0 rounded-md border px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${classes}`}>
            {status.replace(/_/g, " ")}
        </span>
    );
}

function EmptyState({ title, description }) {
    return (
        <div className="flex min-h-60 flex-col items-center justify-center gap-2 p-10 text-center">
            <p className="text-lg font-bold text-foreground">{title}</p>
            <p className="max-w-sm text-sm text-foreground-muted">{description}</p>
        </div>
    );
}

export default function MyAppointmentPage() {
    const [appointments, setAppointments] = useState(sampleAppointments);

    const stats = useMemo(() => {
        const upcomingCount = appointments.filter((item) =>
            ["pending", "confirmed", "checked_in", "in_consultation"].includes(item.status)
        ).length;
        const completedCount = appointments.filter((item) => item.status === "completed").length;
        const cancelledCount = appointments.filter((item) => item.status === "cancelled").length;

        return [
            {
                label: "Total appointments",
                value: String(appointments.length),
                meta: "All bookings",
                icon: <CalendarCheck size={20} />,
                tone: "primary",
            },
            {
                label: "Upcoming",
                value: String(upcomingCount),
                meta: "Pending or confirmed",
                icon: <Hourglass size={20} />,
                tone: upcomingCount ? "warning" : "primary",
            },
            {
                label: "Completed",
                value: String(completedCount),
                meta: "Finished visits",
                icon: <CheckCircle size={20} />,
                tone: "success",
            },
            {
                label: "Cancelled",
                value: String(cancelledCount),
                meta: "Removed bookings",
                icon: <XCircle size={20} />,
                tone: cancelledCount ? "danger" : "primary",
            },
        ];
    }, [appointments]);

    const cancelAppointment = (id) => {
        setAppointments((current) =>
            current.map((item) => (item.id === id ? { ...item, status: "cancelled" } : item))
        );
    };

    return (
        <div className="container max-w-5xl px-6 pb-14">
            <div className="space-y-8 pt-10">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <StatCard
                            key={stat.label}
                            label={stat.label}
                            value={stat.value}
                            meta={stat.meta}
                            icon={stat.icon}
                            tone={stat.tone}
                        />
                    ))}
                </div>

                {appointments.length ? (
                    <div className="space-y-4">
                        {appointments.map((item) => (
                            <div
                                key={item.id}
                                className="relative flex flex-col gap-6 overflow-hidden rounded-xl border border-border bg-surface p-6 shadow-card transition-all duration-300 md:flex-row"
                            >
                                <div className="absolute bottom-0 left-0 top-0 w-1 bg-(image:--grad-accent)" />

                                <div className="relative h-24 w-24 shrink-0 self-start overflow-hidden rounded-xl border border-border bg-primary-soft">
                                    {item.doctorImageUrl ? (
                                        <Image
                                            src={item.doctorImageUrl}
                                            alt={item.doctorName}
                                            width={96}
                                            height={96}
                                            className="h-full w-full object-cover object-top"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-lg font-bold text-accent">
                                            {item.doctorName?.charAt(0)}
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 space-y-3.5">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div className="space-y-1">
                                            <h3 className="text-lg font-bold text-foreground">{item.doctorName}</h3>
                                            <span className="inline-block rounded-md bg-primary-dim px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-primary">
                                                {item.doctorSpecialty ?? "Specialist"}
                                            </span>
                                        </div>
                                        <StatusBadge status={item.status} />
                                    </div>

                                    <p className="text-sm font-medium text-foreground-muted">{item.reason}</p>

                                    <div className="inline-flex flex-wrap items-center gap-4 rounded-xl border border-border bg-surface-muted px-4 py-3 text-sm font-semibold text-foreground">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar size={15} className="text-accent" />
                                            {item.dateLabel}
                                        </span>
                                        <span className="hidden h-1.5 w-1.5 rounded-full bg-border-strong sm:inline-block" />
                                        <span className="flex items-center gap-1.5">
                                            <Clock size={15} className="text-accent" />
                                            {item.timeLabel}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex min-w-37 flex-row items-end justify-end gap-3 border-t border-border pt-4 md:flex-col md:border-l md:border-t-0 md:pl-6 md:pt-0">
                                    <span
                                        className={`flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-xs font-bold text-foreground ${item.status === "confirmed" ? "" : "opacity-70"
                                            }`}
                                    >
                                        <CreditCard size={14} />
                                        {item.status === "confirmed" ? "Pay at clinic" : "Awaiting confirmation"}
                                    </span>

                                    {!["cancelled", "completed"].includes(item.status) ? (
                                        <button
                                            type="button"
                                            onClick={() => cancelAppointment(item.id)}
                                            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/5 px-4 py-2.5 text-xs font-bold text-rose-600 transition-colors duration-200"
                                        >
                                            <X size={14} />
                                            Cancel
                                        </button>
                                    ) : null}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="app-card">
                        <EmptyState
                            title="No appointments yet"
                            description="Book a visit with a verified Mend specialist to get started."
                        />
                    </div>
                )}

                <div className="pt-2 text-center">
                    <Link href="/doctors" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors duration-200 hover:underline">
                        Book a new appointment
                        <ChevronRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
}