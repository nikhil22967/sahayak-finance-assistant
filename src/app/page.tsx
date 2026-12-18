import EligibilityChecker from "./eligibility-checker";
import EmiCalculator from "./emi-calculator";
import PartnerFinder from "./partner-finder";
import SchemeComparison from "./scheme-comparison";
import ApplicationGuide from "./application-guide";

const schemes = [
  { name: "Micro Finance Scheme", amount: "Up to ₹1.25 lakh", rate: "6.5% p.a.", description: "Micro-credit for eligible small business activities and self-employment.", tag: "Micro Enterprise" },
  { name: "Aajeevika Micro-Finance Yojana", amount: "Up to ₹1.25 lakh", rate: "15% p.a.", description: "Microfinance assistance routed through selected NBFC-MFIs.", tag: "Livelihood" },
  { name: "Term Loan", amount: "Up to ₹45 lakh", rate: "8% p.a.", description: "Financing for eligible income-generating projects and enterprises.", tag: "Enterprise" },
  { name: "Udyam Nidhi Yojana", amount: "Up to ₹4.5 lakh", rate: "13–15% p.a.", description: "Financing for eligible small and micro business activities.", tag: "Small Business" },
  { name: "Educational Loan Scheme", amount: "Up to ₹40 lakh", rate: "6.5% p.a.", description: "Financial assistance for eligible professional and technical education.", tag: "Education" },
];

const features = [
  { number: "01", title: "Find suitable schemes", description: "Answer a few simple questions and discover schemes that may match your needs." },
  { number: "02", title: "Understand your loan", description: "Estimate monthly instalments and understand the cost of borrowing." },
  { number: "03", title: "Find a channel partner", description: "Explore a sample directory of institutions that can guide applicants." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-slate-900">
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="text-2xl font-black tracking-tight text-blue-950">sahayak<span className="text-blue-600">.</span></a>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#schemes" className="hover:text-blue-700">Explore schemes</a>
            <a href="#how-it-works" className="hover:text-blue-700">How it works</a>
            <a href="#calculator" className="hover:text-blue-700">EMI calculator</a>
            <a href="#partners" className="hover:text-blue-700">Find partners</a>
          </div>
          <a href="#eligibility" className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">Check eligibility →</a>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-[#10264b] text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <div className="mb-7 inline-flex rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-100">Financial assistance, made easier to understand</div>
            <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">The right support can change your <span className="text-cyan-300">next chapter.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100">Discover concessional financial assistance, understand your options, estimate repayments and find guidance to take your next step.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#schemes" className="rounded-xl bg-white px-6 py-4 font-semibold text-blue-950 transition hover:bg-blue-50">Explore schemes →</a>
              <a href="#how-it-works" className="rounded-xl border border-white/30 px-6 py-4 font-semibold text-white transition hover:bg-white/10">How it works</a>
            </div>
            <p className="mt-8 text-sm text-blue-200">A simplified demonstration platform for financial scheme discovery.</p>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-7 shadow-2xl backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-200">Start here</p>
            <h2 className="mt-3 text-3xl font-bold">What are you looking for?</h2>
            <p className="mt-3 leading-7 text-blue-100">Explore financial assistance based on your goals and circumstances.</p>
            <div className="mt-8 space-y-3">
              {[
                ["🎓", "Education and studies", "Find education-related assistance"],
                ["🏪", "Start or grow a business", "Explore enterprise financing"],
                ["🧰", "Self-employment", "Explore livelihood support"],
              ].map(([icon, title, description]) => (
                <a key={title} href="#schemes" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 transition hover:bg-white/15">
                  <span className="text-3xl">{icon}</span>
                  <span><span className="block font-semibold">{title}</span><span className="mt-1 block text-sm text-blue-200">{description}</span></span>
                  <span className="ml-auto text-xl">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[["Explore", "Discover financial assistance options."], ["Understand", "Compare terms and estimate repayments."], ["Connect", "Find guidance from channel partners."]].map(([title, description]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-7">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600">{title}</p>
              <p className="mt-3 text-xl font-semibold">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="schemes" className="scroll-mt-24 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-semibold text-blue-700">EXPLORE YOUR OPTIONS</p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight">Financial assistance schemes</h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-600">Explore example categories of financial assistance. Check the official scheme guidelines before making any application.</p>
            </div>
            <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800">Demo information</span>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {schemes.map((scheme) => (
              <article key={scheme.name} className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">{scheme.tag}</span>
                <h3 className="mt-6 text-2xl font-bold">{scheme.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{scheme.description}</p>
                <p className="mt-7 text-sm text-slate-500">Maximum amount</p>
                <p className="mt-1 text-2xl font-bold text-blue-800">{scheme.amount}</p>
                <p className="mt-2 text-sm font-semibold text-green-700">Interest: {scheme.rate}</p>
                <a href="#eligibility" className="mt-7 inline-block font-semibold text-blue-700 hover:text-blue-900">Check suitability →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SchemeComparison />
      <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20">
        <p className="font-semibold text-blue-700">A SIMPLER JOURNEY</p>
        <h2 className="mt-3 text-4xl font-bold">How Sahayak works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.number} className="rounded-2xl bg-white p-8 shadow-sm">
              <p className="text-4xl font-black text-blue-200">{feature.number}</p>
              <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
      <ApplicationGuide />
      <section id="eligibility" className="scroll-mt-24 bg-blue-50 py-20"><EligibilityChecker /></section>
      <section id="calculator" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16"><EmiCalculator /></section>
      <section id="partners" className="scroll-mt-24 border-t border-slate-200 bg-white py-16"><PartnerFinder /></section>

      <footer className="bg-slate-950 px-6 py-10 text-center text-sm text-slate-400">
        <p className="text-xl font-black text-white">sahayak.</p>
        <p className="mt-3">A demonstration project for improving awareness of financial assistance.</p>
        <p className="mt-5">Not an official government website. Scheme details and figures shown are illustrative demo content.</p>
      </footer>
    </main>
  );
}
