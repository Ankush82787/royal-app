import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { decodeToken } from "@/utils/decodeToken";

export async function protectAPI() {
  const cookiesStore = await cookies();
  // console.log(cookiesStore, "cokkkiees");
  const token = cookiesStore.get("auth_token")?.value;

  if (!token) {
    return {
      errorResponse: NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      ),
    };
  }

  try {
    // ✅ If you're using JWTs:
    const decoded = decodeToken(token);
    return { token, user: decoded };
  } catch (err) {
    console.error("Invalid token:", err);
    return {
      errorResponse: NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 401 }
      ),
    };
  }
}
