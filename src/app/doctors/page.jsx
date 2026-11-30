"use client";

import { Suspense, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SearchX } from "lucide-react";

import DoctorCard from "@/components/DoctorCard";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { doctorRecords } from "@/data/doctors";
import { specialties } from "@/data/specialties";

function Chip({ active, tone, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`${tone ? `tone-${tone}` : ""} min-h-9 rounded-full border px-3.5 text-sm font-semibold transition-colors ${
        active
          ? "border-(--tone,var(--primary)) bg-(--tone-soft,var(--primary-soft)) text-(--tone-ink,var(--primary))"
          : "border-border bg-surface text-foreground-muted hover:border-(--tone,var(--border-strong)) hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

function DoctorsContent() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [query, setQuery] = useState("");

  const specialty = specialties.some((s) => s.name === params.get("specialty"))
    ? params.get("specialty")
    : null;
  const todayOnly = params.get("today") === "1";

  const setParam = (key, value) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const doctors = useMemo(() => {
    const term = query.trim().toLowerCase();
    return doctorRecords.filter(
      (d) =>
        (!specialty || d.specialty === specialty) &&
        (!todayOnly || d.isAvailableToday) &&
        (!term || `${d.name} ${d.specialty}`.toLowerCase().includes(term)),
    );
  }, [query, specialty, todayOnly]);

  const hasFilters = Boolean(specialty || todayOnly || query.trim());
  const clearAll = () => {
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  return (
    <div className="container py-8 md:py-10">
      <header className="mb-6 max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Find a doctor</h1>
        <p className="mt-1.5 text-foreground-muted">
          Filter by specialty or name, then choose a time on the doctor&apos;s page.
        </p>
      </header>

      <div className="card mb-6 space-y-3 p-3 sm:p-4">
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute inset-y-0 start-3.5 my-auto text-subtle"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by doctor name or specialty"
            aria-label="Search doctors"
            className="control ps-10"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filters">
          <Chip active={!specialty} onClick={() => setParam("specialty", null)}>
            All
          </Chip>
          {specialties.map((s) => (
            <Chip
              key={s.name}
              tone={s.tone}
              active={specialty === s.name}
              onClick={() => setParam("specialty", specialty === s.name ? null : s.name)}
            >
              {s.name}
            </Chip>
          ))}
          <span className="mx-1 hidden h-5 w-px bg-border sm:block" aria-hidden="true" />
          <Chip tone="emerald" active={todayOnly} onClick={() => setParam("today", todayOnly ? null : "1")}>
            Available today
          </Chip>
        </div>
      </div>

      <p className="mb-4 text-sm font-medium text-foreground-muted" aria-live="polite">
        {doctors.length} {doctors.length === 1 ? "doctor" : "doctors"}
        {specialty && <> in {specialty}</>}
      </p>

      {doctors.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {doctors.map((doctor) => (
            <li key={doctor.id}>
              <DoctorCard doctor={doctor} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="card">
          <EmptyState
            icon={SearchX}
            title="No doctors match"
            description="Try a different name or specialty, or remove a filter."
          >
            {hasFilters && (
              <Button variant="secondary" onClick={clearAll}>
                Clear filters
              </Button>
            )}
          </EmptyState>
        </div>
      )}
    </div>
  );
}

function DoctorsSkeleton() {
  return (
    <div className="container py-8 md:py-10" aria-busy="true">
      <div className="skeleton mb-6 h-10 w-56" />
      <div className="skeleton mb-6 h-28 w-full" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="skeleton h-72" />
        ))}
      </div>
    </div>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<DoctorsSkeleton />}>
      <DoctorsContent />
    </Suspense>
  );
}
