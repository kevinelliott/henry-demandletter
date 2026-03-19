"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { LetterType, WizardData, SenderInfo, RecipientInfo } from "@/types";

const LETTER_TYPES: { slug: LetterType; label: string; icon: string }[] = [
  { slug: "security-deposit", label: "Security Deposit", icon: "🏠" },
  { slug: "refund-demand", label: "Refund Demand", icon: "💳" },
  { slug: "debt-dispute", label: "Debt Dispute", icon: "📋" },
  { slug: "insurance-dispute", label: "Insurance Dispute", icon: "🛡️" },
  { slug: "contract-breach", label: "Contract Breach", icon: "📝" },
  { slug: "warranty-claim", label: "Warranty Claim", icon: "🔧" },
  { slug: "billing-error", label: "Billing Error", icon: "🧾" },
  { slug: "property-damage", label: "Property Damage", icon: "🏗️" },
];

const US_STATES = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"],
  ["CA", "California"], ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"],
  ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"],
  ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"],
  ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"], ["MD", "Maryland"],
  ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"],
  ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"],
  ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"],
  ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"],
  ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"],
  ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"],
  ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"],
  ["WI", "Wisconsin"], ["WY", "Wyoming"],
];

const SITUATION_FIELDS: Record<LetterType, { name: string; label: string; type?: string; placeholder?: string; required?: boolean }[]> = {
  "security-deposit": [
    { name: "propertyAddress", label: "Rental Property Address", placeholder: "123 Main St, City, State", required: true },
    { name: "moveInDate", label: "Move-In Date", type: "date", required: true },
    { name: "moveOutDate", label: "Move-Out Date", type: "date", required: true },
    { name: "depositAmount", label: "Security Deposit Paid ($)", type: "number", placeholder: "1500", required: true },
    { name: "returnedAmount", label: "Amount Returned So Far ($)", type: "number", placeholder: "0" },
  ],
  "refund-demand": [
    { name: "itemDescription", label: "What did you purchase?", placeholder: "Laptop, furniture, service, etc.", required: true },
    { name: "purchaseDate", label: "Date of Purchase", type: "date", required: true },
    { name: "reasonDenied", label: "Why did they refuse the refund? (optional)", placeholder: "They said it was outside the return window..." },
  ],
  "debt-dispute": [
    { name: "creditorName", label: "Creditor / Collection Agency Name", placeholder: "ABC Collections LLC", required: true },
    { name: "accountNumber", label: "Account or Reference Number", placeholder: "Account #12345" },
    { name: "debtAmount", label: "Alleged Debt Amount ($)", type: "number", placeholder: "500", required: true },
    { name: "disputeReason", label: "Reason for Dispute", placeholder: "This debt was already paid / I don't recognize this debt / etc.", required: true },
  ],
  "insurance-dispute": [
    { name: "policyNumber", label: "Policy Number", placeholder: "POL-1234567", required: true },
    { name: "claimNumber", label: "Claim Number", placeholder: "CLM-7654321", required: true },
    { name: "incidentDate", label: "Date of Incident / Loss", type: "date", required: true },
    { name: "denialReason", label: "Reason Given for Denial or Underpayment", placeholder: "Not covered under policy / Pre-existing condition / etc.", required: true },
  ],
  "contract-breach": [
    { name: "contractDate", label: "Contract Date", type: "date", required: true },
    { name: "contractDescription", label: "What was the agreement?", placeholder: "Contractor agreed to complete kitchen remodel by...", required: true },
    { name: "breachDescription", label: "How did they breach it?", placeholder: "They abandoned the project after receiving 50% payment...", required: true },
    { name: "damageCalculation", label: "How were damages calculated?", placeholder: "Cost to complete work with new contractor minus amount already paid..." },
  ],
  "warranty-claim": [
    { name: "productName", label: "Product Name / Description", placeholder: "Samsung 65\" QLED TV, Model QN65Q80B", required: true },
    { name: "purchaseDate", label: "Date of Purchase", type: "date", required: true },
    { name: "warrantyPeriod", label: "Warranty Period", placeholder: "1 year / 2 years / lifetime" },
    { name: "defectDescription", label: "Describe the defect", placeholder: "Screen developed dead pixels after 3 months of normal use...", required: true },
  ],
  "billing-error": [
    { name: "accountNumber", label: "Account or Invoice Number", placeholder: "INV-2024-0001" },
    { name: "statementDate", label: "Statement / Invoice Date", type: "date", required: true },
    { name: "chargedAmount", label: "Amount You Were Charged ($)", type: "number", placeholder: "500", required: true },
    { name: "correctAmount", label: "Correct Amount ($)", type: "number", placeholder: "250", required: true },
    { name: "errorDescription", label: "Describe the billing error", placeholder: "Charged twice for same service / billed for service not rendered...", required: true },
  ],
  "property-damage": [
    { name: "propertyDescription", label: "What property was damaged?", placeholder: "2019 Honda Civic / fence along north property line / etc.", required: true },
    { name: "incidentDate", label: "Date of Incident", type: "date", required: true },
    { name: "causeOfDamage", label: "How was the damage caused?", placeholder: "Neighbor's contractor struck fence during excavation...", required: true },
    { name: "additionalFacts", label: "Additional relevant facts (optional)", placeholder: "Police report filed, report #...", type: "textarea" },
  ],
};

