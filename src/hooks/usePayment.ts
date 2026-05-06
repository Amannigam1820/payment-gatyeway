"use client";

import { useCallback, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import {
  incrementAttempt,
  setFailureReason,
  setStatus,
  setTransactionId,
} from "@/store/paymentSlice";
import { addTransaction } from "@/store/transactionSlice";
import { PaymentPayload, Transaction } from "@/types";
import { saveTransactions } from "@/utils/storage";

export const MAX_RETRIES = 3;

type ApiResponse = {
  status: "success" | "failed" | "timeout";
  reason?: string;
  transactionId?: string;
};

export function usePayment() {
  const dispatch = useDispatch<AppDispatch>();
  const { attemptCount, currentTransactionId } = useSelector(
    (state: RootState) => state.payment,
  );
  const transactions = useSelector((state: RootState) => state.transactions.transactions);
  const lastPayloadRef = useRef<PaymentPayload | null>(null);

  const submitPayment = useCallback(
    async (payload: PaymentPayload) => {
      const transactionId = currentTransactionId ?? crypto.randomUUID();
      if (!currentTransactionId) {
        dispatch(setTransactionId(transactionId));
      }

      const nextPayload: PaymentPayload = { ...payload, transactionId };
      lastPayloadRef.current = nextPayload;

      dispatch(setStatus("processing"));
      dispatch(setFailureReason(null));
      dispatch(incrementAttempt());

      const nextAttempt = attemptCount + 1;
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 6000);

      try {
        const response = await fetch("/api/pay", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            transactionId,
            amount: nextPayload.amount,
            currency: nextPayload.currency,
          }),
          signal: controller.signal,
        });

        const data = (await response.json()) as ApiResponse;
        const timestamp = new Date().toISOString();

        if (data.status === "success") {
          dispatch(setStatus("success"));
          const transaction: Transaction = {
            id: transactionId,
            amount: nextPayload.amount,
            currency: nextPayload.currency,
            status: "success",
            timestamp,
            attempts: nextAttempt,
          };
          const updatedTransactions = [transaction, ...transactions];
          dispatch(addTransaction(transaction));
          saveTransactions(updatedTransactions);
          return;
        }

        if (data.status === "failed") {
          const failureMessage = data.reason ?? "Payment could not be processed.";
          dispatch(setStatus("failed"));
          dispatch(setFailureReason(failureMessage));
          const transaction: Transaction = {
            id: transactionId,
            amount: nextPayload.amount,
            currency: nextPayload.currency,
            status: "failed",
            timestamp,
            failureReason: failureMessage,
            attempts: nextAttempt,
          };
          const updatedTransactions = [transaction, ...transactions];
          dispatch(addTransaction(transaction));
          saveTransactions(updatedTransactions);
          return;
        }

        dispatch(setStatus("timeout"));
        const transaction: Transaction = {
          id: transactionId,
          amount: nextPayload.amount,
          currency: nextPayload.currency,
          status: "timeout",
          timestamp,
          attempts: nextAttempt,
        };
        const updatedTransactions = [transaction, ...transactions];
        dispatch(addTransaction(transaction));
        saveTransactions(updatedTransactions);
      } catch (error: unknown) {
        const timestamp = new Date().toISOString();
        if (error instanceof DOMException && error.name === "AbortError") {
          dispatch(setStatus("timeout"));
          const transaction: Transaction = {
            id: transactionId,
            amount: nextPayload.amount,
            currency: nextPayload.currency,
            status: "timeout",
            timestamp,
            attempts: nextAttempt,
          };
          const updatedTransactions = [transaction, ...transactions];
          dispatch(addTransaction(transaction));
          saveTransactions(updatedTransactions);
          return;
        }

        const failureMessage = "Network issue detected. Please try again.";
        dispatch(setStatus("failed"));
        dispatch(setFailureReason(failureMessage));
        const transaction: Transaction = {
          id: transactionId,
          amount: nextPayload.amount,
          currency: nextPayload.currency,
          status: "failed",
          timestamp,
          failureReason: failureMessage,
          attempts: nextAttempt,
        };
        const updatedTransactions = [transaction, ...transactions];
        dispatch(addTransaction(transaction));
        saveTransactions(updatedTransactions);
      } finally {
        clearTimeout(timeoutId);
      }
    },
    [attemptCount, currentTransactionId, dispatch, transactions],
  );

  const retryPayment = useCallback(async () => {
    if (attemptCount >= MAX_RETRIES || !lastPayloadRef.current) {
      return;
    }

    await submitPayment(lastPayloadRef.current);
  }, [attemptCount, submitPayment]);

  return {
    submitPayment,
    retryPayment,
    canRetry: attemptCount < MAX_RETRIES,
    attemptCount,
    MAX_RETRIES,
  };
}
