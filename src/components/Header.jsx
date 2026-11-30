import Image from "next/image";

import Button from "@/components/ui/Button";
import { doctorRecords } from "@/data/doctors";
import { specialties } from "@/data/specialties";

// Counts come from the real data, not marketing numbers.
const availableToday = doctorRecords.filter((d) => d.isAvailableToday).length;
const FACTS = [
  { value: doctorRecords.length, label: "doctors" },
  { value: specialties.length, label: "specialties" },
  { value: availableToday, label: "available today" },
];

export default function Header() {
  return (
    <section className="container mt-4 md:mt-6">
      <div className="relative overflow-hidden rounded-2xl bg-(image:--grad-hero) px-6 pt-8 sm:px-10 md:pt-10 lg:px-12">
        <div className="relative z-10 grid items-end gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 pb-8 md:pb-12">
            <h1 className="text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Book an appointment with the right doctor
            </h1>
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-white/75">
              Choose a specialty, compare doctors, and send your request for a time that suits you.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button href="/doctors" variant="light" size="lg">
                Find a doctor
              </Button>
              <Button href="#specialties" variant="outlineLight" size="lg">
                Browse specialties
              </Button>
            </div>

            <dl className="flex flex-wrap gap-x-7 gap-y-2 pt-1">
              {FACTS.map(({ value, label }) => (
                <div key={label} className="flex items-baseline gap-1.5">
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-xl font-extrabold text-white">{value}</dd>
                  <span className="text-sm text-white/70" aria-hidden="true">
                    {label}
                  </span>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-sm self-end md:max-w-none">
            <Image
              src="/images/header/header_img.png"
              alt="Mend doctors"
              width={560}
              height={560}
              sizes="(max-width: 768px) 80vw, 40vw"
              className="h-auto w-full select-none"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
