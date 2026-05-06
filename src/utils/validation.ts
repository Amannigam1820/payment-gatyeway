import { CardType } from "@/types";

export function validateCardholderName(name: string): string | null {
  if (!name.trim()) {
    return "Cardholder name is required.";
  }

  if (name.trim().length < 2) {
    return "Cardholder name must be at least 2 characters.";
  }

  return null;
}

export function validateCardNumber(num: string): string | null {
  const digits = num.replace(/\D/g, "");
  if (!digits) {
    return "Card number is required.";
  }

  const isAmex = digits.startsWith("34") || digits.startsWith("37");
  const expectedLength = isAmex ? 15 : 16;
  if (digits.length !== expectedLength) {
    return isAmex
      ? "American Express card number must be 15 digits."
      : "Card number must be 16 digits.";
  }

  return null;
}

export function validateExpiry(expiry: string): string | null {
  if (!expiry.trim()) {
    return "Expiry date is required.";
  }

  if (!/^\d{2}\/\d{2}$/.test(expiry)) {
    return "Expiry must be in MM/YY format.";
  }

  const [monthString, yearString] = expiry.split("/");
  const month = Number.parseInt(monthString, 10);
  const year = Number.parseInt(`20${yearString}`, 10);

  if (month < 1 || month > 12) {
    return "Expiry month must be between 01 and 12.";
  }

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return "Card has expired.";
  }

  return null;
}

export function validateCVV(cvv: string, cardType: CardType): string | null {
  if (!cvv.trim()) {
    return "CVV is required.";
  }

  const expectedLength = cardType === "amex" ? 4 : 3;
  if (!new RegExp(`^\\d{${expectedLength}}$`).test(cvv)) {
    return `CVV must be ${expectedLength} digits.`;
  }

  return null;
}

export function validateAmount(amount: string): string | null {
  if (!amount.trim()) {
    return "Amount is required.";
  }

  const value = Number.parseFloat(amount);
  if (Number.isNaN(value) || value <= 0) {
    return "Amount must be greater than 0.";
  }

  if (value > 1000000) {
    return "Amount exceeds the allowed limit.";
  }

  return null;
}
