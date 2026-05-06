export type PaymentStatus = "idle" | "processing" | "success" | "failed" | "timeout";

export type CardType = "visa" | "mastercard" | "amex" | "unknown";

export type Currency = "INR" | "USD";

export type PaymentPayload = {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: string;
  currency: Currency;
};

export type Transaction = {
  id: string;
  amount: string;
  currency: Currency;
  status: PaymentStatus;
  timestamp: string;
  failureReason?: string;
  attempts: number;
};

export type CardFormState = {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: string;
  currency: Currency;
  cardType: CardType;
};
