import type { WizardData } from "@/types";
import type { StateLaw } from "@/data/state-laws";

function formatDate(date: Date = new Date()): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function senderBlock(data: WizardData): string {
  const { senderInfo } = data;
  return `${senderInfo.name}
${senderInfo.address}
${senderInfo.city}, ${senderInfo.state} ${senderInfo.zip}
${senderInfo.phone}
${senderInfo.email}`;
}

function recipientBlock(data: WizardData): string {
  const { recipientInfo } = data;
  const lines = [recipientInfo.name];
  if (recipientInfo.company) lines.push(recipientInfo.company);
  lines.push(recipientInfo.address);
  lines.push(`${recipientInfo.city}, ${recipientInfo.state} ${recipientInfo.zip}`);
  return lines.join("\n");
}

function deadlineDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return formatDate(d);
}

export function generateSecurityDepositLetter(
  data: WizardData,
  stateLaw: StateLaw
): string {
  const { senderInfo, recipientInfo, situation, amountDemanded, deadlineDays } = data;
  const deadline = deadlineDate(deadlineDays);
  const sd = stateLaw.securityDeposit;

  const depositAmount = formatCurrency(Number(situation.depositAmount) || amountDemanded);
  const returnedAmount = Number(situation.returnedAmount) || 0;
  const balance = formatCurrency(
    Number(situation.depositAmount) - returnedAmount || amountDemanded
  );

  return `${senderBlock(data)}

${formatDate()}

VIA CERTIFIED MAIL, RETURN RECEIPT REQUESTED

${recipientBlock(data)}

Re:    Demand for Return of Security Deposit — ${senderInfo.name}
       Tenancy at: ${situation.propertyAddress || senderInfo.address}

Dear ${recipientInfo.name}:

This letter constitutes a formal legal demand for the immediate return of my security deposit in the amount of ${formatCurrency(amountDemanded)}.

STATEMENT OF FACTS

I was a tenant at the above-referenced property${situation.moveInDate ? ` from ${situation.moveInDate}` : ""}${situation.moveOutDate ? ` through ${situation.moveOutDate}` : ""}. Upon vacating the premises, I left the property in the same condition as when I moved in, less ordinary wear and tear.

I paid a security deposit in the amount of ${depositAmount}. To date, ${returnedAmount > 0 ? `you have returned only ${formatCurrency(returnedAmount)}, leaving an unpaid balance of ${balance}` : `you have failed to return any portion of this deposit`}. You have not provided a written itemization of any lawful deductions within the time required by law.

APPLICABLE LAW

Under ${sd.statute}, landlords in ${stateLaw.name} are required to return a tenant's security deposit within ${sd.returnDays} after the tenancy ends. Where a landlord fails to comply with this statutory requirement, the tenant is entitled to ${sd.penalty}.

${stateLaw.consumerProtection.name} (${stateLaw.consumerProtection.statute}) may also apply to this conduct.${stateLaw.consumerProtection.trebleDamages ? " Violations under this Act may entitle the prevailing party to treble damages." : ""}

DEMAND

By this letter, I formally demand that you remit payment in the amount of ${formatCurrency(amountDemanded)} no later than ${deadline} (${deadlineDays} days from the date of this letter).

Should you fail to comply with this demand by the stated deadline, I will pursue all available legal remedies, including but not limited to filing suit in ${stateLaw.name} ${stateLaw.smallClaims.statute.includes("Small") || stateLaw.smallClaims.limit <= 10000 ? "Small Claims Court" : "civil court"} for the full amount owed plus statutory penalties, court costs, and reasonable attorney fees as permitted under ${sd.statute}.

This letter shall serve as notice as required by applicable law. I trust that you will resolve this matter promptly and without the need for litigation.

Sincerely,



${senderInfo.name}

Enclosures: Copy of Lease Agreement; Move-In/Move-Out Checklist; Proof of Payment of Security Deposit`;
}

