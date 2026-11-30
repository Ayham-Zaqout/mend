import Link from "next/link";
import { ArrowRight } from "lucide-react";

import DoctorCard from "@/components/DoctorCard";
import { doctorRecords } from "@/data/doctors";

const topDoctors = doctorRecords.slice(0, 4);

export default function TopDoctors() {
  return (
    <section className="border-y border-border bg-surface" aria-labelledby="top-doctors-heading">
      <div className="container section">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow mb-1.5">Doctors</p>
            <h2 id="top-doctors-heading" className="text-2xl font-extrabold tracking-tight md:text-3xl">
              Doctors you can book
            </h2>
          </div>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
          >
            View all
            <ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topDoctors.map((doctor) => (
            <li key={doctor.id}>
              <DoctorCard doctor={doctor} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
