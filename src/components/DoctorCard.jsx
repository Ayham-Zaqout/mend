import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { getTone } from "@/data/specialties";

// The accent colour comes from the doctor's specialty; the border follows it on hover.
export default function DoctorCard({ doctor, priority = false }) {
  const available = doctor.isAvailableToday;
  return (
    <Link
      href={`/appointment/${doctor.id}`}
      className={`tone-${getTone(doctor.specialty)} group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-200 hover:border-(--tone)`}
    >
      <div className="relative aspect-[5/4] bg-(--tone-soft)">
        <Image
          alt={`Portrait of ${doctor.name}`}
          src={doctor.imageUrl}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-top"
        />
        <span className="absolute start-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-foreground">
          <span
            className={`size-1.5 rounded-full ${available ? "bg-success" : "bg-subtle"}`}
            aria-hidden="true"
          />
          {available ? "Available today" : "From tomorrow"}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="truncate text-base font-bold text-foreground">{doctor.name}</p>
        <p className="text-sm font-semibold text-(--tone-ink)">{doctor.specialty}</p>
        <p className="text-[0.8125rem] text-foreground-muted">
          {doctor.degree} · {doctor.experienceText} experience
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-3 text-xs text-subtle">
          <span className="flex min-w-0 items-center gap-1">
            <MapPin size={12} className="shrink-0" aria-hidden="true" />
            <span className="truncate">{doctor.address.line1}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="text-sm font-bold text-foreground">${doctor.consultationFee}</span>
            <ArrowRight
              size={14}
              className="text-(--tone) transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