export function generateRefundDemandLetter(
  data: WizardData,
  stateLaw: StateLaw
): string {
  const { senderInfo, recipientInfo, situation, amountDemanded, deadlineDays } = data;
  const deadline = deadlineDate(deadlineDays);
  const cp = stateLaw.consumerProtection;

  return `${senderBlock(data)}

${formatDate()}

VIA CERTIFIED MAIL, RETURN RECEIPT REQUESTED

${recipientBlock(data)}

Re:    Formal Demand for Refund — ${situation.itemDescription || "Purchase"}
       Purchase Date: ${situation.purchaseDate || "See records"}
       Transaction Amount: ${formatCurrency(amountDemanded)}

Dear ${recipientInfo.name}:

I am writing to formally demand a full refund in the amount of ${formatCurrency(amountDemanded)} for ${situation.itemDescription || "goods or services"} purchased from ${recipientInfo.company || recipientInfo.name}.

STATEMENT OF FACTS

On or about ${situation.purchaseDate || "the date of purchase"}, I purchased ${situation.itemDescription || "the item or service in question"} from ${recipientInfo.company || recipientInfo.name} for ${formatCurrency(amountDemanded)}.${situation.reasonDenied ? ` Despite requesting a refund, you have refused on the grounds that ${situation.reasonDenied}.` : " The product or service did not perform as represented and I am entitled to a refund."} This refusal is without legal justification and violates my consumer rights under applicable law.

APPLICABLE LAW

Under the ${cp.name} (${cp.statute}), unfair or deceptive acts and practices in the conduct of trade or commerce are prohibited. Your failure to honor this refund request constitutes an unfair and deceptive trade practice.${cp.trebleDamages ? " Upon a finding of a willful violation, a prevailing plaintiff may be entitled to treble damages." : ""}

Additionally, to the extent this transaction involved representations about the quality or characteristics of goods or services that proved false, additional statutory remedies may apply.

DEMAND

I demand immediate refund of ${formatCurrency(amountDemanded)} on or before ${deadline}. Payment should be made by check payable to ${senderInfo.name} and mailed to the address above, or by another method mutually agreed upon.

If I do not receive the requested refund by the above deadline, I intend to pursue all available remedies including filing a complaint with the ${stateLaw.name} Attorney General's Consumer Protection Division, initiating a chargeback through my financial institution where applicable, and filing suit in ${stateLaw.name} court seeking a refund plus ${cp.trebleDamages ? "treble damages, " : ""}court costs, and attorney fees as authorized by ${cp.statute}.

I urge you to resolve this matter without the expense and disruption of litigation.

Sincerely,



${senderInfo.name}`;
}

export function generateDebtDisputeLetter(
  data: WizardData,
  stateLaw: StateLaw
): string {
  const { senderInfo, recipientInfo, situation, amountDemanded, deadlineDays } = data;
  const deadline = deadlineDate(deadlineDays);

  return `${senderBlock(data)}

${formatDate()}

VIA CERTIFIED MAIL, RETURN RECEIPT REQUESTED

${recipientBlock(data)}

Re:    Notice of Debt Dispute${situation.accountNumber ? ` — Account No. ${situation.accountNumber}` : ""}
       Alleged Creditor: ${situation.creditorName || recipientInfo.company || recipientInfo.name}
       Disputed Amount: ${formatCurrency(Number(situation.debtAmount) || amountDemanded)}

Dear ${recipientInfo.name}:

Pursuant to 15 U.S.C. §1692g of the Fair Debt Collection Practices Act and all applicable state laws, I hereby formally dispute the alleged debt described above.

NOTICE OF DISPUTE

I dispute the validity of this alleged debt in its entirety${situation.disputeReason ? ` on the following grounds: ${situation.disputeReason}` : ""}. I do not acknowledge owing this debt, and I demand verification as described below.

As required by the Fair Debt Collection Practices Act, you must:

1. Cease all collection activity until the debt is verified;
2. Provide written verification of the debt, including the amount alleged to be owed and the name and address of the original creditor;
3. Provide a copy of any judgment, if applicable; and
4. Provide verification that you are licensed to collect debts in ${stateLaw.name}.

APPLICABLE LAW

The Fair Debt Collection Practices Act (15 U.S.C. §1692 et seq.) prohibits debt collectors from engaging in abusive, unfair, or deceptive practices. Failure to comply with a timely dispute notice constitutes a violation of federal law.

The ${stateLaw.consumerProtection.name} (${stateLaw.consumerProtection.statute}) provides additional protections against deceptive collection practices under ${stateLaw.name} law.

DEMAND

You are hereby directed to cease and desist all collection activity on this alleged account immediately. If you believe this debt is valid, you must provide the verification documents described above by ${deadline}.

If you continue collection activity without providing adequate verification, or if the alleged debt proves to be erroneous, I will pursue all available remedies under federal and state law, including seeking statutory damages, actual damages, and attorney fees as authorized by 15 U.S.C. §1692k.

Do not contact me by telephone. All further correspondence must be in writing to the address above.

Sincerely,



${senderInfo.name}`;
}

