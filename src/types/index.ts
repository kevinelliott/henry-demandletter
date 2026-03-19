export type LetterType =
  | "security-deposit"
  | "refund-demand"
  | "debt-dispute"
  | "insurance-dispute"
  | "contract-breach"
  | "warranty-claim"
  | "billing-error"
  | "property-damage";

export interface SenderInfo {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  email: string;
  phone: string;
}

export interface RecipientInfo {
  name: string;
  company?: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export interface WizardData {
  senderInfo: SenderInfo;
  recipientInfo: RecipientInfo;
  state: string;
  situation: Record<string, string | number>;
  amountDemanded: number;
  deadlineDays: number;
  letterType: LetterType;
}

export interface Letter {
  id: string;
  type: LetterType;
  state: string;
  sender_info: SenderInfo;
  recipient_info: RecipientInfo;
  situation: Record<string, string | number>;
  amount_demanded: number;
  deadline_days: number;
  generated_content: string;
  share_token: string;
  created_at: string;
}
