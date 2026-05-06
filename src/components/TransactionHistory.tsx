"use client";

import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { selectTransaction } from "@/store/transactionSlice";
import { Transaction } from "@/types";

function formatDate(timestamp: string): string {
  return new Date(timestamp).toLocaleString();
}

function statusBadgeClass(status: Transaction["status"]): string {
  if (status === "success") return "bg-green-100 text-green-700";
  if (status === "failed") return "bg-red-100 text-red-700";
  if (status === "timeout") return "bg-orange-100 text-orange-700";
  return "bg-slate-100 text-slate-700";
}

export default function TransactionHistory() {
  const dispatch = useDispatch<AppDispatch>();
  const transactions = useSelector((state: RootState) => state.transactions.transactions);
  const selectedTransaction = useSelector(
    (state: RootState) => state.transactions.selectedTransaction,
  );

  const hasTransactions = transactions.length > 0;
  const list = useMemo(() => transactions, [transactions]);

  return (
    <section className="rounded-2xl border border-white/40 bg-white/80 p-5 shadow-xl backdrop-blur-sm transition-colors duration-300 dark:border-slate-700/60 dark:bg-slate-900/75 lg:h-[calc(100vh-6rem)] lg:overflow-hidden">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Transaction History</h2>

      {!hasTransactions && (
        <p className="mt-4 rounded-lg border border-dashed border-slate-300 p-4 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
          No transactions yet. Your completed payments will appear here.
        </p>
      )}

      {hasTransactions && (
        <ul className="mt-4 space-y-3 lg:max-h-[calc(100vh-13rem)] lg:overflow-y-auto lg:pr-2">
          {list.map((transaction) => (
            <li key={`${transaction.id}-${transaction.timestamp}`}>
              <button
                type="button"
                className="w-full rounded-lg border border-slate-200 p-3 text-left transition hover:scale-[1.01] hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                onClick={() => dispatch(selectTransaction(transaction))}
              >
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {transaction.id.slice(0, 8)}...
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {transaction.currency} {transaction.amount}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{formatDate(transaction.timestamp)}</p>
                <span
                  className={`mt-2 inline-block rounded-full px-2 py-1 text-xs font-semibold ${statusBadgeClass(transaction.status)}`}
                >
                  {transaction.status}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {selectedTransaction && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/80">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">Transaction Details</h3>
            <button
              type="button"
              aria-label="Close transaction details"
              onClick={() => dispatch(selectTransaction(null))}
              className="rounded px-2 py-1 text-sm text-slate-700 hover:bg-slate-200 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              ✕
            </button>
          </div>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">ID: {selectedTransaction.id}</p>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            Amount: {selectedTransaction.currency} {selectedTransaction.amount}
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-200">Status: {selectedTransaction.status}</p>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            Attempts: {selectedTransaction.attempts}
          </p>
          {selectedTransaction.failureReason && (
            <p className="text-sm text-red-600">Reason: {selectedTransaction.failureReason}</p>
          )}
        </div>
      )}
    </section>
  );
}
