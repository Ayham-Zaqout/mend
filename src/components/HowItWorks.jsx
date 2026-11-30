import { CalendarCheck, ListChecks, Search } from "lucide-react";

const steps = [
  {
    icon: Search,
    tone: "tone-blue",
    title: "Choose a doctor",
    text: "Filter by specialty and compare experience, location and fee.",
  },
  {
    icon: CalendarCheck,
    tone: "tone-teal",
    title: "Request a time",
    text: "Pick a date and time. The clinic reviews and confirms your request.",
  },
  {
    icon: ListChecks,
    tone: "tone-violet",
    title: "Track it",
    text: "See the status of every request, or cancel it, in My appointments.",
  },
];

export default function HowItWorks() {
  return (
    <section className="container section" aria-labelledby="how-heading">
      <div className="mb-6">
        <p className="eyebrow mb-1.5">How it works</p>
        <h2 id="how-heading" className="text-2xl font-extrabold tracking-tight md:text-3xl">
          Three steps to your visit
        </h2>
      </div>

      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map(({ icon: Icon, tone, title, text }, index) => (
          <li
            key={title}
            className={`${tone} rounded-xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-(--tone)`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-lg bg-(--tone-soft) text-(--tone-ink)">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="text-xs font-bold text-subtle">Step {index + 1}</span>
            </div>
            <h3 className="text-base font-bold">{title}</h3>
            <p className="mt-1 text-sm text-foreground-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
