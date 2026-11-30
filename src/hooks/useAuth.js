"use client";

import { useSyncExternalStore } from "react";
import { sessionStore } from "@/services/auth-service";

const LOADING = { status: "loading", user: null };

// status: "loading" | "authenticated" | "expired" | "anonymous"
export function useAuth() {
  return useSyncExternalStore(sessionStore.subscribe, sessionStore.getSnapshot, () => LOADING);
}
