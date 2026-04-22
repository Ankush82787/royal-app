import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/prisma";

type ShopEntry = {
  shop: string | null;
};

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const designerId = searchParams.get("designerId");

    if (!designerId) {
      return NextResponse.json(
        { error: "Missing designerId" },
        { status: 400 }
      );
    }

    // ✅ Get distinct shops only for this designer
    const shops = await prisma.productRoyalty.findMany({
      distinct: ["shop"],
      select: { shop: true },
      where: {
        shop: { not: null },
        designerId,
        // inArchive: false,
      },
    });

    // const royalityAvailable = await prisma.withdrawRequest.findMany({
    //   where: {
    //     designerId,
    //     status: {
    //       in: ["PENDING", "APPROVED", "PAID"]
    //     }
    //   },
    // });
    const royaltyAvailable = await prisma.withdrawRequest.aggregate({
      where: {
        designerId,
        status: {
          in: ["PENDING", "APPROVED", "PAID"],
        },
      },
      _sum: {
        totalAmount: true,
      },
    });

    const royaltyAvailableAmount = royaltyAvailable._sum.totalAmount || 0;
    // ✅ Only loop through shops belonging to this designer
    const royaltyData = await Promise.all(
      shops.map(async (shopEntry: ShopEntry) => {
        const shop = shopEntry.shop!;
        const last30Days = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

        const products = await prisma.productRoyalty.aggregateRaw({
          pipeline: [
            {
              $match: { designerId, shop }, // vendor filter
            },
            {
              $lookup: {
                from: "RoyaltyTransaction", // your orders collection
                localField: "productId",
                foreignField: "productId",
                as: "transactions",
              },
            },
            {
              $addFields: {
                totalSales: { $size: "$transactions" },
                totalEarned: {
                  $sum: "$transactions.price.usd",
                },
                // ✅ Add last 30 days transactions
                last30DaysTransactions: {
                  $filter: {
                    input: "$transactions",
                    as: "transaction",
                    cond: {
                      $gte: [
                        "$$transaction.createdAt",
                        { $date: last30Days.toISOString() },
                      ],
                    },
                  },
                },
              },
            },
            {
              $addFields: {
                // ✅ Calculate last 30 days metrics
                last30DaysSales: { $size: "$last30DaysTransactions" },
                last30DaysEarned: {
                  $sum: "$last30DaysTransactions.price.usd",
                },
              },
            },
            {
              $project: {
                _id: 0,
                id: { $toString: "$_id" },
                inArchive: 1,
                title: 1,
                designerId: 1,
                totalSales: 1,
                productId: 1,
                totalEarned: 1,
                royality: 1,
                status: 1,
                price: 1,
                totalRoyaltyEarned: 1,
                shop: 1,
                last30DaysSales: 1,
                last30DaysEarned: 1,
                last30DaysTransactions: 1,
              },
            },
          ],
        });

        return { shop, products };
      })
    );

    return NextResponse.json({ royaltyData, royaltyAvailableAmount });
  } catch (error) {
    console.error("❌ Error fetching top products:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
