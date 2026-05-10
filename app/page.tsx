export default function Home() {
  const faqs = [
    {
      q: "Which sleep trackers are supported?",
      a: "You can import data from any wearable via CSV, or log sleep manually. Native integrations for popular trackers are on the roadmap."
    },
    {
      q: "How does the correlation analysis work?",
      a: "We calculate Pearson correlation coefficients between your sleep quality scores and logged factors like caffeine, exercise, screen time, and stress — then surface the strongest patterns."
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel anytime from your billing portal with no questions asked. Your data remains exportable for 30 days after cancellation."
    }
  ];

  return (
    <main className="max-w-2xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Health Tracking
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Find what affects your sleep quality
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 leading-relaxed">
          Import sleep data from your wearable or log it manually. Track daily habits, food, and exercise. Discover the exact patterns hurting — or helping — your rest.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $9/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No lock-in.</p>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
          <div className="text-4xl font-bold text-white mb-1">$9<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to understand your sleep.</p>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited sleep log entries",
              "Daily habit & food tracking",
              "Correlation analysis dashboard",
              "Personalized sleep insights",
              "CSV import from any wearable",
              "Weekly email digest"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
