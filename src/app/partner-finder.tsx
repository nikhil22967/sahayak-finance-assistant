"use client";

import { useMemo, useState } from "react";

const partners = [
  { name: "Demo State Channel Partner", type: "State Channel Agency", city: "Bengaluru", services: "Business loans, self-employment", status: "Sample listing" },
  { name: "Demo Public Sector Bank", type: "Public Sector Bank", city: "Mysuru", services: "Education loans, enterprise finance", status: "Sample listing" },
  { name: "Demo Regional Rural Bank", type: "Regional Rural Bank", city: "Tumakuru", services: "Rural enterprise, livelihood finance", status: "Sample listing" },
  { name: "Demo Microfinance Institution", type: "NBFC-MFI", city: "Bengaluru", services: "Microfinance, small businesses", status: "Sample listing" },
  { name: "Demo State Channel Partner 2", type: "State Channel Agency", city: "Mangaluru", services: "Self-employment, small enterprises", status: "Sample listing" },
  { name: "Demo Public Sector Bank 2", type: "Public Sector Bank", city: "Hubballi", services: "Education loans, business finance", status: "Sample listing" },
];

const types = ["All partner types", "State Channel Agency", "Public Sector Bank", "Regional Rural Bank", "NBFC-MFI"];

export default function PartnerFinder() {
  const [city, setCity] = useState("");
  const [type, setType] = useState("All partner types");
  const filteredPartners = useMemo(() => partners.filter((partner) =>
    partner.city.toLowerCase().includes(city.toLowerCase()) &&
    (type === "All partner types" || partner.type === type)
  ), [city, type]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div>
        <p className="font-semibold text-blue-700">CHANNEL PARTNER DIRECTORY</p>
        <h2 className="mt-3 text-4xl font-bold">Find assistance near you.</h2>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">Explore institutions by location and partner category. Find a starting point for application guidance.</p>
      </div>
      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div><label className="mb-2 block font-semibold">Search by city</label><input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Try Bengaluru, Mysuru..." className="w-full rounded-xl border border-slate-300 px-4 py-4 outline-none focus:border-blue-600" /></div>
          <div><label className="mb-2 block font-semibold">Partner category</label><select value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-4 outline-none focus:border-blue-600">{types.map((item) => <option key={item} value={item}>{item}</option>)}</select></div>
        </div>
        <div className="mt-5 flex items-center justify-between"><p className="text-sm text-slate-500">{filteredPartners.length} sample result(s)</p><button onClick={() => { setCity(""); setType("All partner types"); }} className="text-sm font-semibold text-blue-700 hover:text-blue-900">Clear filters</button></div>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredPartners.map((partner) => (
          <article key={partner.name} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-start justify-between gap-3"><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">{partner.type}</span><span className="text-xs text-amber-700">Demo</span></div>
            <h3 className="mt-5 text-xl font-bold">{partner.name}</h3>
            <p className="mt-4 text-sm text-slate-600"><span className="font-semibold text-slate-800">Location:</span> {partner.city}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600"><span className="font-semibold text-slate-800">Services:</span> {partner.services}</p>
            <div className="mt-6 border-t border-slate-100 pt-4"><p className="text-xs font-semibold text-amber-700">{partner.status} · Not an authorized partner listing</p><p className="mt-2 text-xs text-slate-500">Contact details and application capacity are not verified or available in this demonstration.</p></div>
          </article>
        ))}
      </div>
      {filteredPartners.length === 0 && <div className="mt-8 rounded-2xl bg-slate-50 p-12 text-center"><p className="text-3xl">📍</p><h3 className="mt-4 text-xl font-bold">No matching partners found</h3><p className="mt-2 text-slate-500">Try another city or change the partner category.</p></div>}
      <div className="mt-10 rounded-2xl bg-blue-50 p-6"><h3 className="font-bold text-blue-950">Before visiting a channel partner</h3><p className="mt-2 text-sm leading-6 text-slate-700">Verify the institution's authorization, scheme availability, eligibility requirements and application process through official sources.</p></div>
    </section>
  );
}
