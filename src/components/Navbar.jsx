"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronDown, LogOut, Menu, User, X } from "lucide-react";

import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/hooks/useAuth";
import { authService } from "@/services/auth-service";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Doctors" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const isActive = (href, pathname) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`) ||
    (href === "/doctors" && pathname.startsWith("/appointment"));

const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "M";

function Avatar({ name, size = "size-8" }) {
  return (
    <span
      className={`${size} grid shrink-0 place-items-center rounded-full bg-accent-soft text-xs font-bold text-accent-ink`}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const toast = useToast();
  const { status, user } = useAuth();
  const userMenuRef = useRef(null);

  // Lock page scroll while the mobile drawer is open.
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen && !userMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setUserMenuOpen(false);
    };
    const onPointerDown = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen, userMenuOpen]);

  const logout = () => {
    authService.signOut();
    setUserMenuOpen(false);
    setMenuOpen(false);
    toast.info("You have signed out.");
    router.push("/");
  };

  const close = () => {
    setMenuOpen(false);
    setUserMenuOpen(false);
  };

  const signedIn = status === "authenticated";
  const loginHref = `/login?redirect=${encodeURIComponent(pathname)}`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <nav aria-label="Main" className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-primary" aria-label="Mend home">
          Mend<span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(({ href, label }) => {
            const active = isActive(href, pathname);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-9 items-center rounded-lg px-3.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-primary-soft text-primary"
                      : "text-foreground-muted hover:bg-surface-muted hover:text-foreground"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {status === "loading" ? (
            <span className="skeleton hidden h-10 w-28 sm:block" aria-hidden="true" />
          ) : signedIn ? (
            <div className="relative hidden md:block" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((v) => !v)}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                className="flex min-h-10 items-center gap-2 rounded-lg border border-border bg-surface py-1 ps-1.5 pe-2.5 text-sm font-semibold hover:bg-surface-muted"
              >
                <Avatar name={user.name} />
                <span className="max-w-28 truncate">{user.name.split(" ")[0]}</span>
                <ChevronDown
                  size={14}
                  className={`text-subtle transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {userMenuOpen && (
                <div
                  role="menu"
                  className="absolute end-0 mt-2 w-60 rounded-xl border border-border bg-surface p-1.5 shadow-pop"
                >
                  <div className="border-b border-border px-3 py-2">
                    <p className="truncate text-sm font-bold">{user.name}</p>
                    <p className="truncate text-xs text-subtle">{user.email}</p>
                  </div>
                  <Link
                    role="menuitem"
                    href="/my-appointment"
                    onClick={close}
                    className="mt-1 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium hover:bg-surface-muted"
                  >
                    <Calendar size={16} className="text-accent-ink" aria-hidden="true" />
                    My appointments
                  </Link>
                  <Link
                    role="menuitem"
                    href="/profile"
                    onClick={close}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium hover:bg-surface-muted"
                  >
                    <User size={16} className="text-accent-ink" aria-hidden="true" />
                    My profile
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={logout}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-danger-ink hover:bg-danger-soft"
                  >
                    <LogOut size={16} aria-hidden="true" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Button href={loginHref} size="sm" className="hidden sm:inline-flex md:min-h-10">
              Sign in
            </Button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center rounded-lg border border-border bg-surface text-foreground hover:bg-surface-muted md:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-primary/30 transition-opacity duration-200 md:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-label="Menu"
        inert={!menuOpen}
        className={`fixed inset-y-0 end-0 z-50 flex w-[min(20rem,85vw)] flex-col bg-surface p-4 shadow-pop transition-transform duration-200 md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full rtl:-translate-x-full"
        }`}
      >
        <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
          <span className="text-lg font-extrabold text-primary">
            Mend<span className="text-accent">.</span>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="grid size-10 place-items-center rounded-lg hover:bg-surface-muted"
          >
            <X size={20} />
          </button>
        </div>

        <ul className="flex flex-col gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const active = isActive(href, pathname);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2.5 text-base font-semibold ${
                    active ? "bg-primary-soft text-primary" : "text-foreground-muted hover:bg-surface-muted"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto space-y-2 border-t border-border pt-4">
          {signedIn ? (
            <>
              <div className="mb-3 flex items-center gap-3 px-1">
                <Avatar name={user.name} size="size-10" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{user.name}</p>
                  <p className="truncate text-xs text-subtle">{user.email}</p>
                </div>
              </div>
              <Button href="/my-appointment" onClick={close} className="w-full">
                <Calendar size={16} aria-hidden="true" />
                My appointments
              </Button>
              <Button href="/profile" onClick={close} variant="secondary" className="w-full">
                <User size={16} aria-hidden="true" />
                My profile
              </Button>
              <Button onClick={logout} variant="ghost" className="w-full text-danger-ink">
                <LogOut size={16} aria-hidden="true" />
                Sign out
              </Button>
            </>
          ) : (
            <Button href={loginHref} onClick={close} className="w-full">
              Sign in
            </Button>
          )}
        </div>
      </aside>
    </header>
  );
}
