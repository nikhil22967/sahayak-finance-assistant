# Sahayak – Financial Assistance Assistant

Sahayak is a Next.js demonstration app for exploring financial-assistance scheme examples, reviewing basic demo eligibility filters, comparing options, estimating EMIs, and browsing sample channel-partner listings.

## Features

- Scheme discovery landing page
- Basic eligibility checker using clearly labelled demo filters
- Scheme comparison (up to three options)
- EMI calculator with adjustable principal, interest rate, tenure, and a simplified moratorium display
- Searchable sample partner directory
- Application guidance

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- lucide-react

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Project structure

- `src/app/page.tsx` – main landing page and page composition
- `src/app/eligibility-checker.tsx` – demo eligibility filters
- `src/app/emi-calculator.tsx` – illustrative EMI calculator
- `src/app/scheme-comparison.tsx` – side-by-side scheme comparison
- `src/app/partner-finder.tsx` – sample partner directory
- `src/app/application-guide.tsx` – application steps
- `src/app/layout.tsx` – root layout and metadata

## Important disclaimer

This is an informational demonstration, not an official government, lender, financial, or legal service. Scheme names, amounts, interest rates, eligibility thresholds, and partner listings in the app are illustrative and have not been verified as current official offers. The partner directory contains demo entries, not verified or authorized institutions. Do not make a financial decision or submit an application based only on this demo; confirm all details with the relevant official authority or provider.

The eligibility checker does not determine actual eligibility and does not submit or save personal information. The EMI calculator is a simplified estimate; it does not include moratorium-period interest, lender fees, or all possible repayment terms.

## Repository status

Application source and configuration have been added to this repository. No API keys or environment secrets are required by the current demo.
