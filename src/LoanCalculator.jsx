import React, { useId, useState } from "react";
import { calculateLoan } from "./loan.js";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

const fields = [
  { key: "amount", label: "Loan amount", unit: "₹" },
  { key: "rate", label: "Annual interest rate", unit: "%" },
  { key: "months", label: "Loan tenure", unit: "months", inputMode: "numeric" },
];

export function LoanCalculator() {
  const id = useId();
  const [values, setValues] = useState({ amount: "500000", rate: "10", months: "36" });
  const { errors, emi, interest } = calculateLoan(values);

  return (
    <main className="calculator" aria-labelledby={id + "-title"}>
      <h1 id={id + "-title"}>Loan EMI calculator</h1>
      <p>Estimate your monthly payment and total interest on a fixed-rate loan.</p>
      <div className="layout">
        <div className="inputs">
          {fields.map(({ key, label, unit, inputMode = "decimal" }) => {
            const fieldId = id + "-" + key;
            return (
              <div key={key}>
                <label htmlFor={fieldId}>{label}</label>
                <div className="entry">
                  <input
                    id={fieldId}
                    type="number"
                    step={key === "months" ? "1" : "any"}
                    inputMode={inputMode}
                    value={values[key]}
                    onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                    aria-invalid={Boolean(errors[key])}
                    aria-describedby={errors[key] ? fieldId + "-error" : undefined}
                  />
                  <span aria-hidden="true">{unit}</span>
                </div>
                {errors[key] && <p className="error" id={fieldId + "-error"}>{errors[key]}</p>}
              </div>
            );
          })}
        </div>
        <div className="results" aria-live="polite" aria-atomic="true">
          <dl>
            <dt>Monthly EMI</dt>
            <dd>{emi === undefined ? "—" : currency.format(emi)}</dd>
            <dt>Total interest</dt>
            <dd>{interest === undefined ? "—" : currency.format(interest)}</dd>
          </dl>
          {emi === undefined && <p>Correct the highlighted inputs to see your estimate.</p>}
        </div>
      </div>
      <p className="note">Assumes monthly payments and excludes fees.</p>
    </main>
  );
}