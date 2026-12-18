const steps = [
  { number: "01", title: "Explore schemes", description: "Review available financial assistance schemes and identify the one that matches your education, business, or livelihood goals." },
  { number: "02", title: "Check eligibility", description: "Review the income criteria and other scheme-specific requirements before preparing your application." },
  { number: "03", title: "Prepare documents", description: "Keep commonly requested documents ready, such as identity proof, income certificate, community certificate, and relevant project or admission details." },
  { number: "04", title: "Apply through a channel partner", description: "Contact the relevant authorized State Channelizing Agency, bank, or other approved channel partner for application procedures and verification." },
];

export default function HowToApply() {
  return (
    <section id="how-to-apply" className="bg-slate-950 px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">Simple application process</p>
          <h2 className="text-3xl font-bold md:text-4xl">How to Apply</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">A simple guide to help you understand the application journey for concessional financial assistance.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-blue-500">
              <div className="mb-5 text-3xl font-bold text-blue-400">{step.number}</div>
              <h3 className="mb-3 text-xl font-semibold">{step.title}</h3>
              <p className="text-sm leading-7 text-slate-400">{step.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs leading-6 text-slate-500">Document requirements and application procedures vary by scheme and channel partner. Confirm the latest requirements with an authorized institution before applying.</p>
      </div>
    </section>
  );
}
