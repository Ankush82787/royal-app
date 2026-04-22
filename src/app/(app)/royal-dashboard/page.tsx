import RoyalDashboardClient from "@/Components/RoyalAnalyticsClient";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode";

import {
  Notification,
  // RoyaltiesData,
  ShopProductData,
  TokenPayload,
} from "@/lib/type";

// function normalizeRoyalty(royalty: RoyaltiesData) {
//   if (!royalty) return { amount: 0, currency: "USD", usdAmount: 0 };
//   if (typeof royalty === "object") return royalty;
//   try {
//     return JSON.parse(royalty);
//   } catch {
//     return { amount: 0, currency: "USD", usdAmount: 0 };
//   }
// }

interface PageProps {
  searchParams: Promise<{ shop?: string }>;
}

export default async function RoyalDashboardPage({ searchParams }: PageProps) {
  // Get cookies on server
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) redirect("/login");

  let decoded: TokenPayload;
  try {
    decoded = jwtDecode<TokenPayload>(token);
  } catch {
    redirect("/login");
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  // Fetch user
  const userRes = await fetch(`${baseUrl}/api/user/me?id=${decoded.id}`, {
    cache: "no-store",
  });
  const userData = await userRes.json();

  const email = userData.user.email;
  const royalId = userData.user.royalId;
  const phoneNumber = userData.user.phoneNumber;

  // Fetch royalty data
  const { shop } = (await searchParams) || { shop: "" };
  const royaltyRes = await fetch(
    `${baseUrl}/api/product/allproductbyShop?shop=${shop}&designerId=${royalId}`,
    { cache: "no-store" },
  );
  const {
    royaltyData,
    royaltyAvailableAmount,
  }: { royaltyData: ShopProductData[]; royaltyAvailableAmount: number } =
    await royaltyRes.json();
  const allProducts = royaltyData.flatMap((entry) => entry.products);
  // console.log("allProducts",allProducts)
  // Sales by product
  const salesByProductData = allProducts
    .map((product) => {
      const royalty = product.totalEarned;
      return {
        name:
          product.title.length > 15
            ? product.title.substring(0, 15) + "..."
            : product.title,
        value: Number(royalty ?? 0),
      };
    })
    .filter((d) => !isNaN(d.value))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  // Sales by client
  const clientSalesMap = new Map<string, number>();
  royaltyData.forEach((shopData) => {
    const shopName = shopData.shop.replace(".myshopify.com", "");
    const totalSales = shopData.products.reduce((sum, product) => {
      const royalty = product.totalEarned;
      return sum + (royalty ?? 0);
    }, 0);
    clientSalesMap.set(shopName, totalSales);
  });

  const salesByClientData = Array.from(clientSalesMap.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  // Fetch latest notifications
  const latestRes = await fetch(
    `${baseUrl}/api/notification?designerId=${royalId}`,
    { cache: "no-store" },
  );

  const notifications: Notification[] = await latestRes.json();

  const accountRes = await fetch(
    `${baseUrl}/api/user/accounts?designerId=${royalId}`,
    { cache: "no-store" },
  );

  const { account } = await accountRes.json();

  return (
    <div className="w-full mx-auto">
      <RoyalDashboardClient
        phoneNumber={phoneNumber}
        email={email}
        account={account || null}
        royalId={royalId}
        allProducts={allProducts || []}
        royaltyAvailableAmount={royaltyAvailableAmount}
        salesByProductData={salesByProductData}
        salesByClientData={salesByClientData}
        notifications={notifications}
      />
    </div>
  );
}
