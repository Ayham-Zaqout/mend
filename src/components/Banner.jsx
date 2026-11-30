"use client";

import Image from "next/image";

import Button from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

export default function Banner() {
  const { status } = useAuth();
  // Only invite visitors who are not signed in.
  if (status === "authenticated") return null;

  return (
    <section className="container pb-4 pt-2 md:pb-8">
      <div className="grid overflow-hidden rounded-2xl bg-(image:--grad-hero) md:grid-cols-2">
        <div className="flex flex-col justify-center gap-4 px-6 py-8 sm:px-10 md:py-10">
          <h2 className="max-w-md text-balance text-2xl font-extrabold tracking-tight text-white md:text-3xl">
            Create an account to request your next visit.
          </h2>
          <p className="max-w-md text-sm text-white/75">
            Your requests and their status stay together in one place.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button href="/login?mode=signup" variant="light" size="lg">
              Create account
            </Button>
            <Button href="/doctors" variant="outlineLight" size="lg">
              Browse doctors
            </Button>
          </div>
        </div>

        <div className="relative min-h-48 md:min-h-full">
          <Image
            src="/images/banner/banner-care.jpg"
            alt="A doctor speaking with a patient"
            fill
            className="object-cover object-[center_30%]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
