import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PaymentStatus } from "@/types";

type PaymentState = {
  status: PaymentStatus;
  currentTransactionId: string | null;
  attemptCount: number;
  failureReason: string | null;
};

const initialState: PaymentState = {
  status: "idle",
  currentTransactionId: null,
  attemptCount: 0,
  failureReason: null,
};

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    setStatus: (state, action: PayloadAction<PaymentStatus>) => {
      state.status = action.payload;
    },
    setTransactionId: (state, action: PayloadAction<string | null>) => {
      state.currentTransactionId = action.payload;
    },
    incrementAttempt: (state) => {
      state.attemptCount += 1;
    },
    setFailureReason: (state, action: PayloadAction<string | null>) => {
      state.failureReason = action.payload;
    },
    resetPayment: (state) => {
      state.status = "idle";
      state.currentTransactionId = null;
      state.attemptCount = 0;
      state.failureReason = null;
    },
  },
});

export const {
  setStatus,
  setTransactionId,
  incrementAttempt,
  setFailureReason,
  resetPayment,
} = paymentSlice.actions;

export default paymentSlice.reducer;
