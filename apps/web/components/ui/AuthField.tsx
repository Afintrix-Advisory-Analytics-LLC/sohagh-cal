import type { InputHTMLAttributes } from "react";
import { forwardRef, useId, useState } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };

export const AuthField = forwardRef<HTMLInputElement, Props>(function AuthField(
  { label, error, type = "text", id, ...rest },
  ref
) {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
  const [shown, setShown] = useState(false);
  const input = (
    <input {...rest} ref={ref} id={inputId} type={shown ? "text" : type} aria-invalid={!!error || undefined} />
  );
  return (
    <div className="afx-a-field">
      <label htmlFor={inputId}>{label}</label>
      {type === "password" ? (
        <div className="afx-a-pw">
          {input}
          <button
            type="button"
            className="afx-a-toggle"
            aria-pressed={shown}
            aria-label={shown ? "Hide password" : "Show password"}
            title={shown ? "Hide" : "Show"}
            onClick={() => setShown(!shown)}
          />
        </div>
      ) : (
        input
      )}
      {error && (
        <p className="afx-a-msg afx-a-msg--error afx-a-field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
