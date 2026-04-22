import { cookies } from "next/headers";
import { jwtDecode } from "jwt-decode";
import ViewRoyaltyClient from "@/Components/ViewRoyaltyClient";
import { TokenPayload } from "@/lib/type";

async function getUserRoyaltyData() {
  const cookieStore = await cookies();
  const token =
    cookieStore.get("auth_token")?.value ||
    localStorage.getItem("auth_token") ||
    null;
  if (!token) return { user: null, myRoyalties: [] };

  let decoded: TokenPayload | null = null;
  try {
    decoded = jwtDecode<TokenPayload>(token);
  } catch {
    return { user: null, myRoyalties: [] };
  }

  const userRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/user/me?id=${decoded.id}`,
    { cache: "no-store" }
  );
  const user = await userRes.json();

  const productsRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/product?designerId=${user.user.royalId}`,
    { cache: "no-store" }
  );
  const products = await productsRes.json();

  return {
    user: user.user,
    myRoyalties: products,
  };
}

export default async function RoyaltyPage() {
  const { user, myRoyalties } = await getUserRoyaltyData();

  return (
    <div className="w-full  mx-auto">
      {" "}
      <ViewRoyaltyClient initialUser={user} initialRoyalties={myRoyalties} />
    </div>
  );
}
