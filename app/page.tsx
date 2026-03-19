import Link from "next/link";

const letterTypes = [
  {
    slug: "security-deposit",
    icon: "🏠",
    title: "Security Deposit",
    description: "Landlord won't return your deposit? Demand it back with the right statute.",
  },
  {
    slug: "refund-demand",
    icon: "💳",
    title: "Refund Demand",
    description: "Refused a refund you're entitled to? Put them on notice with a formal demand.",
  },
  {
    slug: "debt-dispute",
    icon: "📋",
    title: "Debt Dispute",
    description: "Dispute a debt and invoke your rights under the FDCPA.",
  },
  {
    slug: "insurance-dispute",
    icon: "🛡️",
    title: "Insurance Dispute",
    description: "Claim denied or underpaid? Demand your insurer honor the policy.",
  },
  {
    slug: "contract-breach",
    icon: "📝",
    title: "Contract Breach",
    description: "Someone broke an agreement. Demand performance or damages.",
  },
  {
    slug: "warranty-claim",
    icon: "🔧",
    title: "Warranty Claim",
    description: "Defective product? Assert your Magnuson-Moss rights for repair, replacement, or refund.",
  },
  {
    slug: "billing-error",
    icon: "🧾",
    title: "Billing Error",
    description: "Overcharged or billed for something you didn't receive? Invoke the FCBA.",
  },
  {
    slug: "property-damage",
    icon: "🏗️",
    title: "Property Damage",
    description: "Someone damaged your property. Demand full compensation before filing suit.",
  },
];

const steps = [
  {
    number: "01",
    title: "Select your situation",
    description: "Choose from 8 letter types covering the most common disputes.",
  },
  {
    number: "02",
    title: "Answer a few questions",
    description: "Our wizard collects the facts. No legalese required.",
  },
  {
    number: "03",
    title: "Get your letter",
    description: "Download a professional demand letter citing real statutes for your state.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-semibold text-gray-900 text-lg tracking-tight">Henry</span>
          <Link
            href="/wizard"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Get started →
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-600 uppercase tracking-wider mb-4">
            Professional Demand Letters
          </p>
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            Get What You&apos;re Owed.
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed mb-10">
            Henry generates professional demand letters that cite real state statutes.
            No lawyer required. Most disputes settle when the other party sees you know the law.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/wizard"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
            >
              Start your letter
              <span aria-hidden="true">→</span>
            </Link>
            <span className="text-sm text-gray-400">Free · No account required</span>
          </div>
        </div>
      </section>

      {/* Letter Types */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-6">
          Choose your situation
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {letterTypes.map((type) => (
            <Link
              key={type.slug}
              href={`/wizard?type=${type.slug}`}
              className="group border border-gray-200 rounded-xl p-5 hover:border-gray-400 hover:shadow-sm transition-all"
            >
              <div className="text-2xl mb-3">{type.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                {type.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{type.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-10">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number}>
                <div className="text-4xl font-bold text-gray-200 mb-3">{step.number}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to get paid?</h2>
        <p className="text-gray-500 mb-8">
          It takes about 3 minutes. Your letter will be ready to print and send by certified mail.
        </p>
        <Link
          href="/wizard"
          className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-700 transition-colors"
        >
          Start your demand letter
        </Link>
      </section>

      <footer className="border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-gray-400">
          <span>Henry — Demand Letter Generator</span>
          <span>Not legal advice. Consult an attorney for complex matters.</span>
        </div>
      </footer>
    </div>
  );
}
