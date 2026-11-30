import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight, MapPin, Stethoscope, Wallet } from "lucide-react";

import DoctorCard from "@/components/DoctorCard";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { getDoctorById, getRelatedDoctors } from "@/data/doctors";
import { getTone } from "@/data/specialties";
import BookingPanel from "./BookingPanel";

export async function generateMetadata({ params }) {
  const { doctorId } = await params;
  const doctor = getDoctorById(doctorId);
  return {
    title: doctor ? doctor.name : "Doctor not found",
    description: doctor
      ? `Request an appointment with ${doctor.name}, ${doctor.specialty}.`
      : "This doctor profile could not be found.",
  };
}

function Fact({ icon: Icon, label, children, className = "" }) {
  return (
    <div className={`flex items-start gap-2.5 ${className}`}>
      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-(--tone-soft) text-(--tone-ink)">
        <Icon size={15} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-subtle">{label}</dt>
        <dd className="text-sm font-semibold text-foreground">{children}</dd>
      </div>
    </div>
  );
}

export default async function AppointmentPage({ params }) {
  const { doctorId } = await params;
  const doctor = getDoctorById(doctorId);

  if (!doctor) {
    return (
      <div className="container py-16">
        <div className="card mx-auto max-w-lg">
          <EmptyState
            icon={Stethoscope}
            title="Doctor not found"
            description="This profile doesn't exist or is no longer listed."
          >
            <Button href="/doctors">Browse doctors</Button>
          </EmptyState>
        </div>
      </div>
    );
  }

  const related = getRelatedDoctors(doctor, 3);

  return (
    <div className="container space-y-8 py-6 md:py-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-foreground-muted">
        <Link href="/doctors" className="hover:text-accent-ink hover:underline">
          Doctors
        </Link>
        <ChevronRight size={14} className="rtl:rotate-180" aria-hidden="true" />
        <span aria-current="page" className="font-semibold text-foreground">
          {doctor.name}
        </span>
      </nav>

      <Suspense fallback={<div className="skeleton h-96 w-full" aria-busy="true" />}>
        <BookingPanel doctor={doctor}>
          <section className={`tone-${getTone(doctor.specialty)} card overflow-hidden`}>
            <div className="grid sm:grid-cols-[200px_1fr]">
              <div className="relative aspect-[16/9] bg-(--tone-soft) sm:aspect-auto sm:min-h-52">
                <Image
                  src={doctor.imageUrl}
                  alt={`Portrait of ${doctor.name}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 200px"
                  className="object-cover object-top"
                />
              </div>

              <div className="space-y-4 p-4 sm:p-5">
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight">{doctor.name}</h1>
                  <p className="mt-0.5 text-sm font-semibold text-(--tone-ink)">
                    {doctor.specialty} · {doctor.degree}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-foreground-muted">{doctor.about}</p>

                <dl className="grid gap-3 sm:grid-cols-2">
                  <Fact icon={Stethoscope} label="Experience">
                    {doctor.experienceText}
                  </Fact>
                  <Fact icon={Wallet} label="Consultation fee">
                    ${doctor.consultationFee}
                  </Fact>
                  <Fact icon={MapPin} label="Location" className="sm:col-span-2">
                    {doctor.address.line1}, {doctor.address.line2}
                  </Fact>
                </dl>
              </div>
            </div>
          </section>
        </BookingPanel>
      </Suspense>

      {related.length > 0 && (
        <section aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-4 text-xl font-extrabold tracking-tight">
            Other doctors
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <DoctorCard doctor={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
