import { NextResponse } from "next/server";

type PayRequestBody = {
  transactionId: string;
  amount: string;
  currency: "INR" | "USD";
};

export async function POST(request: Request) {
  const { transactionId, amount, currency } = (await request.json()) as PayRequestBody;

  if (!transactionId || !amount || !currency) {
    return NextResponse.json(
      { status: "failed", reason: "Invalid request payload." },
      { status: 400 },
    );
  }

  const randomResult = Math.random();

  if (randomResult < 0.15) {
    await new Promise((resolve) => setTimeout(resolve, 8000));
    return NextResponse.json({ status: "timeout", transactionId });
  }

  if (randomResult < 0.4) {
    return NextResponse.json({
      status: "failed",
      reason: "Insufficient funds",
      transactionId,
    });
  }

  return NextResponse.json({ status: "success", transactionId });
}