export function generateInsuranceLetter(
  data: WizardData,
  stateLaw: StateLaw
): string {
  const { senderInfo, recipientInfo, situation, amountDemanded, deadlineDays } = data;
  const deadline = deadlineDate(deadlineDays);

  return `${senderBlock(data)}

${formatDate()}

VIA CERTIFIED MAIL, RETURN RECEIPT REQUESTED

${recipientBlock(data)}

Re:    Formal Demand for Payment of Insurance Claim
       Policy Number: ${situation.policyNumber || "[Policy Number]"}
       Claim Number: ${situation.claimNumber || "[Claim Number]"}
       Date of Loss: ${situation.incidentDate || "[Date of Loss]"}
       Amount in Dispute: ${formatCurrency(amountDemanded)}

Dear ${recipientInfo.name}:

I write to formally demand payment of ${formatCurrency(amountDemanded)} under the above-referenced insurance policy. Your refusal to honor this legitimate claim constitutes bad faith and a breach of your contractual obligations.

STATEMENT OF FACTS

On or about ${situation.incidentDate || "the date of loss"}, I suffered a covered loss under Policy No. ${situation.policyNumber || "[Policy Number]"}. I timely filed Claim No. ${situation.claimNumber || "[Claim Number]"} for ${formatCurrency(amountDemanded)} in covered damages.${situation.denialReason ? ` You denied this claim citing: "${situation.denialReason}." This basis for denial is without merit and is not supported by the policy terms or applicable law.` : " You have failed to pay or deny this claim within the time required by law."}

APPLICABLE LAW

Under ${stateLaw.insurance.badFaithStatute}, insurers have a duty to act in good faith and deal fairly with their policyholders. This duty includes promptly investigating claims, providing reasonable explanations for any denial, and paying valid claims without delay.

The ${stateLaw.consumerProtection.name} (${stateLaw.consumerProtection.statute}) also prohibits deceptive and unfair practices in the insurance context.

Violation of these statutes may expose your company to liability for the policy benefits owed, consequential damages, and potentially punitive damages in addition to interest and attorney fees.

DEMAND

I hereby demand payment of ${formatCurrency(amountDemanded)} on or before ${deadline}. This demand is made pursuant to applicable insurance statutes and constitutes notice for all purposes required by law in ${stateLaw.name}.

Should you fail to tender payment by the stated deadline, I will immediately pursue all legal remedies available, including filing a civil action for breach of contract, insurance bad faith, and violations of applicable consumer protection statutes. I will also file a formal complaint with the ${stateLaw.name} Department of Insurance.

I urge you to honor your obligations under this policy and resolve this matter immediately.

Sincerely,



${senderInfo.name}

Enclosures: Copy of Insurance Policy; Claim Documentation; Denial Letter (if applicable); Evidence of Loss`;
}

export function generateContractBreachLetter(
  data: WizardData,
  stateLaw: StateLaw
): string {
  const { senderInfo, recipientInfo, situation, amountDemanded, deadlineDays } = data;
  const deadline = deadlineDate(deadlineDays);

  return `${senderBlock(data)}

${formatDate()}

VIA CERTIFIED MAIL, RETURN RECEIPT REQUESTED

${recipientBlock(data)}

Re:    Notice of Breach of Contract and Demand for Damages
       Contract Date: ${situation.contractDate || "[Contract Date]"}
       Amount of Damages: ${formatCurrency(amountDemanded)}

Dear ${recipientInfo.name}:

This letter constitutes formal notice that you are in breach of your contractual obligations to me and a demand for payment of ${formatCurrency(amountDemanded)} in damages resulting from that breach.

STATEMENT OF FACTS

On or about ${situation.contractDate || "the date of contract formation"}, we entered into a binding agreement${situation.contractDescription ? ` pursuant to which ${situation.contractDescription}` : ""}. You have failed to perform your obligations under that agreement as follows: ${situation.breachDescription || "[description of breach]"}.

As a direct and proximate result of your breach, I have suffered damages in the amount of ${formatCurrency(amountDemanded)}, calculated as follows: ${situation.damageCalculation || `actual damages of ${formatCurrency(amountDemanded)}`}.

APPLICABLE LAW

Under the common law of contracts as recognized in ${stateLaw.name}, a material breach of contract entitles the non-breaching party to recover all foreseeable damages caused by the breach, including direct damages, consequential damages, and in appropriate circumstances, attorney fees.

The ${stateLaw.consumerProtection.name} (${stateLaw.consumerProtection.statute}) may also apply where your breach involves deceptive or unfair trade practices.${stateLaw.consumerProtection.trebleDamages ? " Treble damages may be available for willful violations." : ""}

DEMAND

I demand that you cure your breach and pay ${formatCurrency(amountDemanded)} in damages on or before ${deadline}. Alternatively, you may cure your breach by performing your contractual obligations in full by the stated deadline.

If you fail to comply, I will file suit in ${stateLaw.name} court seeking the full amount of my damages, plus pre- and post-judgment interest, court costs, and attorney fees to the extent permitted by the contract and applicable law. The small claims limit in ${stateLaw.name} is ${formatCurrency(stateLaw.smallClaims.limit)} under ${stateLaw.smallClaims.statute}.

I prefer to resolve this without litigation and hope to receive your prompt response.

Sincerely,



${senderInfo.name}

Enclosures: Copy of Contract/Agreement; Evidence of Breach; Documentation of Damages`;
}