type Step = "type" | "sender" | "recipient" | "situation" | "review";

const STEPS: Step[] = ["type", "sender", "recipient", "situation", "review"];

function StepIndicator({ current }: { current: Step }) {
  const labels = ["Letter Type", "Your Info", "Recipient", "Situation", "Review"];
  const idx = STEPS.indexOf(current);
  return (
    <div className="flex items-center gap-2 mb-8">
      {STEPS.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
              i < idx
                ? "bg-gray-900 text-white"
                : i === idx
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-400"
            }`}
          >
            {i < idx ? "✓" : i + 1}
          </div>
          <span className={`text-xs hidden sm:block ${i === idx ? "text-gray-900 font-medium" : "text-gray-400"}`}>
            {labels[i]}
          </span>
          {i < STEPS.length - 1 && <div className="w-6 h-px bg-gray-200" />}
        </div>
      ))}
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  if (type === "textarea") {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}{required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <textarea
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>
    );
  }
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
}

function WizardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialType = (searchParams.get("type") as LetterType) || null;

  const [step, setStep] = useState<Step>(initialType ? "sender" : "type");
  const [letterType, setLetterType] = useState<LetterType | null>(initialType);
  const [state, setState] = useState("");
  const [sender, setSender] = useState<SenderInfo>({
    name: "", address: "", city: "", state: "", zip: "", email: "", phone: "",
  });
  const [recipient, setRecipient] = useState<RecipientInfo>({
    name: "", company: "", address: "", city: "", state: "", zip: "",
  });
  const [situation, setSituation] = useState<Record<string, string>>({});
  const [amountDemanded, setAmountDemanded] = useState("");
  const [deadlineDays, setDeadlineDays] = useState("30");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function updateSender(field: keyof SenderInfo, val: string) {
    setSender((prev) => ({ ...prev, [field]: val }));
  }

  function updateRecipient(field: keyof RecipientInfo, val: string) {
    setRecipient((prev) => ({ ...prev, [field]: val }));
  }

  function updateSituation(field: string, val: string) {
    setSituation((prev) => ({ ...prev, [field]: val }));
  }

  async function handleSubmit() {
    if (!letterType) return;
    setSubmitting(true);
    setError("");

    const payload: WizardData = {
      senderInfo: sender,
      recipientInfo: recipient,
      state,
      situation,
      amountDemanded: parseFloat(amountDemanded) || 0,
      deadlineDays: parseInt(deadlineDays) || 30,
      letterType,
    };

    try {
      const res = await fetch("/api/letters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to generate letter");
      const { id } = await res.json();
      router.push(`/letters/${id}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="font-semibold text-gray-900 text-lg tracking-tight">Henry</a>
          <span className="text-sm text-gray-400">Demand Letter Wizard</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <StepIndicator current={step} />

        {/* Step 1: Letter Type */}
        {step === "type" && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">What&apos;s your situation?</h1>
            <p className="text-gray-500 mb-6">Choose the type of demand letter you need.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LETTER_TYPES.map((t) => (
                <button
                  key={t.slug}
                  onClick={() => { setLetterType(t.slug); setStep("sender"); }}
                  className="flex items-center gap-3 border border-gray-200 bg-white rounded-xl p-4 text-left hover:border-blue-400 hover:shadow-sm transition-all"
                >
                  <span className="text-2xl">{t.icon}</span>
                  <span className="font-medium text-gray-900">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Sender Info */}
        {step === "sender" && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Your information</h1>
            <p className="text-gray-500 mb-6">This will appear as the sender on your letter.</p>
            <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
              <Field label="Full Name" name="name" value={sender.name} onChange={(v) => updateSender("name", v)} placeholder="Jane Smith" required />
              <Field label="Street Address" name="address" value={sender.address} onChange={(v) => updateSender("address", v)} placeholder="456 Oak Avenue" required />
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <Field label="City" name="city" value={sender.city} onChange={(v) => updateSender("city", v)} placeholder="Springfield" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State <span className="text-red-500">*</span></label>
                  <select
                    value={sender.state}
                    onChange={(e) => { updateSender("state", e.target.value); setState(e.target.value); }}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">State</option>
                    {US_STATES.map(([abbr, name]) => (
                      <option key={abbr} value={abbr}>{abbr} — {name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Field label="ZIP" name="zip" value={sender.zip} onChange={(v) => updateSender("zip", v)} placeholder="62701" required />
                </div>
              </div>
              <Field label="Email" name="email" value={sender.email} onChange={(v) => updateSender("email", v)} type="email" placeholder="jane@example.com" required />
              <Field label="Phone" name="phone" value={sender.phone} onChange={(v) => updateSender("phone", v)} type="tel" placeholder="(555) 555-5555" required />
            </div>
            <div className="flex justify-between mt-6">
              <button onClick={() => setStep("type")} className="text-sm text-gray-500 hover:text-gray-900">← Back</button>
              <button
                onClick={() => setStep("recipient")}
                disabled={!sender.name || !sender.address || !sender.city || !sender.state || !sender.zip || !sender.email}
                className="bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Recipient */}
        {step === "recipient" && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Who are you writing to?</h1>
            <p className="text-gray-500 mb-6">Enter the recipient&apos;s contact details.</p>
            <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
              <Field label="Contact Name" name="name" value={recipient.name} onChange={(v) => updateRecipient("name", v)} placeholder="John Landlord / Customer Service Manager" required />
              <Field label="Company / Organization (optional)" name="company" value={recipient.company || ""} onChange={(v) => updateRecipient("company", v)} placeholder="ABC Property Management LLC" />
              <Field label="Street Address" name="address" value={recipient.address} onChange={(v) => updateRecipient("address", v)} placeholder="789 Elm Street" required />
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <Field label="City" name="city" value={recipient.city} onChange={(v) => updateRecipient("city", v)} placeholder="Springfield" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State <span className="text-red-500">*</span></label>
                  <select
                    value={recipient.state}
                    onChange={(e) => updateRecipient("state", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">State</option>
                    {US_STATES.map(([abbr, name]) => (
                      <option key={abbr} value={abbr}>{abbr} — {name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Field label="ZIP" name="zip" value={recipient.zip} onChange={(v) => updateRecipient("zip", v)} placeholder="62701" required />
                </div>
              </div>
            </div>
            <div className="flex justify-between mt-6">
              <button onClick={() => setStep("sender")} className="text-sm text-gray-500 hover:text-gray-900">← Back</button>
              <button
                onClick={() => setStep("situation")}
                disabled={!recipient.name || !recipient.address || !recipient.city || !recipient.state || !recipient.zip}
                className="bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Situation */}
        {step === "situation" && letterType && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Describe your situation</h1>
            <p className="text-gray-500 mb-6">Fill in the details. Be as specific as possible.</p>
            <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
              {SITUATION_FIELDS[letterType].map((field) => (
                <Field
                  key={field.name}
                  label={field.label}
                  name={field.name}
                  value={situation[field.name] || ""}
                  onChange={(v) => updateSituation(field.name, v)}
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                />
              ))}
              <div className="pt-2 border-t border-gray-100 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount You Are Demanding ($) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={amountDemanded}
                    onChange={(e) => setAmountDemanded(e.target.value)}
                    placeholder="1500"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Response Deadline (days from letter date)
                  </label>
                  <select
                    value={deadlineDays}
                    onChange={(e) => setDeadlineDays(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="14">14 days</option>
                    <option value="21">21 days</option>
                    <option value="30">30 days (recommended)</option>
                    <option value="45">45 days</option>
                    <option value="60">60 days</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-between mt-6">
              <button onClick={() => setStep("recipient")} className="text-sm text-gray-500 hover:text-gray-900">← Back</button>
              <button
                onClick={() => setStep("review")}
                disabled={!amountDemanded}
                className="bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Review →
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Review */}
        {step === "review" && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Review &amp; generate</h1>
            <p className="text-gray-500 mb-6">Confirm the details below, then generate your letter.</p>

            <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-100 mb-6">
              <div className="p-5">
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Letter Type</div>
                <div className="font-medium text-gray-900">{LETTER_TYPES.find(t => t.slug === letterType)?.label}</div>
              </div>
              <div className="p-5">
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">From</div>
                <div className="text-sm text-gray-700">
                  <div className="font-medium">{sender.name}</div>
                  <div>{sender.address}, {sender.city}, {sender.state} {sender.zip}</div>
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">To</div>
                <div className="text-sm text-gray-700">
                  <div className="font-medium">{recipient.name}</div>
                  {recipient.company && <div>{recipient.company}</div>}
                  <div>{recipient.address}, {recipient.city}, {recipient.state} {recipient.zip}</div>
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Demand</div>
                <div className="text-sm text-gray-700">
                  <div><span className="font-medium">Amount:</span> ${parseFloat(amountDemanded || "0").toLocaleString()}</div>
                  <div><span className="font-medium">Deadline:</span> {deadlineDays} days</div>
                  <div><span className="font-medium">State law:</span> {sender.state}</div>
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-4">
                {error}
              </div>
            )}

            <div className="flex justify-between">
              <button onClick={() => setStep("situation")} className="text-sm text-gray-500 hover:text-gray-900">← Back</button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {submitting ? "Generating..." : "Generate My Letter →"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function WizardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-400 text-sm">Loading...</div>
      </div>
    }>
      <WizardContent />
    </Suspense>
  );
}
