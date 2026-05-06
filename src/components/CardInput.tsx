"use client";

import { ChangeEvent, FocusEvent, FormEvent, useMemo, useState } from "react";
import { CardFormState, Currency, PaymentStatus } from "@/types";
import { formatCardNumber, formatExpiry } from "@/utils/formatters";
import {
  validateAmount,
  validateCardNumber,
  validateCardholderName,
  validateCVV,
  validateExpiry,
} from "@/utils/validation";

type CardInputProps = {
  formState: CardFormState;
  onFieldChange: (field: keyof CardFormState, value: string) => void;
  onSubmit: () => void;
  paymentStatus: PaymentStatus;
  attemptCount: number;
  maxRetries: number;
  onCvvFocusChange: (focused: boolean) => void;
};

type ErrorState = {
  cardholderName: string | null;
  cardNumber: string | null;
  expiry: string | null;
  cvv: string | null;
  amount: string | null;
};

type TouchedState = {
  cardholderName: boolean;
  cardNumber: boolean;
  expiry: boolean;
  cvv: boolean;
  amount: boolean;
};

const initialErrors: ErrorState = {
  cardholderName: null,
  cardNumber: null,
  expiry: null,
  cvv: null,
  amount: null,
};

const initialTouched: TouchedState = {
  cardholderName: false,
  cardNumber: false,
  expiry: false,
  cvv: false,
  amount: false,
};

