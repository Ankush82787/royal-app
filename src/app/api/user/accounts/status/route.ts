import { NextResponse } from "next/server";
import prisma from "@/prisma/prisma";
import { cookies } from "next/headers";
const JWT_SECRET = process.env.JWT_SECRET!;
import jwt from "jsonwebtoken";

export async function GET(req: Request) {
  try {
    const token = (await cookies()).get("auth_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2️⃣ Verify token
    let decoded: unknown;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const royalId = searchParams.get("royalId");

    if (!royalId) {
      return NextResponse.json(
        { error: "Royal ID is required" },
        { status: 400 }
      );
    }

    const designer = await prisma.designerAccount.findUnique({
      where: { royalId },
      select: {
        name: true,
        email: true,
        royalId: true,
        payoutsEnabled: true,
        accountId: true,
      },
    });

    if (!designer) {
      return NextResponse.json(
        { error: "Designer not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ designer });
  } catch (error) {
    console.error("[ACCOUNT_STATUS]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
