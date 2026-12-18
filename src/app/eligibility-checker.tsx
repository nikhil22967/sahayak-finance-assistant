"use client";

import { useState } from "react";

const options = [
  { category: "education", name: "Educational Loan Scheme", description: "Financial assistance for eligible higher education expenses." },
  { category: "business", name: "Micro Finance Scheme", description: "Micro-credit assistance for eligible small business activities." },
  { category: "business", name: "Term Loan", description: "Financing for eligible income-generating projects and enterprises." },
  { category: "business", name: "Udyam Nidhi Yojana", description: "Financial assistance for eligible small and micro enterprises." },
  { category: "livelihood", name: "Aajeevika Micro-Finance Yojana", description: "Microfinance assistance through eligible channel partners." },
];

export default function EligibilityChecker() {
  const [income, setIncome] = useState("");
  const [purpose, setPurpose] = useState("education");
  const [criteria, setCriteria] = useState(false);
  const [checked, setChecked] = useState(false);
  const annualIncome = Number(income);
  const validIncome = income !== "" && annualIncome >= 0;
  const incomeEligible = validIncome && annualIncome <= 500000;
  const matches = options.filter((option) => option.category === purpose);

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="font-semibold text-blue-700">PERSONALIZED SCHEME DISCOVERY</p>
          <h2 className="mt-3 text-4xl font-bold">Let's find a starting point.</h2>
          <p className="mt-4 leading-7 text-slate-600">Answer these questions to explore financial assistance categories that may match your requirements.</p>
          <div className="mt-8 space-y-6">
            <div>
              <label className="mb-2 block font-semibold">Annual family income (₹)</label>
              <input type="number" min="0" value={income} onChange={(e) => { setIncome(e.target.value); setChecked(false); }} placeholder="Example: 300000" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-4 outline-none focus:border-blue-600" />
              <p className="mt-2 text-sm text-slate-500">Demo income threshold: ₹5,00,000 per year.</p>
            </div>
            <div>
              <label className="mb-2 block font-semibold">What do you need assistance for?</label>
              <select value={purpose} onChange={(e) => { setPurpose(e.target.value); setChecked(false); }} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-4 outline-none focus:border-blue-600">
                <option value="livelihood">Livelihood support</option><option value="education">Education</option><option value="business">Business / Self-employment</option>
              </select>
            </div>
            <label className="flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-slate-700">
              <input type="checkbox" checked={criteria} onChange={(e) => { setCriteria(e.target.checked); setChecked(false); }} className="mt-1 h-4 w-4 accent-blue-700" />
              I confirm that I meet the community eligibility criteria specified by the relevant scheme.
            </label>
            <button onClick={() => setChecked(true)} className="w-full rounded-xl bg-blue-700 px-6 py-4 font-semibold text-white transition hover:bg-blue-800">Check suitable options →</button>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Your results</p>
          {!checked && <div className="mt-12 text-center"><div className="text-5xl">🔎</div><h3 className="mt-5 text-xl font-bold">Your options will appear here</h3><p className="mt-3 leading-7 text-slate-500">Enter your details to explore potentially relevant financial assistance categories.</p></div>}
          {checked && !validIncome && <p className="mt-10 rounded-xl bg-red-50 p-5 text-red-700">Please enter a valid annual family income.</p>}
          {checked && validIncome && !criteria && <p className="mt-10 rounded-xl bg-amber-50 p-5 text-amber-800">Please confirm the relevant community eligibility criteria before exploring these demo results.</p>}
          {checked && validIncome && criteria && !incomeEligible && <div className="mt-10 rounded-xl bg-amber-50 p-5"><h3 className="font-bold text-amber-900">Outside this demo's income range</h3><p className="mt-2 text-sm leading-6 text-amber-800">The challenge's stated income limit is ₹5 lakh annually. This does not determine eligibility for other schemes.</p></div>}
          {checked && incomeEligible && criteria && <div className="mt-7">
            <div className="rounded-xl bg-green-50 p-4"><p className="font-semibold text-green-800">Your answers match the demo's basic filters.</p><p className="mt-1 text-sm text-green-700">This is not an official eligibility decision.</p></div>
            <h3 className="mb-4 mt-7 text-lg font-bold">Suggested categories</h3>
            <div className="space-y-3">{matches.map((item) => <div key={item.name} className="rounded-xl border border-slate-200 bg-white p-5"><h4 className="font-bold">{item.name}</h4><p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p></div>)}</div>
          </div>}
          <p className="mt-8 text-xs leading-5 text-slate-400">Demonstration only. Actual eligibility depends on official scheme rules, documentation and the relevant authority's assessment. No personal information is submitted or saved.</p>
        </div>
      </div>
    </section>
  );
}
