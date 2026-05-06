import { CardType } from "@/types";

export function detectCardType(num: string): CardType {
  const digits = num.replace(/\D/g, "");
  if (digits.startsWith("4")) {
    return "visa";
  }

  if (digits.startsWith("2") || digits.startsWith("5")) {
    return "mastercard";
  }

  if (digits.startsWith("34") || digits.startsWith("37")) {
    return "amex";
  }

  return "unknown";
}

export function formatCardNumber(value: string, cardType: CardType): string {
  const digits = value.replace(/\D/g, "");
  if (cardType === "amex") {
    const part1 = digits.slice(0, 4);
    const part2 = digits.slice(4, 10);
    const part3 = digits.slice(10, 15);
    return [part1, part2, part3].filter(Boolean).join(" ");
  }

  return digits
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ")
    .trim();
}

export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) {
    return digits;
  }

  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}
