import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { doctorRecords } from "@/data/doctors";
import { specialties } from "@/data/specialties";

export default function SpecialityMenu() {
  return (
    <section className="container section" id="specialties" aria-labelledby="specialties-heading">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow mb-1.5">Specialties</p>
          <h2 id="specialties-heading" className="text-2xl font-extrabold tracking-tight md:text-3xl">
            Find care by specialty
          </h2>
        </div>
        <Link
          href="/doctors"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
        >
          All doctors
          <ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {specialties.map((item) => {
          const count = doctorRecords.filter((d) => d.specialty === item.name).length;
          return (
            <li key={item.name}>
              <Link
                href={`/doctors?specialty=${encodeURIComponent(item.name)}`}
                className={`tone-${item.tone} flex h-full flex-col items-center gap-3 rounded-xl border border-border bg-surface px-3 py-5 text-center transition-colors duration-200 hover:border-(--tone)`}
              >
                <span className="grid size-14 place-items-center rounded-xl bg-(--tone-soft)">
                  <Image alt="" src={item.iconUrl} width={64} height={64} className="size-9 object-contain" />
                </span>
                <span className="text-sm font-bold leading-snug text-foreground">{item.name}</span>
                <span className="mt-auto text-xs text-subtle">
                  {count} {count === 1 ? "doctor" : "doctors"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
