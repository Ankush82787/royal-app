import WithdrawClient from "@/Components/WithDraw";
import type { TokenPayload } from "@/lib/type";
import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
import React from "react";

async function getUser() {
  // Get cookies (works on the server)
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value || null;

  // No token → return defaults
  if (!token)
    return {
      user: null,
      products: [],
      transactionAmount: 0,
      transactions: [],
    };

  // Decode token
  let decoded: TokenPayload | null = null;
  try {
    decoded = jwtDecode<TokenPayload>(token);
  } catch {
    return {
      user: null,
      products: [],
      transactionAmount: 0,
      transactions: [],
    };
  }

  // Fetch user details
  const userRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/user/me?id=${decoded.id}`,
    { cache: "no-store" }
  );
  const { user } = await userRes.json();

  // Fetch products by shop
  const productsRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/product/royality?designerId=${user?.royalId}`
  );
  const { initialProducts, transactionAmount } = await productsRes.json();

  console.log("Final transactionAmount:", transactionAmount);

  return {
    user,
    initialProducts,
    transactionAmount,
  };
}

export default async function WithdrawFundPage() {
  const { user, initialProducts, transactionAmount } = await getUser();

  return (
    <div className="w-full mx-auto">
      <WithdrawClient
        initialUser={user}
        initialProducts={initialProducts}
        transactionAmount={transactionAmount}
      />
    </div>
  );
}
