"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { Info, Lock, Pencil } from "lucide-react";

import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Field from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/hooks/useAuth";
import { useIsClient } from "@/hooks/useIsClient";
import { authService } from "@/services/auth-service";

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const PHONE_RE = /^[+\d][\d\s\-()]{6,19}$/;

const EMPTY = {
  phone: "",
  address: "",
  gender: "",
  dob: "",
  bloodType: "",
  allergies: "",
  chronicConditions: "",
};

const toForm = (user) => ({ name: user.name, ...EMPTY, ...pick(user) });
function pick(user) {
  const out = {};
  for (const key of Object.keys(EMPTY)) if (user[key] !== undefined) out[key] = user[key];
  return out;
}

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (v.phone && !PHONE_RE.test(v.phone.trim())) e.phone = "Enter a valid phone number.";
  if (v.dob && new Date(v.dob) > new Date()) e.dob = "Date of birth can't be in the future.";
  return e;
}

function Section({ title, children }) {
  return (
    <section className="card p-4 sm:p-6">
      <h2 className="mb-4 text-base font-bold">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function ProfileForm({ user }) {
  const toast = useToast();
  const initial = useMemo(() => toForm(user), [user]);
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const dirty = JSON.stringify(values) !== JSON.stringify(initial);
  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (saving) return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    try {
      authService.updateProfile({ ...values, name: values.name.trim() });
      toast.success("Profile saved.");
    } catch {
      toast.error("We couldn't save your profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Section title="Personal details">
        <Field label="Full name" name="name" autoComplete="name" value={values.name} onChange={update("name")} error={errors.name} />
        <Field label="Email" type="email" value={user.email} disabled hint="Your sign-in email can't be changed here." readOnly />
        <Field
          label="Phone"
          optional
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+1 555 123 4567"
          value={values.phone}
          onChange={update("phone")}
          error={errors.phone}
        />
        <Field label="Date of birth" optional name="dob" type="date" value={values.dob} onChange={update("dob")} error={errors.dob} />
        <Field label="Gender" optional as="select" name="gender" value={values.gender} onChange={update("gender")}>
          <option value="">Prefer not to say</option>
          <option>Female</option>
          <option>Male</option>
        </Field>
        <Field label="Address" optional name="address" autoComplete="street-address" value={values.address} onChange={update("address")} />
      </Section>

      <Section title="Medical information">
        <Field label="Blood type" optional as="select" name="bloodType" value={values.bloodType} onChange={update("bloodType")}>
          <option value="">Not specified</option>
          {BLOOD_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </Field>
        <Field label="Allergies" optional name="allergies" placeholder="e.g. Penicillin" value={values.allergies} onChange={update("allergies")} />
        <Field
          label="Chronic conditions"
          optional
          name="chronicConditions"
          placeholder="e.g. Asthma"
          value={values.chronicConditions}
          onChange={update("chronicConditions")}
          className="sm:col-span-2"
        />
      </Section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-start gap-2 text-xs text-subtle">
          <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          Demo only: saved in this browser. Use fictional information, not real medical details.
        </p>
        <Button type="submit" loading={saving} disabled={!dirty}>
          Save changes
        </Button>
      </div>
    </form>
  );
}

export default function ProfilePage() {
  const pathname = usePathname();
  const isClient = useIsClient();
  const { status, user } = useAuth();

  let body;
  if (!isClient || status === "loading") {
    body = (
      <div className="space-y-4" aria-busy="true" aria-label="Loading profile">
        <div className="skeleton h-64 w-full" />
        <div className="skeleton h-44 w-full" />
      </div>
    );
  } else if (status !== "authenticated") {
    body = (
      <div className="card">
        <EmptyState
          icon={Lock}
          title={status === "expired" ? "Your session expired" : "Sign in to see your profile"}
          description="Your details are linked to your account."
        >
          <Button href={`/login?redirect=${encodeURIComponent(pathname)}`}>Sign in</Button>
        </EmptyState>
      </div>
    );
  } else {
    // Remount the form when the stored profile changes so it never shows stale values.
    body = <ProfileForm key={JSON.stringify(user)} user={user} />;
  }

  return (
    <div className="container max-w-3xl py-8 md:py-10">
      <header className="mb-6 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-primary-soft text-primary">
          <Pencil size={18} aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">My profile</h1>
          <p className="text-sm text-foreground-muted">Keep your details up to date for the clinic.</p>
        </div>
      </header>
      {body}
    </div>
  );
}
