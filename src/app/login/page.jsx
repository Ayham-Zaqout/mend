"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff, HeartPulse, Lock, Mail, ShieldCheck, User } from "lucide-react";

import { BENEFITS } from "@/data/login";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [state, setState] = useState("Login");

    return (
        <main className="px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
            <div className="container grid min-h-[calc(100vh-8rem)] max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <section className="max-w-2xl space-y-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-accent shadow-soft">
                        <HeartPulse className="h-4 w-4" />
                        Mend Access
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
                            {state === "Login"
                                ? "Sign in to manage healthcare with clarity."
                                : "Create an account to start your journey."}
                        </h1>
                        <p className="max-w-xl text-base font-medium leading-7 text-foreground-muted">
                            Access appointments, patient updates, and clinic activity through
                            a secure Mend session.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                        {BENEFITS.map(({ label, icon: Icon }) => (
                            <div
                                key={label}
                                className="rounded-lg border border-border bg-surface p-4 shadow-soft"
                            >
                                <Icon className="mb-3 h-5 w-5 text-accent" />
                                <p className="text-sm font-bold leading-snug text-foreground">
                                    {label}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section
                    className="w-full overflow-hidden rounded-xl border border-border bg-surface shadow-card lg:ml-auto lg:max-w-md"
                    aria-labelledby="login-heading"
                >
                    <div className="h-1.5 w-full bg-(image:--grad-accent)" />

                    <div className="space-y-6 p-6 sm:p-8">
                        <div className="space-y-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-dim text-primary">
                                <ShieldCheck className="h-6 w-6" strokeWidth={2} />
                            </div>

                            <div className="space-y-1">
                                <h2 id="login-heading" className="text-2xl font-extrabold text-foreground">
                                    {state === "Login" ? "Welcome back" : "Create Account"}
                                </h2>
                                <p className="text-sm font-medium text-foreground-muted">
                                    {state === "Login"
                                        ? "Use your Mend email and password to continue."
                                        : "Fill in the details to register a new profile."}
                                </p>
                            </div>
                        </div>

                        <form className="space-y-4">
                            {state === "Sign Up" && (
                                <div className="space-y-1.5">
                                    <label className="label-caps block" htmlFor="name">
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted" />
                                        <input
                                            id="name"
                                            type="text"
                                            placeholder="John Smith"
                                            className="input-premium pl-11"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <label className="label-caps block" htmlFor="email">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted" />
                                    <input
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="name@clinic.com"
                                        className="input-premium pl-11"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="label-caps block" htmlFor="password">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted" />
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        className="input-premium pl-11 pr-12"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((v) => !v)}
                                        className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-foreground-muted transition-colors hover:bg-surface-muted hover:text-foreground"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>

                            {state === "Sign Up" && (
                                <div className="space-y-1.5">
                                    <label className="label-caps block" htmlFor="confirmPassword">
                                        Confirm Password
                                    </label>
                                    <div className="relative">
                                        <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted" />
                                        <input
                                            id="confirmPassword"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Re-enter your password"
                                            className="input-premium pl-11"
                                        />
                                    </div>
                                </div>
                            )}

                            <button
                                type="button"
                                className="btn-premium btn-premium-primary mt-2 w-full gap-2.5 transition-transform duration-200 hover:-translate-y-0.5"
                            >
                                {state === "Login" ? "Sign in" : "Create account"}
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </form>

                        <p className="text-center text-sm font-medium text-foreground-muted">
                            {state === "Login" ? (
                                <>
                                    New to Mend?{" "}
                                    <button
                                        type="button"
                                        onClick={() => setState("Sign Up")}
                                        className="font-semibold text-primary hover:underline"
                                    >
                                        Create an account
                                    </button>
                                </>
                            ) : (
                                <>
                                    Already have an account?{" "}
                                    <button
                                        type="button"
                                        onClick={() => setState("Login")}
                                        className="font-semibold text-primary hover:underline"
                                    >
                                        Sign in here
                                    </button>
                                </>
                            )}
                        </p>

                        <p className="text-center text-sm">
                            <Link
                                href="/"
                                className="font-semibold text-foreground-muted transition-colors duration-200 hover:text-primary hover:underline"
                            >
                                Back to home
                            </Link>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}