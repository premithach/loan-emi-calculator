function annuityFactor(monthlyRate, months) {
  return monthlyRate === 0
    ? months
    : -Math.expm1(-months * Math.log1p(monthlyRate)) / monthlyRate;
}

export function calculateLoan(values) {
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const months = Number(values.months);
  const errors = {};

  if (!Number.isFinite(amount) || amount < 1 || amount > 1e9) {
    errors.amount = "Enter an amount from ₹1 to ₹1,00,00,00,000.";
  }
  if (String(values.rate ?? "").trim() === "" || !Number.isFinite(rate) || rate < 0 || rate > 100) {
    errors.rate = "Enter an annual rate from 0 to 100%.";
  }
  if (!Number.isInteger(months) || months < 1 || months > 600) {
    errors.months = "Enter a whole number from 1 to 600.";
  }
  if (Object.keys(errors).length) return { errors };

  const monthlyRate = rate / 1200;
  const emi = amount / annuityFactor(monthlyRate, months);
  const interest = monthlyRate === 0 ? 0 : Math.max(0, emi * months - amount);

  return { errors, principal: amount, annualRate: rate, months, emi, interest };
}

export function remainingBalance(emi, annualRate, paymentsLeft) {
  return emi * annuityFactor(annualRate / 1200, paymentsLeft);
}

export function getBalanceCheckpoints({ principal, emi, annualRate, months }) {
  const segments = Math.min(months, 4);
  return Array.from({ length: segments + 1 }, (_, index) => {
    const month = Math.round(index * months / segments);
    const balance = month === 0 ? principal : remainingBalance(emi, annualRate, months - month);
    return { month, balance };
  });
}
