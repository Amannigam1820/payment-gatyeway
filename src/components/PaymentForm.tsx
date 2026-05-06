"use client";

import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import CardInput from "@/components/CardInput";
import CardPreview from "@/components/CardPreview";
import StatusScreen from "@/components/StatusScreen";
import { useCardDetection } from "@/hooks/useCardDetection";
import { MAX_RETRIES, usePayment } from "@/hooks/usePayment";
import { RootState } from "@/store";
import { CardFormState, PaymentPayload } from "@/types";

const initialFormState: CardFormState = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  amount: "",
  currency: "INR",
  cardType: "unknown",
};

export default function PaymentForm() {
  const [formState, setFormState] = useState<CardFormState>(initialFormState);
  const [isCvvFocused, setIsCvvFocused] = useState(false);
  const detectedCardType = useCardDetection(formState.cardNumber);
  const { submitPayment, retryPayment, canRetry, attemptCount } = usePayment();
  const paymentState = useSelector((state: RootState) => state.payment);

  const mergedFormState = useMemo(
    () => ({ ...formState, cardType: detectedCardType }),
    [detectedCardType, formState],
  );

  const handleFieldChange = (field: keyof CardFormState, value: string) => {
    setFormState((previous) => ({
      ...previous,
      [field]: value,
      cardType: field === "cardNumber" ? detectedCardType : previous.cardType,
    }));
  };

  const handleSubmit = async () => {
    const payload: PaymentPayload = {
      transactionId: paymentState.currentTransactionId ?? "",
      cardholderName: mergedFormState.cardholderName,
      cardNumber: mergedFormState.cardNumber,
      expiry: mergedFormState.expiry,
      cvv: mergedFormState.cvv,
      amount: mergedFormState.amount,
      currency: mergedFormState.currency,
    };
    await submitPayment(payload);
  };

  const shouldShowStatus =
    paymentState.status !== "idle" && paymentState.status !== "processing";

  if (shouldShowStatus) {
    return (
      <div className="animate-[fadeIn_0.35s_ease-out]">
        <StatusScreen
          status={paymentState.status}
          transactionId={paymentState.currentTransactionId}
          amount={mergedFormState.amount}
          currency={mergedFormState.currency}
          failureReason={paymentState.failureReason}
          attemptCount={attemptCount}
          maxRetries={MAX_RETRIES}
          canRetry={canRetry}
          onRetry={retryPayment}
        />
      </div>
    );
  }

  return (
    <section className="space-y-5 animate-[fadeIn_0.35s_ease-out]">
      <CardPreview
        cardholderName={mergedFormState.cardholderName}
        cardNumber={mergedFormState.cardNumber}
        expiry={mergedFormState.expiry}
        cvv={mergedFormState.cvv}
        cardType={detectedCardType}
        isCvvFocused={isCvvFocused}
      />

      <CardInput
        formState={mergedFormState}
        onFieldChange={handleFieldChange}
        onSubmit={handleSubmit}
        paymentStatus={paymentState.status}
        attemptCount={attemptCount}
        maxRetries={MAX_RETRIES}
        onCvvFocusChange={setIsCvvFocused}
      />
    </section>
  );
}
