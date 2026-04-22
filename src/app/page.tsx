import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { TokenPayload } from "@/lib/type";
import DashboardClient from "@/Components/DashboardClient";
// import HomeClient from "../Components/HomeClient";
import HomeNewClient from "@/Components/HomeNewClient";

export default async function HomePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value || null;

  if (!token) return  <div className="w-full mx-auto">  <HomeNewClient /></div>;

  let decoded: TokenPayload;
  try {
    decoded = jwtDecode<TokenPayload>(token);
  } catch {
    redirect("/login");
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL

  // Fetch user data from API
  const res = await fetch(
    `${baseUrl}/api/user/me?id=${decoded.id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) redirect("/login");

  const { user } = await res.json();

  // Pass user data to client
  return (
    <div className="w-full mx-auto">
      {" "}
      <DashboardClient user={user} />
    </div>
  );
}
