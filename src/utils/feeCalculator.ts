export interface FeeBreakdown {
  platformFee: number;    // 1%
  processingFee: number;  // Stripe fee
  totalFee: number;       // platform + stripe
  finalAmount: number;    // user receives
}

export const PLATFORM_FEE_PERCENT = 0.01;
export const STRIPE_PERCENT = 0.029;
export const STRIPE_FIXED_FEE = 0.3; // in cent

export function calculateFees(amount: number): FeeBreakdown {
  if (!amount || amount <= 0) {
    return {
      platformFee: 0,
      processingFee: 0,
      totalFee: 0,
      finalAmount: 0,
    };
  }

  // 1️⃣ Platform fee (3%)
  const platformFee = +(amount * PLATFORM_FEE_PERCENT).toFixed(2);

  // 2️⃣ Remaining balance
  const remaining = +(amount - platformFee).toFixed(2);

  // 3️⃣ Stripe fee
  const processingFee = +(
    remaining * STRIPE_PERCENT +
    STRIPE_FIXED_FEE
  ).toFixed(2);

  // 4️⃣ Totals
  const totalFee = +(platformFee + processingFee).toFixed(2);
  const finalAmount = +(amount - totalFee).toFixed(2);

  return {
    platformFee,     // 1.53
    processingFee,   // 1.73
    totalFee,        // 3.26
    finalAmount,     // 47.74
  };
}
