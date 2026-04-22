import React from "react";
import { TokenPayload, WithdrawalRequest } from "@/lib/type";
import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
import TransactionReportClient from "@/Components/TransactionReportClient";

async function getData(page = 1, limit = 10) {
  const cookieStore = await cookies();
  const token =
    cookieStore.get("auth_token")?.value ||
    (typeof localStorage !== "undefined"
      ? localStorage.getItem("auth_token")
      : null) ||
    null;

  if (!token) return { user: null, transactions: [], totalAmount: 0 };

  let decoded: TokenPayload | null = null;
  try {
    decoded = jwtDecode<TokenPayload>(token);
  } catch {
    return { user: null, transactions: [], totalAmount: 0 };
  }

  const userRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/user/me?id=${decoded.id}`,
    { cache: "no-store" }
  );
  const { user } = await userRes.json();

  const resData = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/withdraw-request?designerId=${user?.royalId}&page=${page}&limit=${limit}`
  );
  const { data, pagination, progressAmount } = await resData.json();
  const transactions: WithdrawalRequest[] = data;

  // const transactions: WithdrawalRequest[] = await resData.json();

  // const totalAmount: number = transactions.reduce(
  //   (acc: number, item: WithdrawalRequest) => acc + Number(item.totalAmount),
  //   0
  // );

  return {
    user,
    transactions,
    progressAmount,
    pagination,
  };
}

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function TransactionReportPage({
  searchParams,
}: PageProps) {
  const { page } = (await searchParams) || { page: 1 };

  const { transactions, progressAmount, pagination } = await getData(
    page ? parseInt(page, 10) : 1
  );

  // const { transactions, totalAmount } = await getData();

  return (
    <div className="w-full mx-auto">
      <TransactionReportClient
        transactions={transactions}
        progressAmount={progressAmount}
        pagination={pagination}
      />
    </div>
  );
}
