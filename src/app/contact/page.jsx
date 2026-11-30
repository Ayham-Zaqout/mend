import ContactForm from "./ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";

import { CONTACT } from "@/data/contact";

export const metadata = {
  title: "Contact",
  description: "Get in touch with the Mend team.",
};

const details = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT.phone,
    href: CONTACT.phoneHref,
    ltr: true,
  },
  { icon: MapPin, label: "Office", value: CONTACT.office },
].filter((detail) => Boolean(detail.value));

export default function ContactPage() {
  return (
    <div className="container py-8 md:py-12">
      <header className="mb-8 max-w-2xl">
        <p className="eyebrow mb-2">Contact</p>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          We&apos;re here to help
        </h1>
        <p className="mt-2 text-foreground-muted">
          Questions about appointments, support, or working with Mend? Send us a
          message.
        </p>
      </header>

      <div
        className={`grid gap-6 ${details.length ? "lg:grid-cols-[1fr_1.3fr]" : "max-w-2xl"}`}
      >
        {details.length > 0 && (
          <ul className="space-y-3 lg:self-start">
            {details.map(({ icon: Icon, label, value, href, ltr }) => {
              const content = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-ink">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-subtle">{label}</span>
                    <span
                      className="block break-words text-sm font-semibold"
                      dir={ltr ? "ltr" : undefined}
                    >
                      {value}
                    </span>
                  </span>
                </>
              );
              const classes =
                "card flex items-center gap-3 p-3.5 transition-colors duration-200 hover:border-accent";
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} className={classes}>
                      {content}
                    </a>
                  ) : (
                    <div className={classes}>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        <ContactForm />
      </div>
    </div>
  );
}