export default function CardInput({
  formState,
  onFieldChange,
  onSubmit,
  paymentStatus,
  attemptCount,
  maxRetries,
  onCvvFocusChange,
}: CardInputProps) {
  const [errors, setErrors] = useState<ErrorState>(initialErrors);
  const [touched, setTouched] = useState<TouchedState>(initialTouched);

  const validators = useMemo(
    () => ({
      cardholderName: (value: string) => validateCardholderName(value),
      cardNumber: (value: string) => validateCardNumber(value),
      expiry: (value: string) => validateExpiry(value),
      cvv: (value: string) => validateCVV(value, formState.cardType),
      amount: (value: string) => validateAmount(value),
    }),
    [formState.cardType],
  );

  const runValidation = (field: keyof ErrorState, value: string) => {
    const error = validators[field](value);
    setErrors((previous) => ({ ...previous, [field]: error }));
    return error;
  };

  const handleBlur = (field: keyof ErrorState) => () => {
    setTouched((previous) => ({ ...previous, [field]: true }));
    const value = formState[field];
    runValidation(field, value);
  };

  const handleInputChange =
    (field: keyof ErrorState) => (event: ChangeEvent<HTMLInputElement>) => {
      let value = event.target.value;
      if (field === "cardNumber") {
        value = formatCardNumber(value, formState.cardType);
      }
      if (field === "expiry") {
        value = formatExpiry(value);
      }
      if (field === "cvv") {
        const maxLength = formState.cardType === "amex" ? 4 : 3;
        value = value.replace(/\D/g, "").slice(0, maxLength);
      }
      if (field === "amount") {
        value = value.replace(/[^\d.]/g, "");
      }

      onFieldChange(field, value);
      if (touched[field]) {
        runValidation(field, value);
      }
    };

  const handleCurrencyChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onFieldChange("currency", event.target.value as Currency);
  };

  const validateAll = (): boolean => {
    const nextErrors: ErrorState = {
      cardholderName: validateCardholderName(formState.cardholderName),
      cardNumber: validateCardNumber(formState.cardNumber),
      expiry: validateExpiry(formState.expiry),
      cvv: validateCVV(formState.cvv, formState.cardType),
      amount: validateAmount(formState.amount),
    };
    setErrors(nextErrors);
    setTouched({
      cardholderName: true,
      cardNumber: true,
      expiry: true,
      cvv: true,
      amount: true,
    });

    return Object.values(nextErrors).every((error) => error === null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateAll()) {
      return;
    }
    onSubmit();
  };

  const formIsValid = Object.values({
    cardholderName: validateCardholderName(formState.cardholderName),
    cardNumber: validateCardNumber(formState.cardNumber),
    expiry: validateExpiry(formState.expiry),
    cvv: validateCVV(formState.cvv, formState.cardType),
    amount: validateAmount(formState.amount),
  }).every((error) => error === null);

  const isProcessing = paymentStatus === "processing";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/40 bg-white/80 p-5 shadow-xl backdrop-blur-sm transition-all duration-300 dark:border-slate-700/60 dark:bg-slate-900/70"
    >
      <div>
        <label
          htmlFor="cardholderName"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Cardholder Name
        </label>
        <input
          id="cardholderName"
          type="text"
          value={formState.cardholderName}
          onChange={handleInputChange("cardholderName")}
          onBlur={handleBlur("cardholderName")}
          aria-describedby={errors.cardholderName ? "cardholderName-error" : undefined}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
        {errors.cardholderName && (
          <p id="cardholderName-error" className="mt-1 text-sm text-red-600">
            {errors.cardholderName}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="cardNumber"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Card Number
        </label>
        <div className="flex gap-2">
          <input
            id="cardNumber"
            type="text"
            value={formState.cardNumber}
            onChange={handleInputChange("cardNumber")}
            onBlur={handleBlur("cardNumber")}
            aria-describedby={errors.cardNumber ? "cardNumber-error" : undefined}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            placeholder="1234 5678 9012 3456"
          />
          <span className="rounded-md bg-slate-100 px-3 py-2 text-xs font-semibold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {formState.cardType}
          </span>
        </div>
        {errors.cardNumber && (
          <p id="cardNumber-error" className="mt-1 text-sm text-red-600">
            {errors.cardNumber}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="expiry"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Expiry (MM/YY)
          </label>
          <input
            id="expiry"
            type="text"
            value={formState.expiry}
            onChange={handleInputChange("expiry")}
            onBlur={handleBlur("expiry")}
            aria-describedby={errors.expiry ? "expiry-error" : undefined}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            placeholder="MM/YY"
          />
          {errors.expiry && (
            <p id="expiry-error" className="mt-1 text-sm text-red-600">
              {errors.expiry}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cvv"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            CVV
          </label>
          <input
            id="cvv"
            type="password"
            value={formState.cvv}
            onChange={handleInputChange("cvv")}
            onBlur={(event: FocusEvent<HTMLInputElement>) => {
              handleBlur("cvv")();
              onCvvFocusChange(false);
            }}
            onFocus={() => onCvvFocusChange(true)}
            aria-describedby={errors.cvv ? "cvv-error" : undefined}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            placeholder={formState.cardType === "amex" ? "1234" : "123"}
          />
          {errors.cvv && (
            <p id="cvv-error" className="mt-1 text-sm text-red-600">
              {errors.cvv}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="amount"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Amount
          </label>
          <input
            id="amount"
            type="text"
            inputMode="decimal"
            value={formState.amount}
            onChange={handleInputChange("amount")}
            onBlur={handleBlur("amount")}
            aria-describedby={errors.amount ? "amount-error" : undefined}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            placeholder="0.00"
          />
          {errors.amount && (
            <p id="amount-error" className="mt-1 text-sm text-red-600">
              {errors.amount}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="currency"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Currency
          </label>
          <select
            id="currency"
            value={formState.currency}
            onChange={handleCurrencyChange}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="INR">INR</option>
            <option value="USD">USD</option>
          </select>
        </div>
      </div>

      {attemptCount > 0 && (
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Attempt {attemptCount} of {maxRetries}
        </p>
      )}

      <button
        type="submit"
        disabled={!formIsValid || isProcessing}
        className="w-full rounded-md bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 font-semibold text-white transition-all duration-300 hover:scale-[1.01] hover:from-indigo-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:from-slate-400 disabled:to-slate-400"
      >
        {isProcessing ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
}