export function generateWarrantyLetter(
  data: WizardData,
  stateLaw: StateLaw
): string {
  const { senderInfo, recipientInfo, situation, amountDemanded, deadlineDays } = data;
  const deadline = deadlineDate(deadlineDays);

  return `${senderBlock(data)}

${formatDate()}

VIA CERTIFIED MAIL, RETURN RECEIPT REQUESTED

${recipientBlock(data)}

Re:    Warranty Claim and Demand for Repair, Replacement, or Refund
       Product: ${situation.productName || "[Product Name]"}
       Purchase Date: ${situation.purchaseDate || "[Purchase Date]"}
       Amount in Dispute: ${formatCurrency(amountDemanded)}

Dear ${recipientInfo.name}:

I am writing to formally assert my warranty rights and demand that you repair, replace, or refund the purchase price of the defective product described above.

STATEMENT OF FACTS

On or about ${situation.purchaseDate || "the date of purchase"}, I purchased ${situation.productName || "the product in question"} from ${recipientInfo.company || recipientInfo.name} for ${formatCurrency(amountDemanded)}. The product was sold with a warranty${situation.warrantyPeriod ? ` for a period of ${situation.warrantyPeriod}` : ""}.

The product has exhibited the following defect(s): ${situation.defectDescription || "[description of defect]"}. This defect renders the product unfit for its intended purpose and constitutes a breach of the express and/or implied warranty accompanying the product.

APPLICABLE LAW

Under the federal Magnuson-Moss Warranty Act (15 U.S.C. §2301 et seq.), if a product does not conform to an applicable written warranty, the warrantor must permit the consumer to elect among a refund of the purchase price, replacement, or repair within a reasonable time and without charge.

The Uniform Commercial Code as adopted in ${stateLaw.name} provides implied warranties of merchantability and fitness for a particular purpose that cannot be disclaimed in consumer transactions.

The ${stateLaw.consumerProtection.name} (${stateLaw.consumerProtection.statute}) further prohibits the sale of goods that do not conform to representations made at the time of sale.${stateLaw.consumerProtection.trebleDamages ? " Treble damages are available for willful violations." : ""}

DEMAND

I demand that you, within ${deadlineDays} days of this letter (by ${deadline}), provide one of the following remedies at your election: (1) complete repair of the defect at no cost to me; (2) full replacement of the product with a new, non-defective unit; or (3) a full refund of the purchase price of ${formatCurrency(amountDemanded)}.

Should you fail to respond with a satisfactory remedy by the stated deadline, I will pursue all available legal remedies including filing suit under the Magnuson-Moss Warranty Act, which provides for recovery of attorney fees, and under applicable ${stateLaw.name} law.

Sincerely,



${senderInfo.name}

Enclosures: Copy of Receipt/Proof of Purchase; Copy of Warranty; Photographs of Defect (if applicable)`;
}

