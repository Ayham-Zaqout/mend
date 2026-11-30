import Link from "next/link";
import { Mail, Phone } from "lucide-react";

import { CONTACT } from "@/data/contact";

const links = [
  { label: "Home", href: "/" },
  { label: "Find a doctor", href: "/doctors" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-border bg-surface">
      <div className="container py-10">
        <div className="grid gap-8 sm:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-w-sm space-y-3">
            <span className="text-xl font-extrabold tracking-tight text-primary">
              Mend<span className="text-accent">.</span>
            </span>
            <p className="text-sm text-foreground-muted">
              Find a doctor by specialty and send an appointment request in a
              few steps.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow mb-3">Explore</p>
            <ul className="space-y-2 text-sm font-medium text-foreground-muted">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-3">Contact</p>
            <ul className="space-y-2 text-sm font-medium text-foreground-muted">
              {CONTACT.email && (
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex items-center gap-2 break-all hover:text-accent-ink"
                  >
                    <Mail size={14} aria-hidden="true" />
                    {CONTACT.email}
                  </a>
                </li>
              )}
              {CONTACT.phone && (
                <li>
                  <a
                    href={CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 hover:text-accent-ink"
                    dir="ltr"
                  >
                    <Phone size={14} aria-hidden="true" />
                    {CONTACT.phone}
                  </a>
                </li>
              )}
              {!CONTACT.email && !CONTACT.phone && (
                <li>
                  <Link href="/contact" className="hover:text-accent-ink">
                    Contact options
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        <p className="mt-8 border-t border-border pt-5 text-xs text-subtle">
          © {new Date().getFullYear()} Mend. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
