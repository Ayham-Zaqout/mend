"use client";

import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// Label + control + hint/error, wired with ids for assistive tech.
// Pass `render` (a function receiving aria props) for custom controls.
export default function Field({
  label,
  error,
  hint,
  optional = false,
  as: Control = "input",
  className = "",
  render,
  children,
  ...props
}) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const aria = {
    id,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": describedBy,
  };
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-foreground">
        {label}
        {optional && <span className="ms-1 font-normal text-subtle">(optional)</span>}
      </label>
      {render ? render(aria) : (
        <Control className="control" {...aria} {...props}>
          {children}
        </Control>
      )}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[0.8125rem] font-medium text-danger-ink">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.8125rem] text-subtle">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function PasswordField({ label, error, hint, className, ...inputProps }) {
  const [visible, setVisible] = useState(false);
  return (
    <Field
      label={label}
      error={error}
      hint={hint}
      className={className}
      render={(aria) => (
        <div className="relative">
          <input
            {...inputProps}
            {...aria}
            type={visible ? "text" : "password"}
            className="control pe-11"
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            className="absolute inset-y-0 end-1 my-auto grid size-9 place-items-center rounded-md text-foreground-muted hover:bg-surface-muted hover:text-foreground"
          >
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      )}
    />
  );
}
