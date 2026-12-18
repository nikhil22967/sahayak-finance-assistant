"use client";

import { useState } from "react";

export default function EmiCalculator() {
  const [amount, setAmount] = useState(200000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(5);
  const [moratorium, setMoratorium] = useState(0);

  const monthlyRate = rate / 1200;
  const months = years * 12;
  const emi = monthlyRate === 0
    ? amount / months
    : (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
  const totalInterest = emi * months - amount;
  const totalPayment = emi * months;

  const formatMoney = (value: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10">
        <p className="font-semibold text-blue-700">LOAN PLANNING TOOL</p>
        <h2 className="mt-3 text-4xl font-bold">Calculate your EMI.</h2>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">Adjust the loan details to estimate your monthly repayments and total borrowing cost.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-8 rounded-3xl border border-slate-200 bg-white p-8">
          <div>
            <div className="mb-3 flex justify-between"><label className="font-semibold">Loan amount</label><span className="font-bold text-blue-700">{formatMoney(amount)}</span></div>
            <input type="range" min="10000" max="5000000" step="10000" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full accent-blue-700" />
            <div className="flex justify-between text-xs text-slate-400"><span>₹10,000</span><span>₹50,00,000</span></div>
          </div>
          <div>
            <div className="mb-3 flex justify-between"><label className="font-semibold">Annual interest rate</label><span className="font-bold text-blue-700">{rate}%</span></div>
            <input type="range" min="0" max="20" step="0.25" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full accent-blue-700" />
            <div className="flex justify-between text-xs text-slate-400"><span>0%</span><span>20%</span></div>
          </div>
          <div>
            <div className="mb-3 flex justify-between"><label className="font-semibold">Loan tenure</label><span className="font-bold text-blue-700">{years} years</span></div>
            <input type="range" min="1" max="20" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full accent-blue-700" />
            <div className="flex justify-between text-xs text-slate-400"><span>1 year</span><span>20 years</span></div>
          </div>
          <div>
            <label className="mb-3 block font-semibold">Moratorium period</label>
            <select value={moratorium} onChange={(e) => setMoratorium(Number(e.target.value))} className="w-full rounded-xl border border-slate-300 bg-white p-4">
              <option value={0}>No moratorium</option><option value={6}>6 months</option><option value={12}>12 months</option><option value={24}>24 months</option>
            </select>
            <p className="mt-2 text-xs leading-5 text-slate-500">For this simplified estimate, the moratorium is added to the repayment start date. Interest during the moratorium is not included in this calculation.</p>
          </div>
        </div>
        <div className="rounded-3xl bg-[#10264b] p-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">Estimated repayment</p>
          <p className="mt-8 text-sm text-blue-200">Monthly EMI</p>
          <h3 className="mt-2 text-5xl font-bold">{formatMoney(emi)}</h3>
          <p className="mt-3 text-sm text-blue-200">Starting after {moratorium} month(s) moratorium</p>
          <div className="my-8 h-px bg-white/20" />
          <div className="space-y-6">
            <div className="flex justify-between gap-4"><span className="text-blue-200">Principal amount</span><span className="font-semibold">{formatMoney(amount)}</span></div>
            <div className="flex justify-between gap-4"><span className="text-blue-200">Total interest</span><span className="font-semibold">{formatMoney(totalInterest)}</span></div>
            <div className="flex justify-between gap-4"><span className="text-blue-200">Total repayment</span><span className="font-semibold">{formatMoney(totalPayment)}</span></div>
            <div className="flex justify-between gap-4"><span className="text-blue-200">Total timeline</span><span className="font-semibold">{years * 12 + moratorium} months</span></div>
          </div>
          <div className="mt-10 rounded-2xl bg-white/10 p-5"><p className="text-sm leading-6 text-blue-100">This is an indicative estimate using a standard reducing-balance EMI formula. Actual repayment schedules, moratorium interest, fees and terms depend on the lender.</p></div>
        </div>
      </div>
    </section>
  );
}
