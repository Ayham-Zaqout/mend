import { createLocalStore } from "@/lib/local-store";

// Local demo persistence: appointments are kept in this browser only until a
// backend exists. The key is unchanged so existing requests are preserved.
const ACTIVE = ["pending", "confirmed"];

const store = createLocalStore("clinivo-appointments", (raw) => (raw ? JSON.parse(raw) : []));

export const appointmentStore = store;

const fail = (code) => Object.assign(new Error(code), { code });
const isActive = (item) => ACTIVE.includes(item.status);

export const appointmentService = {
  async bookAppointment(payload) {
    // Re-read storage so a slot taken in another tab is caught here.
    const appointments = store.readRaw() ?? [];
    const clash = appointments.filter((a) => isActive(a) && a.slotKey === payload.slotKey);
    if (clash.some((a) => a.doctorId === payload.doctorId)) throw fail("SLOT_TAKEN");
    if (clash.some((a) => a.patientId === payload.patientId)) throw fail("PATIENT_BUSY");

    const next = {
      id: `appt-${crypto.randomUUID()}`,
      ...payload,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    store.write([next, ...appointments]);
    return next;
  },

  async cancelAppointment(id, patientId) {
    const appointments = store.readRaw() ?? [];
    const target = appointments.find((a) => a.id === id);
    // Authorization: a patient may only cancel their own active requests.
    if (!target || target.patientId !== patientId) throw fail("NOT_FOUND");
    if (!isActive(target)) throw fail("NOT_CANCELLABLE");
    store.write(appointments.map((a) => (a.id === id ? { ...a, status: "cancelled" } : a)));
  },

  async getAppointmentsByPatient(patientId) {
    return (store.readRaw() ?? []).filter((item) => item.patientId === patientId);
  },
};

export { isActive as isActiveAppointment };
