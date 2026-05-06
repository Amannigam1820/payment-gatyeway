"use client";

import { useEffect, useMemo, useRef } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";
import { resetPayment } from "@/store/paymentSlice";
import { PaymentStatus } from "@/types";

type StatusScreenProps = {
  status: PaymentStatus;
  transactionId: string | null;
  amount: string;
  currency: string;
  failureReason: string | null;
  attemptCount: number;
  maxRetries: number;
  canRetry: boolean;
  onRetry: () => void;
};

export default function StatusScreen({
  status,
  transactionId,
  amount,
  currency,
  failureReason,
  attemptCount,
  maxRetries,
  canRetry,
  onRetry,
}: StatusScreenProps) {
  const dispatch = useDispatch<AppDispatch>();
  const primaryButtonRef = useRef<HTMLButtonElement>(null);
  const hasReachedMaxAttempts = attemptCount >= maxRetries;

  useEffect(() => {
    primaryButtonRef.current?.focus();
  }, [status, hasReachedMaxAttempts]);

  const statusBlock = useMemo(() => {
    if (status === "processing") {
      return {
        icon: "⏳",
        title: "Processing your payment...",
        description: "Please wait while we process your payment.",
      };
    }

    if (status === "success") {
      return {
        icon: "✅",
        title: "Payment Successful!",
        description: `Transaction ID: ${transactionId ?? "N/A"} | ${currency} ${amount}`,
      };
    }

    if (status === "timeout") {
      return {
        icon: "🕒",
        title: "Request timed out",
        description: "The payment request took too long.",
      };
    }

    return {
      icon: "❌",
      title: "Payment Failed",
      description: failureReason ?? "Unable to complete payment.",
    };
  }, [amount, currency, failureReason, status, transactionId]);

  return (
    <section
      className="rounded-2xl border border-white/40 bg-white/85 p-6 shadow-xl backdrop-blur-sm transition-colors duration-300 dark:border-slate-700/60 dark:bg-slate-900/75"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="text-center">
        <p className="text-5xl animate-bounce">{statusBlock.icon}</p>
        <h2 className="mt-3 text-xl font-semibold text-slate-900 dark:text-slate-100">{statusBlock.title}</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{statusBlock.description}</p>
        {(status === "failed" || status === "timeout") && (
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Attempt {attemptCount} of {maxRetries}
          </p>
        )}
      </div>

      <div className="mt-6 flex justify-center gap-3">
        {(status === "failed" || status === "timeout") && canRetry && !hasReachedMaxAttempts && (
          <button
            ref={primaryButtonRef}
            type="button"
            onClick={onRetry}
            className="rounded-md bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 font-medium text-white transition hover:scale-105"
          >
            Retry Payment
          </button>
        )}

        {(status === "success" || hasReachedMaxAttempts) && (
          <button
            ref={primaryButtonRef}
            type="button"
            onClick={() => dispatch(resetPayment())}
            className="rounded-md bg-slate-800 px-4 py-2 font-medium text-white transition hover:scale-105 hover:bg-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            New Payment
          </button>
        )}
      </div>

      {hasReachedMaxAttempts && (
        <p className="mt-4 text-center text-sm font-medium text-red-600">
          Maximum attempts reached. Please try again later.
        </p>
      )}
    </section>
  );
}
