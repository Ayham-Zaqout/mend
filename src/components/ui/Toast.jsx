"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

const ToastContext = createContext(null);

const kinds = {
  success: { icon: CheckCircle2, classes: "text-success-ink" },
  error: { icon: AlertCircle, classes: "text-danger-ink" },
  info: { icon: Info, classes: "text-info-ink" },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);

  const show = useCallback(
    (kind, message) => {
      const id = ++nextId.current;
      // At most three on screen; identical messages replace each other.
      setToasts((list) => [...list.filter((t) => t.message !== message), { id, kind, message }].slice(-3));
      setTimeout(() => dismiss(id), kind === "error" ? 7000 : 4500);
    },
    [dismiss],
  );

  const api = useMemo(
    () => ({
      success: (m) => show("success", m),
      error: (m) => show("error", m),
      info: (m) => show("info", m),
    }),
    [show],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed inset-x-3 bottom-3 z-[70] flex flex-col items-center gap-2 sm:inset-x-auto sm:end-4 sm:bottom-4 sm:items-end">
        {toasts.map(({ id, kind, message }) => {
          const { icon: Icon, classes } = kinds[kind];
          return (
            <div
              key={id}
              role={kind === "error" ? "alert" : "status"}
              className="pointer-events-auto flex w-full max-w-sm items-start gap-2.5 rounded-xl border border-border bg-surface p-3 text-sm shadow-pop [animation:toast-in_0.2s_var(--ease-out)]"
            >
              <Icon size={18} className={`mt-0.5 shrink-0 ${classes}`} aria-hidden="true" />
              <p className="flex-1 font-medium text-foreground">{message}</p>
              <button
                type="button"
                onClick={() => dismiss(id)}
                aria-label="Dismiss notification"
                className="rounded p-0.5 text-subtle hover:text-foreground"
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
