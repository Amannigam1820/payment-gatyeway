"use client";

import { useMemo } from "react";
import { CardType } from "@/types";
import { detectCardType } from "@/utils/formatters";

export function useCardDetection(rawCardNumber: string): CardType {
  return useMemo(() => detectCardType(rawCardNumber), [rawCardNumber]);
}
