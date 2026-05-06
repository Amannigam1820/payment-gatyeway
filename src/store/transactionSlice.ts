import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Transaction } from "@/types";

type TransactionState = {
  transactions: Transaction[];
  selectedTransaction: Transaction | null;
};

const initialState: TransactionState = {
  transactions: [],
  selectedTransaction: null,
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.transactions = [action.payload, ...state.transactions];
    },
    selectTransaction: (state, action: PayloadAction<Transaction | null>) => {
      state.selectedTransaction = action.payload;
    },
    loadTransactions: (state, action: PayloadAction<Transaction[]>) => {
      state.transactions = action.payload;
    },
  },
});

export const { addTransaction, selectTransaction, loadTransactions } =
  transactionSlice.actions;

export default transactionSlice.reducer;
