import React, { useId } from "react";
import { NumberField } from "./NumberField.jsx";

const fields = [
  { name: "amount", label: "Loan amount", unit: "₹", hint: "The amount you plan to borrow in INR.", prefix: true },
  { name: "rate", label: "Annual interest rate", unit: "%", hint: "Enter the yearly rate as a percentage." },
  { name: "months", label: "Loan tenure", unit: "months", hint: "The number of monthly payments.", wholeNumber: true },
];

const commonTenures = [12, 24, 36, 60];

export function LoanDetails({ values, errors, onChange, onReset }) {
  const headingId = useId();

  return (
    <section className="inputs" aria-labelledby={headingId}>
      <div className="details-heading">
        <div>
          <h2 id={headingId}>Loan details</h2>
          <p className="example-note">Example values. Edit any field to try your own loan.</p>
        </div>
        <button className="reset" type="button" onClick={onReset}>Reset to example</button>
      </div>
      {fields.map(({ name, ...field }) => (
        <NumberField
          key={name}
          {...field}
          value={values[name]}
          error={errors[name]}
          onChange={(value) => onChange(name, value)}
        />
      ))}
      <div className="presets" role="group" aria-label="Common loan tenures">
        {commonTenures.map((months) => (
          <button
            key={months}
            type="button"
            aria-pressed={Number(values.months) === months}
            onClick={() => onChange("months", String(months))}
          >
            {months / 12} {months === 12 ? "year" : "years"}
          </button>
        ))}
      </div>
    </section>
  );
}
