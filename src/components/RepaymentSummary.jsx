import React, { useId } from "react";
import { formatCurrency } from "../format.js";

const percentage = new Intl.NumberFormat("en-IN", { style: "percent", maximumFractionDigits: 1 });

export function RepaymentSummary({ estimate }) {
  const headingId = useId();
  const { principal, emi, interest } = estimate ?? {};
  const ready = estimate !== null;
  const total = ready ? principal + interest : undefined;
  const principalShare = ready ? principal / total * 100 : 0;

  return (
    <section className="results" aria-labelledby={headingId}>
      <h2 id={headingId}>Repayment estimate</h2>
      <dl className="payment">
        <dt>Monthly EMI</dt>
        <dd>{formatCurrency(emi)}{ready && <span> / month</span>}</dd>
      </dl>

      <div className="breakdown">
        <h3>Payment breakdown</h3>
        <div className="breakdown-content">
          <div
            className={ready ? "repayment-ring" : "repayment-ring empty"}
            style={{ "--principal-share": principalShare + "%" }}
            aria-hidden="true"
          >
            <div className="ring-label">
              <strong>{ready ? percentage.format(interest / total) : "—"}</strong>
              <span>Interest share</span>
            </div>
          </div>
          <dl className="amounts">
            <div><dt><span className="swatch"></span>Principal</dt><dd>{formatCurrency(principal)}</dd></div>
            <div><dt><span className="swatch interest"></span>Total interest</dt><dd>{formatCurrency(interest)}</dd></div>
            <div className="total"><dt>Total repayment</dt><dd>{formatCurrency(total)}</dd></div>
          </dl>
        </div>
      </div>

      <p className={ready ? "sr-only" : "estimate-message"} role="status">
        {ready ? `Monthly EMI ${formatCurrency(emi)}. Total interest ${formatCurrency(interest)}.` : "Correct the highlighted loan details to see your estimate."}
      </p>
    </section>
  );
}
