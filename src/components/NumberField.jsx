import React, { useId } from "react";

export function NumberField({ label, unit, hint, error, value, onChange, wholeNumber = false, prefix = false }) {
  const id = useId();

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={prefix ? "entry entry-prefix" : "entry"}>
        <input
          id={id}
          type="number"
          step={wholeNumber ? "1" : "any"}
          inputMode={wholeNumber ? "numeric" : "decimal"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={id + "-message"}
        />
        <span className="unit" aria-hidden="true">{unit}</span>
      </div>
      <p className={error ? "field-message error" : "field-message"} id={id + "-message"}>
        {error || hint}
      </p>
    </div>
  );
}
