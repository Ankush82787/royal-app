import prisma from "@/prisma/prisma";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import crypto from "crypto";
import { getResetEmailTemplate } from "@/utils/resetEmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  try {
    const { email, role } = await req.json();
    const normalizedEmail = email.trim().toLowerCase();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }
    if (!role) {
      return NextResponse.json({ error: "role is required" }, { status: 400 });
    }

    // ✅ Check user exists
    // const user = await prisma.user.findFirst({ where: { email , role } });
    // if (!user) {
    //   return NextResponse.json(
    //     { error: "No user found with this email" },
    //     { status: 404 }
    //   );
    // }
    const user = await prisma.user.findFirst({ where: { email:normalizedEmail, role } });

    if (!user) {
      return NextResponse.json(
        { error: "No user found with this email" },
        { status: 404 }
      );
    }

    // ✅ Generate reset token (valid 15 mins)
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = new Date(Date.now() + 15 * 60 * 1000);
    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken,
        resetTokenExpiry,
      },
    });
    const resetLink = `${process.env.NEXT_PUBLIC_API_URL}/reset-password?token=${resetToken}`;

    await resend.emails.send({
      from: `Royal Portal <${process.env.RESEND_EMAIL}>`,
      to: user.email,
      subject: "Reset Your Royal Portal Password",
      html: getResetEmailTemplate(resetLink, new Date().getFullYear()),
    });

    return NextResponse.json({
      message: "Password reset link sent successfully",
    });
  } catch (error) {
    console.error("Reset Password API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
