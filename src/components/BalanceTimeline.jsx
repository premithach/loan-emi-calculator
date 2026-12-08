import React, { useId } from "react";
import { formatCurrency } from "../format.js";

export function BalanceTimeline({ checkpoints, principal }) {
  const headingId = useId();

  return (
    <section className="timeline" aria-labelledby={headingId}>
      <div className="timeline-heading">
        <h2 id={headingId}>Remaining balance</h2>
        <p>Estimated principal still owed at each point in your term.</p>
      </div>
      {checkpoints.length ? (
        <ol className="checkpoints" style={{ "--checkpoints": checkpoints.length }}>
          {checkpoints.map(({ month, balance }) => (
            <li key={month}>
              <span>{month === 0 ? "Loan start" : `Month ${month}`}</span>
              <strong>{formatCurrency(balance)}</strong>
              <div className="balance-track" aria-hidden="true">
                <span style={{ width: Math.min(100, balance / principal * 100) + "%" }} />
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="timeline-empty">Enter valid loan details to see your repayment timeline.</p>
      )}
    </section>
  );
}