export function generateBillingErrorLetter(
  data: WizardData,
  stateLaw: StateLaw
): string {
  const { senderInfo, recipientInfo, situation, amountDemanded, deadlineDays } = data;
  const deadline = deadlineDate(deadlineDays);

  const charged = formatCurrency(Number(situation.chargedAmount) || amountDemanded);
  const correct = formatCurrency(Number(situation.correctAmount) || 0);

  return `${senderBlock(data)}

${formatDate()}

VIA CERTIFIED MAIL, RETURN RECEIPT REQUESTED

${recipientBlock(data)}

Re:    Notice of Billing Error and Demand for Correction
       Statement Date: ${situation.statementDate || "[Statement Date]"}
       Amount Overcharged: ${formatCurrency(amountDemanded)}
       Account/Invoice: ${situation.accountNumber || "[Account/Invoice Number]"}

Dear ${recipientInfo.name}:

This letter constitutes formal notice of a billing error pursuant to the Fair Credit Billing Act (15 U.S.C. §1666 et seq.) and applicable ${stateLaw.name} consumer protection law, and demands immediate correction of the same.

STATEMENT OF FACTS

I have identified a billing error on my account statement dated ${situation.statementDate || "[statement date]"}. Your records reflect a charge of ${charged} for ${situation.errorDescription || "goods or services"}. The correct amount should be ${correct}. The resulting overcharge is ${formatCurrency(amountDemanded)}.

${situation.errorDescription ? `The nature of this error is as follows: ${situation.errorDescription}` : "This charge does not correspond to any goods or services I authorized or received."}

APPLICABLE LAW

The Fair Credit Billing Act (15 U.S.C. §1666 et seq.) requires creditors to investigate and resolve billing errors within specific timeframes. Failure to comply may result in forfeiture of the right to collect the disputed amount.

The ${stateLaw.consumerProtection.name} (${stateLaw.consumerProtection.statute}) prohibits deceptive acts and practices in connection with consumer billing.${stateLaw.consumerProtection.trebleDamages ? " Willful violations may result in treble damages." : ""}

DEMAND

I demand that you: (1) correct the billing error and credit my account in the amount of ${formatCurrency(amountDemanded)}; (2) provide written confirmation of this correction; and (3) cease any collection activity on the disputed amount pending investigation.

You must complete this correction on or before ${deadline}. Should you fail to act, I will file complaints with the Consumer Financial Protection Bureau, the ${stateLaw.name} Attorney General, and any applicable regulatory bodies, and will pursue legal action for recovery of the overcharged amount plus statutory damages, costs, and attorney fees.

Sincerely,



${senderInfo.name}

Enclosures: Copy of Billing Statement; Documentation Supporting Correct Amount`;
}

export function generatePropertyDamageLetter(
  data: WizardData,
  stateLaw: StateLaw
): string {
  const { senderInfo, recipientInfo, situation, amountDemanded, deadlineDays } = data;
  const deadline = deadlineDate(deadlineDays);

  return `${senderBlock(data)}

${formatDate()}

VIA CERTIFIED MAIL, RETURN RECEIPT REQUESTED

${recipientBlock(data)}

Re:    Demand for Compensation for Property Damage
       Date of Incident: ${situation.incidentDate || "[Date of Incident]"}
       Property Damaged: ${situation.propertyDescription || "[Description of Property]"}
       Amount of Damages: ${formatCurrency(amountDemanded)}

Dear ${recipientInfo.name}:

This letter constitutes a formal demand for compensation in the amount of ${formatCurrency(amountDemanded)} for damage to my property caused by your negligent or wrongful conduct.

STATEMENT OF FACTS

On or about ${situation.incidentDate || "the date of the incident"}, my property described as ${situation.propertyDescription || "[description of property]"} was damaged as a result of ${situation.causeOfDamage || "your negligent conduct"}. The damage sustained required repair or replacement at a cost of ${formatCurrency(amountDemanded)}, as documented in the attached estimates and/or invoices.

${situation.additionalFacts ? `Additional relevant facts are as follows: ${situation.additionalFacts}` : ""}

APPLICABLE LAW

Under the common law of negligence as recognized in ${stateLaw.name}, a person who causes damage to another's property through negligent or wrongful conduct is liable for the full cost of repair or replacement of the damaged property.

Where your conduct was willful, reckless, or constituted a deceptive or unfair trade practice, additional remedies may be available under the ${stateLaw.consumerProtection.name} (${stateLaw.consumerProtection.statute}).${stateLaw.consumerProtection.trebleDamages ? " Treble damages are available for willful violations." : ""}

DEMAND

I demand payment of ${formatCurrency(amountDemanded)} by ${deadline} to compensate me for the damage you have caused to my property. Payment should be made payable to ${senderInfo.name}.

If I do not receive payment or a written commitment to pay by the stated deadline, I will file suit in ${stateLaw.name} court without further notice. Under ${stateLaw.smallClaims.statute}, claims up to ${formatCurrency(stateLaw.smallClaims.limit)} may be filed in Small Claims Court. I will also seek pre-judgment interest, court costs, and any other relief to which I may be entitled.

I hope this matter can be resolved promptly and amicably.

Sincerely,



${senderInfo.name}

Enclosures: Photographs of Damage; Repair Estimates/Invoices; Any Relevant Correspondence`;
}
