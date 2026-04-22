import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { TokenPayload } from "@/lib/type";
import DashboardClient from "@/Components/DashboardClient";
import MerchantDashboard from "@/Components/Merchant/MerchantDashboard";

export default async function RoyalDashboard() {
  const cookieStore = await cookies();
  const token =
    cookieStore.get("auth_token")?.value ||
    localStorage.getItem("auth_token") ||
    null;
  if (!token) redirect("/login");

  let decoded: TokenPayload;
  try {
    decoded = jwtDecode<TokenPayload>(token);
  } catch {
    redirect("/login");
  }

  // Fetch user data from API
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/user/me?id=${decoded.id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) redirect("/login");

  const { user } = await res.json();

  // Pass user data to client
   return <div className="w-full mx-auto"> <MerchantDashboard user={user} /></div>;
}
