"use client";

import { useSyncExternalStore } from "react";
import { appointmentStore } from "@/services/appointment-service";

const EMPTY = [];

export function useAppointments() {
  return useSyncExternalStore(appointmentStore.subscribe, appointmentStore.getSnapshot, () => EMPTY);
}
