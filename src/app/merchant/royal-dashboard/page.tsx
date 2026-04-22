import MerchantRoyalDashboard from "@/Components/Merchant/MerchantRoyalDashboard";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode";

import { TokenPayload } from "@/lib/type";

interface PageProps {
  searchParams: Promise<{ shop?: string }>;
}

export default async function MerchantRoyalDashboardPage({
  searchParams,
}: PageProps) {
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

  // Fetch user
  const userRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/user/me?id=${decoded.id}`,
    { cache: "no-store" }
  );
  const userData = await userRes.json();

  const email = userData.user.email;
  const royalId = userData.user.royalId;
  const phoneNumber = userData.user.phoneNumber;

  // Fetch royalty data

  return (
    <div className="w-full  mx-auto">
      <MerchantRoyalDashboard
        phoneNumber={phoneNumber}
        email={email}
        account={userData || null}
        royalId={royalId}
      />
    </div>
  );
}
