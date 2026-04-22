import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/prisma";
import { protectAPI } from "@/lib/api-check";
import { calculateFees } from "@/utils/feeCalculator";

export async function POST(req: NextRequest) {
  try {
    const { errorResponse } = await protectAPI();
    if (errorResponse) return errorResponse;

    const body = await req.json();
    const { designerId, amount, currency, notes } = body;

    if (!designerId || !amount) {
      return NextResponse.json(
        { error: "designerId and amount are required" },
        { status: 400 }
      );
    }

    const designerAccount = await prisma.designerAccount.findFirst({
      where: { royalId: designerId },
    });

    if (!designerAccount) {
      return NextResponse.json(
        { error: "Payout account not setup for this account" },
        { status: 404 }
      );
    }

    if (!designerAccount.payoutsEnabled) {
      return NextResponse.json(
        { error: "Payouts not enabled for this account" },
        { status: 400 }
      );
    }

    // const transactionFees = parseFloat((amount * TOTAL_FEE_PERCENT).toFixed(2));
    // const depositAmount = parseFloat((amount - transactionFees).toFixed(2));

    // const platformFee = parseFloat((amount * PLATFORM_FEE_PERCENT).toFixed(2));

    // const stripeCharges = parseFloat(
    //   Math.max(transactionFees - platformFee, 0).toFixed(2)
    // );
    const {
      platformFee, // 1% (application earns)
      processingFee: stripeCharges, // Stripe fee
      totalFee: fees, // platform + stripe (~4.46%)
      finalAmount: depositAmount, // payout
    } = calculateFees(amount);

    const newRequest = await prisma.withdrawRequest.create({
      data: {
        designerId,
        totalAmount: amount,

        // ✅ total fees (platform + stripe)
        fees,

        // ✅ platform fee (1%)
        platformFee,

        // ✅ Stripe processing fee
        stripeCharges,

        // ✅ user payout
        depositAmount,

        currency: currency || "USD",
        notes,
      },
    });

    return NextResponse.json(newRequest, { status: 201 });
  } catch (error) {
    console.error("❌ Error creating withdraw request:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const designerId = searchParams.get("designerId");
    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 10);

    if (!designerId) {
      return NextResponse.json(
        { error: "designerId is required" },
        { status: 400 }
      );
    }

    const skip = (page - 1) * limit;

    const totalCount = await prisma.withdrawRequest.count({
      where: { designerId },
    });

    const result = await prisma.withdrawRequest.aggregate({
      where: {
        designerId,
        status: "PENDING",
      },
      _sum: {
        totalAmount: true,
      },
    });

    const withdrawRequests = await prisma.withdrawRequest.findMany({
      where: { designerId },
      skip,
      take: limit,
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(
      {
        data: withdrawRequests,
        progressAmount: result._sum.totalAmount ?? 0,
        pagination: {
          page,
          limit,
          totalCount,
          totalPages: Math.ceil(totalCount / limit),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error fetching withdraw requests:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// import { NextRequest, NextResponse } from "next/server";
// import prisma from "@/prisma/prisma";
// import { protectAPI } from "@/lib/api-check";
// import { TOTAL_FEE_PERCENT } from "@/utils/feeCalculator";

// export async function POST(req: NextRequest) {
//   try {
//     const { errorResponse } = await protectAPI();
//     if (errorResponse) return errorResponse;

//     const body = await req.json();
//     const { designerId, amount, currency, notes } = body;

//     if (!designerId || !amount) {
//       return NextResponse.json(
//         { error: "designerId and amount are required" },
//         { status: 400 }
//       );
//     }

//     const designerAccount = await prisma.designerAccount.findFirst({
//       where: { royalId: designerId },
//     });

//     if (!designerAccount) {
//       return NextResponse.json(
//         { error: "Payout account not setup for this account" },
//         { status: 404 }
//       );
//     }

//     if (!designerAccount.payoutsEnabled) {
//       return NextResponse.json(
//         { error: "Payouts not enabled for this account" },
//         { status: 400 }
//       );
//     }

//     // const transactionFees = parseFloat((amount * 0.03).toFixed(2));

//     const transactionFees = parseFloat((amount * TOTAL_FEE_PERCENT).toFixed(2));
//     const depositAmount = parseFloat((amount - transactionFees).toFixed(2));

//     const newRequest = await prisma.withdrawRequest.create({
//       data: {
//         designerId,
//         totalAmount: amount,
//         fees: transactionFees,
//         // depositAmount: amount - transactionFees,
//         depositAmount,
//         currency: currency || "USD",
//         notes,
//       },
//     });

//     return NextResponse.json(newRequest, { status: 201 });
//   } catch (error) {
//     console.error("❌ Error creating withdraw request:", error);
//     return NextResponse.json(
//       { error: "Internal Server Error" },
//       { status: 500 }
//     );
//   }
// }

// export async function GET(req: NextRequest) {
//   try {
//     const { searchParams } = new URL(req.url);
//     const designerId = searchParams.get("designerId");

//     if (!designerId) {
//       return NextResponse.json(
//         { error: "designerId and amount are required" },
//         { status: 400 }
//       );
//     }

//     const withdrawRequest = await prisma.withdrawRequest.findMany({
//       where: { designerId },
//     });

//     return NextResponse.json(withdrawRequest, { status: 200 });
//   } catch (error) {
//     console.error("❌ Error creating withdraw request:", error);
//     return NextResponse.json(
//       { error: "Internal Server Error" },
//       { status: 500 }
//     );
//   }
// }
