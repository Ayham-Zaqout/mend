import Image from "next/image";

import Button from "@/components/ui/Button";
import { VALUE_CARDS } from "@/data/about";

export const metadata = {
  title: "About",
  description: "How Mend helps patients find doctors and request appointments.",
};

export default function AboutPage() {
  return (
    <div className="container space-y-12 py-8 md:space-y-16 md:py-12">
      <header className="max-w-2xl">
        <p className="eyebrow mb-2">About Mend</p>
        <h1 className="text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
          A simpler way to connect with care
        </h1>
        <p className="mt-3 text-foreground-muted md:text-lg">
          Mend helps patients find a doctor, compare specialties, and request an appointment without phone calls.
        </p>
      </header>

      <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12" aria-labelledby="vision-heading">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-muted">
          <Image
            src="/images/about/about.jpg"
            alt="A care professional at work"
            fill
            sizes="(max-width: 1024px) 100vw, 540px"
            className="object-cover object-top"
          />
        </div>

        <div className="space-y-4">
          <h2 id="vision-heading" className="text-2xl font-extrabold tracking-tight">
            Healthcare that puts patients first
          </h2>
          <p className="text-foreground-muted">
            We are building a booking experience where patients stay in control: choose who to see, request a time,
            and follow the status of every request.
          </p>
          <p className="text-foreground-muted">
            The platform is designed to stay easy for patients and easy to extend for clinics and care teams.
          </p>
        </div>
      </section>

      <section aria-labelledby="values-heading">
        <h2 id="values-heading" className="mb-5 text-2xl font-extrabold tracking-tight">
          What we focus on
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {VALUE_CARDS.map(({ title, description, tone }) => (
            <li
              key={title}
              className={`tone-${tone} rounded-xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-(--tone)`}
            >
              <span className="mb-3 block h-1 w-8 rounded-full bg-(--tone)" aria-hidden="true" />
              <h3 className="text-base font-bold">{title}</h3>
              <p className="mt-1 text-sm text-foreground-muted">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <p className="text-lg font-bold">Ready to find your doctor?</p>
        <Button href="/doctors">Browse doctors</Button>
      </div>
    </div>
  );
}
