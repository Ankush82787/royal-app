import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "@/prisma/prisma";

const JWT_SECRET = process.env.JWT_SECRET || "royal_jwt-secret-key";

export async function POST(req: Request) {
  try {
    const { email, password, role } = await req.json();
    const normalizedEmail = email.trim().toLowerCase();

    if (!email || !password || !role) {
      return NextResponse.json(
        { error: "Email, password and role are required" },
        { status: 400 }
      );
    }

    // find user
    const user = await prisma.user.findFirst({
      where: {
        email: normalizedEmail,
        role,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "No account found with this email" },
        { status: 401 }
      );
    }

    // 🚫 ROLE MISMATCH CHECK (IMPORTANT)
    if (user.role !== role) {
      return NextResponse.json(
        {
          error: `You are registered as a ${user.role}. Please login as ${user.role}.`,
        },
        { status: 403 }
      );
    }

    // check password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Incorrect password" },
        { status: 401 }
      );
    }

    // create JWT
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        royalId: user.royalId,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: "1d" }
    );
    console.log("DB ROLE:", user.role);
    console.log("REQ ROLE:", role);

    return NextResponse.json({
      message: "Login successful",
      token,
      role: user.role,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
