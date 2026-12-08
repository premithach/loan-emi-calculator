export function calculateLoan(values) {
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const months = Number(values.months);
  const errors = {};

  if (!Number.isFinite(amount) || amount < 1 || amount > 1e9) {
    errors.amount = "Enter an amount from ₹1 to ₹1,00,00,00,000.";
  }
  if (values.rate.trim() === "" || !Number.isFinite(rate) || rate < 0 || rate > 100) {
    errors.rate = "Enter an annual rate from 0 to 100%.";
  }
  if (!Number.isInteger(months) || months < 1 || months > 600) {
    errors.months = "Enter a whole number from 1 to 600.";
  }
  if (Object.keys(errors).length) return { errors };

  const monthlyRate = rate / 1200;
  const emi = monthlyRate === 0
    ? amount / months
    : amount * (monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate)));

  return { errors, emi, interest: Math.max(0, emi * months - amount) };
}