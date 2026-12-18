"use client";

import { useState } from "react";

const schemes = [
  { name: "Micro Finance Scheme", amount: "₹1.25 lakh", rate: "6.5%", purpose: "Small business", category: "Micro-credit" },
  { name: "Aajeevika Micro-Finance Yojana", amount: "₹1.25 lakh", rate: "15%", purpose: "Livelihood", category: "Microfinance" },
  { name: "Term Loan", amount: "₹45 lakh", rate: "8%", purpose: "Enterprise", category: "Term credit" },
  { name: "Udyam Nidhi Yojana", amount: "₹4.5 lakh", rate: "13–15%", purpose: "Small enterprise", category: "Business credit" },
  { name: "Educational Loan Scheme", amount: "Up to ₹40 lakh", rate: "6.5%", purpose: "Higher education", category: "Education credit" },
];

export default function SchemeComparison() {
  const [selected, setSelected] = useState(["Micro Finance Scheme", "Term Loan"]);

  function toggle(name: string) {
    setSelected((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : current.length < 3 ? [...current, name] : current
    );
  }

  const comparison = schemes.filter((scheme) => selected.includes(scheme.name));

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <p className="font-semibold text-blue-700">MAKE AN INFORMED CHOICE</p>
      <h2 className="mt-3 text-4xl font-bold">Compare schemes.</h2>
      <p className="mt-4 max-w-2xl leading-7 text-slate-600">Select up to three schemes to compare their basic features.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {schemes.map((scheme) => (
          <button key={scheme.name} onClick={() => toggle(scheme.name)} className={`rounded-full border px-4 py-3 text-sm font-semibold transition ${selected.includes(scheme.name) ? "border-blue-700 bg-blue-700 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-blue-500"}`}>
            {selected.includes(scheme.name) ? "✓ " : "+ "}{scheme.name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500">{selected.length} of 3 comparison slots used.</p>
      {comparison.length > 0 && (
        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-50"><tr><th className="p-5 text-sm font-bold text-slate-600">Details</th>{comparison.map((scheme) => <th key={scheme.name} className="p-5 text-sm font-bold text-blue-900">{scheme.name}</th>)}</tr></thead>
            <tbody>
              {[["Maximum loan", "amount"], ["Interest rate", "rate"], ["Purpose", "purpose"], ["Category", "category"]].map(([label, key]) => (
                <tr key={key} className="border-t border-slate-100">
                  <td className="p-5 text-sm font-semibold text-slate-600">{label}</td>
                  {comparison.map((scheme) => <td key={scheme.name} className="p-5 text-sm text-slate-800">{scheme[key as keyof typeof scheme]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-5 text-xs leading-5 text-slate-500">Figures are indicative scheme-level information. Actual limits, interest rates and eligibility depend on the applicable official guidelines and channel partner.</p>
    </section>
  );
}
