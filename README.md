# Loan EMI calculator

A reusable React component that estimates monthly EMI and total interest as you edit the loan amount (INR), annual interest rate (%), and tenure (months). Invalid entries show field-level messages and clear the estimates.

## Run locally

Use Node.js 18 or later.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create the production build.

## Calculation

For principal P, annual rate R entered as a percentage, and n monthly payments, the monthly rate is r = R / 1200. Monthly EMI is P × r / (1 − (1 + r)⁻ⁿ). At 0% interest, EMI is P / n. Total interest is EMI × n − P, using the unrounded EMI before formatting to two decimal places.

For example, ₹5,00,000 at 10% over 36 months gives ₹16,133.59 per month and ₹80,809.37 in total interest. The estimate assumes a fixed annual rate, payments at the end of each month, and no fees.

## AI assistance

An AI coding assistant helped build the initial calculator.
