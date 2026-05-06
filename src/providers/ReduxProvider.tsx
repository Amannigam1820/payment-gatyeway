"use client";

import { PropsWithChildren, useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";
import { loadTransactions } from "@/store/transactionSlice";
import { loadTransactions as loadTransactionsFromStorage } from "@/utils/storage";

export default function ReduxProvider({ children }: PropsWithChildren) {
  useEffect(() => {
    const persistedTransactions = loadTransactionsFromStorage();
    store.dispatch(loadTransactions(persistedTransactions));
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
