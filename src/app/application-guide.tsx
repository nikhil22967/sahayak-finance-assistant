export default function ApplicationGuide() {
  const steps = [
    { number: "01", title: "Check your eligibility", description: "Review the scheme requirements, family income criteria and eligible activities." },
    { number: "02", title: "Choose a suitable scheme", description: "Compare available financial assistance options and select one matching your needs." },
    { number: "03", title: "Prepare your documents", description: "Keep relevant identity, community, income and purpose-related documents ready. Exact requirements vary by scheme." },
    { number: "04", title: "Contact an authorized partner", description: "Approach an officially recognized channel partner to confirm current terms and application procedures." },
    { number: "05", title: "Submit your application", description: "Complete the application through the channel partner and follow their instructions for tracking its status." },
  ];

  return (
    <section id="how-to-apply" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">Getting started</p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">How to apply</h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">A simple guide to help you understand the application journey and take your next step.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="rounded-2xl border border-gray-200 bg-gray-50 p-6 transition hover:-translate-y-1 hover:shadow-md">
              <span className="text-sm font-bold text-blue-600">STEP {step.number}</span>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <h3 className="font-semibold text-blue-900">Important document note</h3>
          <p className="mt-2 text-sm leading-6 text-blue-800">Documents and eligibility conditions differ across schemes and channel partners. Always confirm the official requirements before submitting an application.</p>
        </div>
      </div>
    </section>
  );
}
