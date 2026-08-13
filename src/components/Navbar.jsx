"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { User, Calendar, LogOut, ChevronDown, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Doctors" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const DUMMY_USER = {
  name: "Sarah Johnson",
  email: "sarah@patient.mend.app",
};

const isActive = (href, pathname) =>
  pathname === href || (href === "/doctors" && pathname.startsWith("/doctors"));

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showAvatarMenu, setShowAvatarMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = showMenu ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [showMenu]);

  useEffect(() => {
    if (!showMenu) return;
    const onKeyDown = (e) => { if (e.key === "Escape") setShowMenu(false); };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [showMenu]);

  const logout = () => {
    setIsLoggedIn(false);
    setShowAvatarMenu(false);
    router.push("/login");
  };

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
        ? "border-b border-border/80 bg-surface-glass backdrop-blur-md shadow-soft"
        : "border-b border-border/60 bg-surface/95"
        }`}
    >
      <div className="container flex h-16 items-center justify-between px-6">
        <Link
          href="/"
          className="flex min-h-10 items-center transition-transform duration-300 hover:scale-[1.02] active:scale-95"
        >
          <span className="text-xl font-extrabold tracking-tight text-primary md:text-2xl">
            Mend<span className="text-accent">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 rounded-lg border border-border/70 bg-surface-muted/70 p-1 text-sm font-semibold md:flex">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`relative inline-flex min-h-9 items-center rounded-md px-3.5 transition-colors duration-300 ${isActive(href, pathname)
                  ? "bg-surface text-primary shadow-sm"
                  : "text-foreground-muted hover:bg-surface/70 hover:text-foreground"
                  }`}
              >
                {label}
                {isActive(href, pathname) && (
                  <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-accent" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {!isLoggedIn ? (
            <Link
              href="/login"
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white shadow-btn transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover sm:px-5"
            >
              Create account
            </Link>
          ) : (
            <div className="relative">
              <button
                type="button"
                className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-border/80 bg-surface-muted py-1.5 pl-1.5 pr-2.5 transition-colors duration-200 hover:bg-border/60"
                onClick={() => setShowAvatarMenu((v) => !v)}
                aria-label="Open profile menu"
              >
                <Image
                  src="/images/profile/profile.png"
                  alt="Profile"
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-md object-cover shadow-sm"
                />
                <span className="hidden max-w-25 truncate text-xs font-bold text-foreground sm:inline">
                  {DUMMY_USER.name}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-foreground-muted transition-transform duration-300 ${showAvatarMenu ? "rotate-180" : ""
                    }`}
                />
              </button>

              {showAvatarMenu && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowAvatarMenu(false)}
                  />

                  <div className="absolute right-0 z-20 mt-2.5 min-w-55 overflow-hidden rounded-lg border border-border bg-surface p-2 shadow-hover">
                    <div className="border-b border-border px-3.5 py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-foreground-muted">
                        Account
                      </p>
                      <p className="mt-0.5 truncate text-sm font-extrabold text-foreground">
                        {DUMMY_USER.name}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] font-semibold text-foreground-muted">
                        {DUMMY_USER.email}
                      </p>
                    </div>

                    <div className="py-1">
                      <Link
                        href="/profile"
                        onClick={() => setShowAvatarMenu(false)}
                        className="flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-foreground-muted transition-colors duration-200 hover:bg-primary-soft hover:text-primary"
                      >
                        <User className="h-4 w-4 text-accent" />
                        My Profile
                      </Link>
                      <Link
                        href="/my-appointment"
                        onClick={() => setShowAvatarMenu(false)}
                        className="flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-foreground-muted transition-colors duration-200 hover:bg-primary-soft hover:text-primary"
                      >
                        <Calendar className="h-4 w-4 text-accent" />
                        My Appointments
                      </Link>
                    </div>

                    <div className="border-t border-border pt-1">
                      <button
                        type="button"
                        className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-semibold text-rose-500 transition-colors duration-200 hover:bg-rose-50"
                        onClick={logout}
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          <button
            className="flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-border bg-surface-muted p-2 text-foreground transition-colors duration-200 hover:bg-border/60 md:hidden"
            onClick={() => setShowMenu(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity duration-300 md:hidden ${showMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none invisible"
          }`}
        onClick={() => setShowMenu(false)}
      />

      <div
        className={`fixed bottom-0 right-0 top-0 z-50 flex w-[min(320px,85vw)] flex-col border-l border-border bg-surface p-5 shadow-hover transition-transform duration-300 ease-in-out md:hidden ${showMenu ? "translate-x-0" : "translate-x-full invisible"
          }`}
      >
        <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
          <span className="text-lg font-extrabold tracking-tight text-primary">
            Mend<span className="text-accent">.</span>
          </span>
          <button
            onClick={() => setShowMenu(false)}
            className="flex min-h-10 min-w-10 items-center justify-center rounded-lg p-2 transition-colors duration-200 hover:bg-surface-muted"
          >
            <X size={20} className="text-foreground-muted" />
          </button>
        </div>

        <ul className="flex flex-col gap-2">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setShowMenu(false)}
                className={`block rounded-lg px-4 py-3 text-base font-bold transition-colors duration-200 ${isActive(href, pathname)
                  ? "bg-primary-soft text-primary"
                  : "text-foreground-muted hover:bg-surface-muted hover:text-foreground"
                  }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {isLoggedIn ? (
          <div className="mt-auto space-y-2 border-t border-border pt-4">
            <Link
              href="/my-appointment"
              onClick={() => setShowMenu(false)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 font-bold text-white transition-colors duration-200 hover:bg-primary-hover"
            >
              <Calendar size={18} />
              My Appointments
            </Link>
            <button
              type="button"
              onClick={() => { logout(); setShowMenu(false); }}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-border text-sm font-bold text-rose-500 transition-colors duration-200 hover:bg-rose-50"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        ) : (
          <div className="mt-auto border-t border-border pt-4">
            <Link
              href="/login"
              onClick={() => setShowMenu(false)}
              className="flex min-h-11 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white transition-colors duration-200 hover:bg-primary-hover"
            >
              Create account
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;