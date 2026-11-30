// Tiny localStorage-backed store for useSyncExternalStore.
// Snapshots are cached by raw string so React sees stable references.
export function createLocalStore(key, parse) {
  const listeners = new Set();
  let cachedRaw;
  let cachedValue;

  const read = () => {
    if (typeof window === "undefined") return parse(null);
    let raw = null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {}
    if (cachedValue === undefined || raw !== cachedRaw) {
      cachedRaw = raw;
      try {
        cachedValue = parse(raw);
      } catch {
        cachedValue = parse(null);
      }
    }
    return cachedValue;
  };

  const emit = () => listeners.forEach((listener) => listener());

  if (typeof window !== "undefined") {
    window.addEventListener("storage", (event) => {
      if (event.key === key || event.key === null) emit();
    });
  }

  return {
    getSnapshot: read,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    write(value) {
      try {
        if (value === null) window.localStorage.removeItem(key);
        else window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        throw new Error("STORAGE_UNAVAILABLE");
      }
      emit();
    },
    readRaw() {
      try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    },
  };
}
