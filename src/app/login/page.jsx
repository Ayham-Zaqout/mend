"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Info } from "lucide-react";

import Button from "@/components/ui/Button";
import Field, { PasswordField } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/hooks/useAuth";
import { authService } from "@/services/auth-service";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Only allow same-site relative redirects.
const safeRedirect = (value) => (value && value.startsWith("/") && !value.startsWith("//") ? value : "/my-appointment");

function validate(mode, values) {
  const errors = {};
  if (mode === "signup" && values.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.password) errors.password = "Enter your password.";
  else if (mode === "signup" && values.password.length < 8) errors.password = "Use at least 8 characters.";
  if (mode === "signup" && values.confirm !== values.password) errors.confirm = "Passwords don't match.";
  return errors;
}

function AuthForm() {
  const router = useRouter();
  const params = useSearchParams();
  const toast = useToast();
  const { status } = useAuth();
  const redirect = safeRedirect(params.get("redirect"));

  const [mode, setMode] = useState(params.get("mode") === "signup" ? "signup" : "login");
  const [values, setValues] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submitLock = useRef(false);
  const firstError = useRef(null);

  // Signed-in visitors have nothing to do here.
  useEffect(() => {
    if (status === "authenticated" && !submitLock.current) router.replace(redirect);
  }, [status, redirect, router]);

  const isSignup = mode === "signup";
  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setFormError("");
  };

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
    setFormError("");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitLock.current) return;
    const found = validate(mode, values);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => firstError.current?.querySelector("[aria-invalid='true']")?.focus());
      return;
    }
    submitLock.current = true;
    setSubmitting(true);
    try {
      if (isSignup) await authService.signUp(values);
      else await authService.signIn(values);
      toast.success(isSignup ? "Your account is ready." : "Welcome back.");
      router.replace(redirect);
    } catch (error) {
      submitLock.current = false;
      setSubmitting(false);
      setFormError(
        error.code === "EMAIL_TAKEN"
          ? "An account with this email already exists. Sign in instead."
          : error.code === "INVALID_CREDENTIALS"
            ? "Email or password is incorrect."
            : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <div className="container flex justify-center py-8 sm:py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {isSignup ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-1.5 text-sm text-foreground-muted">
            {isSignup ? "Request and track appointments in one place." : "Sign in to manage your appointments."}
          </p>
        </div>

        {status === "expired" && !isSignup && (
          <p role="status" className="mb-4 rounded-lg border border-warning/30 bg-warning-soft px-3.5 py-2.5 text-sm font-medium text-warning-ink">
            Your session expired. Please sign in again.
          </p>
        )}

        <form onSubmit={onSubmit} noValidate className="card space-y-4 p-5 sm:p-6" ref={firstError}>
          {formError && (
            <p role="alert" className="rounded-lg border border-danger/25 bg-danger-soft px-3.5 py-2.5 text-sm font-medium text-danger-ink">
              {formError}
            </p>
          )}

          {isSignup && (
            <Field
              label="Full name"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={update("name")}
              error={errors.name}
            />
          )}
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={update("email")}
            error={errors.email}
          />
          <PasswordField
            label="Password"
            name="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            value={values.password}
            onChange={update("password")}
            error={errors.password}
            hint={isSignup ? "At least 8 characters." : undefined}
          />
          {isSignup && (
            <PasswordField
              label="Confirm password"
              name="confirm"
              autoComplete="new-password"
              value={values.confirm}
              onChange={update("confirm")}
              error={errors.confirm}
            />
          )}

          <Button type="submit" size="lg" className="w-full" loading={submitting}>
            {isSignup ? "Create account" : "Sign in"}
          </Button>

          <p className="text-center text-sm text-foreground-muted">
            {isSignup ? "Already have an account?" : "New to Mend?"}{" "}
            <button
              type="button"
              onClick={() => switchMode(isSignup ? "login" : "signup")}
              className="font-semibold text-accent-ink hover:underline"
            >
              {isSignup ? "Sign in" : "Create an account"}
            </button>
          </p>
        </form>

        <p className="mt-4 flex items-start gap-2 text-xs text-subtle">
          <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          Accounts are stored in this browser only until the Mend backend is connected.
        </p>
        <p className="mt-3 text-center text-sm">
          <Link href="/" className="font-medium text-foreground-muted hover:text-foreground hover:underline">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <AuthForm />
    </Suspense>
  );
}
