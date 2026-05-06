"use client";

import { CardType } from "@/types";

type CardPreviewProps = {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  cardType: CardType;
  isCvvFocused: boolean;
};

function getCardTypeLabel(cardType: CardType): string {
  if (cardType === "visa") return "VISA";
  if (cardType === "mastercard") return "Mastercard";
  if (cardType === "amex") return "AMEX";
  return "Card";
}

function maskCardNumber(cardNumber: string, cardType: CardType): string {
  const digits = cardNumber.replace(/\D/g, "");
  const length = cardType === "amex" ? 15 : 16;
  const padded = (digits + "•".repeat(length)).slice(0, length);
  if (cardType === "amex") {
    return `${padded.slice(0, 4)} ${padded.slice(4, 10)} ${padded.slice(10, 15)}`;
  }

  return padded.replace(/(.{4})/g, "$1 ").trim();
}

export default function CardPreview({
  cardholderName,
  cardNumber,
  expiry,
  cvv,
  cardType,
  isCvvFocused,
}: CardPreviewProps) {
  const displayName = cardholderName.trim() || "CARDHOLDER NAME";
  const displayExpiry = expiry || "MM/YY";
  const displayCvv = cvv || "•••";
  const cardGradient =
    cardType === "visa"
      ? "from-blue-700 to-indigo-900"
      : cardType === "mastercard"
        ? "from-red-700 to-orange-600"
        : cardType === "amex"
          ? "from-emerald-700 to-teal-900"
          : "from-slate-700 to-slate-900";

  return (
    <div className="perspective-1000 w-full max-w-md">
      <div
        className={`relative h-56 w-full rounded-2xl shadow-xl transition-transform duration-500 [transform-style:preserve-3d] ${
          isCvvFocused ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${cardGradient} p-6 text-white [backface-visibility:hidden]`}
        >
          <div className="flex items-center justify-between">
            <div className="h-8 w-12 rounded bg-white/30" />
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
              {getCardTypeLabel(cardType)}
            </span>
          </div>

          <p className="mt-8 text-xl tracking-widest">{maskCardNumber(cardNumber, cardType)}</p>

          <div className="mt-8 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase text-white/75">Cardholder</p>
              <p className="text-sm font-medium">{displayName}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-white/75">Expires</p>
              <p className="text-sm font-medium">{displayExpiry}</p>
            </div>
          </div>
        </div>

        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${cardGradient} p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]`}
        >
          <div className="mt-4 h-10 w-full bg-black/70" />
          <div className="mt-6 rounded bg-white/90 p-2 text-right text-slate-900">
            <p className="text-xs uppercase">CVV</p>
            <p className="text-lg tracking-widest">{displayCvv}</p>
          </div>
          <p className="mt-8 text-right text-xs text-white/75">{getCardTypeLabel(cardType)}</p>
        </div>
      </div>
    </div>
  );
}
