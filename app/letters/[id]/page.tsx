import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { Letter } from "@/types";
import PrintButton from "./PrintButton";

const LETTER_TYPE_LABELS: Record<string, string> = {
  "security-deposit": "Security Deposit Demand",
  "refund-demand": "Refund Demand",
  "debt-dispute": "Debt Dispute Notice",
  "insurance-dispute": "Insurance Claim Dispute",
  "contract-breach": "Notice of Breach of Contract",
  "warranty-claim": "Warranty Claim",
  "billing-error": "Billing Error Notice",
  "property-damage": "Property Damage Demand",
};

export default async function LetterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data, error } = await supabase
    .from("letters")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    notFound();
  }

  const letter = data as Letter;
  const typeLabel = LETTER_TYPE_LABELS[letter.type] || "Demand Letter";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar — hidden on print */}
      <header className="bg-white border-b border-gray-100 print:hidden">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="font-semibold text-gray-900 text-lg tracking-tight">Henry</a>
          <div className="flex items-center gap-3">
            <PrintButton />
            <a
              href="/wizard"
              className="text-sm font-medium bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              New letter
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8 print:px-0 print:py-0 print:max-w-none">
        {/* Meta bar — hidden on print */}
        <div className="mb-6 print:hidden">
          <div className="flex items-center gap-3 mb-1">
            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
              {typeLabel}
            </span>
            <span className="text-xs text-gray-400">
              Generated {new Date(letter.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </span>
          </div>
          <p className="text-sm text-gray-500">
            Print this letter and send it via certified mail, return receipt requested. Keep the tracking receipt for your records.
          </p>
        </div>

        {/* Letter */}
        <div
          className="bg-white border border-gray-200 rounded-xl p-10 shadow-sm print:shadow-none print:border-none print:rounded-none print:p-0"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          <pre
            className="whitespace-pre-wrap text-sm leading-relaxed text-gray-900"
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "14px",
              lineHeight: "1.8",
            }}
          >
            {letter.generated_content}
          </pre>
        </div>

        {/* Tips — hidden on print */}
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-5 print:hidden">
          <h3 className="font-semibold text-amber-900 mb-2 text-sm">Before you send</h3>
          <ul className="text-sm text-amber-800 space-y-1 list-disc list-inside">
            <li>Send via USPS Certified Mail with Return Receipt Requested — this creates a legal record of delivery.</li>
            <li>Keep a copy of the letter and the certified mail receipt for your records.</li>
            <li>If no response is received by the deadline, you may file in{" "}
              <strong>Small Claims Court</strong> without an attorney in most states.
            </li>
            <li>This letter is not legal advice. Consult an attorney for complex or high-value disputes.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
