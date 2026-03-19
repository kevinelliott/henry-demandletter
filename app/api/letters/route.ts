import { supabase } from "@/lib/supabase";
import { stateLaws } from "@/data/state-laws";
import {
  generateSecurityDepositLetter,
  generateRefundDemandLetter,
  generateDebtDisputeLetter,
  generateInsuranceLetter,
  generateContractBreachLetter,
  generateWarrantyLetter,
  generateBillingErrorLetter,
  generatePropertyDamageLetter,
} from "@/lib/letterTemplates";
import type { WizardData } from "@/types";
import { randomUUID } from "crypto";

export async function POST(request: Request) {
  let data: WizardData;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { letterType, state } = data;

  const stateLaw = stateLaws[state];
  if (!stateLaw) {
    return Response.json({ error: "Invalid state" }, { status: 400 });
  }

  let content: string;
  switch (letterType) {
    case "security-deposit":
      content = generateSecurityDepositLetter(data, stateLaw);
      break;
    case "refund-demand":
      content = generateRefundDemandLetter(data, stateLaw);
      break;
    case "debt-dispute":
      content = generateDebtDisputeLetter(data, stateLaw);
      break;
    case "insurance-dispute":
      content = generateInsuranceLetter(data, stateLaw);
      break;
    case "contract-breach":
      content = generateContractBreachLetter(data, stateLaw);
      break;
    case "warranty-claim":
      content = generateWarrantyLetter(data, stateLaw);
      break;
    case "billing-error":
      content = generateBillingErrorLetter(data, stateLaw);
      break;
    case "property-damage":
      content = generatePropertyDamageLetter(data, stateLaw);
      break;
    default:
      return Response.json({ error: "Invalid letter type" }, { status: 400 });
  }

  const shareToken = randomUUID();

  const { data: row, error } = await supabase
    .from("letters")
    .insert({
      type: letterType,
      state,
      sender_info: data.senderInfo,
      recipient_info: data.recipientInfo,
      situation: data.situation,
      amount_demanded: data.amountDemanded,
      deadline_days: data.deadlineDays,
      generated_content: content,
      share_token: shareToken,
    })
    .select("id")
    .single();

  if (error) {
    console.error("Supabase insert error:", error);
    return Response.json({ error: "Failed to save letter" }, { status: 500 });
  }

  return Response.json({ id: row.id, share_token: shareToken }, { status: 201 });
}
