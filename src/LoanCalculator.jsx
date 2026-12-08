import React, { useId, useState } from "react";
import { BalanceTimeline } from "./components/BalanceTimeline.jsx";
import { LoanDetails } from "./components/LoanDetails.jsx";
import { RepaymentSummary } from "./components/RepaymentSummary.jsx";
import { calculateLoan, getBalanceCheckpoints } from "./loan.js";

const defaultValues = { amount: "500000", rate: "10", months: "36" };

export function LoanCalculator() {
  const titleId = useId();
  const [values, setValues] = useState(defaultValues);
  const { errors, ...repayment } = calculateLoan(values);
  const estimate = repayment.emi === undefined ? null : repayment;
  const checkpoints = estimate ? getBalanceCheckpoints(estimate) : [];

  function updateField(name, value) {
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  return (
    <main className="calculator" aria-labelledby={titleId}>
      <header className="intro">
        <h1 id={titleId}>Loan EMI calculator</h1>
        <p>See what you’d pay each month and how much interest you’d pay over the life of your loan.</p>
      </header>

      <div className="layout">
        <LoanDetails
          values={values}
          errors={errors}
          onChange={updateField}
          onReset={() => setValues(defaultValues)}
        />
        <RepaymentSummary estimate={estimate} />
      </div>

      <BalanceTimeline checkpoints={checkpoints} principal={estimate?.principal} />
      <p className="note">Assumes a fixed interest rate and monthly payments. Fees are excluded.</p>
    </main>
  );
}
