import { protectAPI } from "@/lib/api-check";
import prisma from "@/prisma/prisma";
import { validatePassword } from "@/utils/passwordValidator";
import { changePasswordTemplate } from "@/utils/changePasswordTemplate";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  try {
    const { errorResponse } = await protectAPI();

    if (errorResponse) return errorResponse;
    const { email, royalId, oldPassword, newPassword } = await req.json();
    const passwordError = validatePassword(newPassword);
    if (passwordError) {
      return NextResponse.json({ error: passwordError }, { status: 400 });
    }
    // ✅ Validate missing fields separately
    if (!royalId)
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );

    if (!oldPassword) {
      return NextResponse.json(
        { error: "Old password is required" },
        { status: 400 }
      );
    }
    if (!newPassword) {
      return NextResponse.json(
        { error: "New password is required" },
        { status: 400 }
      );
    }

    console.log("email:", royalId);

    // ✅ Check if user exists
    const user = await prisma.user.findUnique({ where: { royalId } });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // ✅ Verify old password
    const isPasswordValid = await bcrypt.compare(oldPassword, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "Old password is incorrect" },
        { status: 401 }
      );
    }

    // ✅ Prevent using the same password again
    const isSamePassword = await bcrypt.compare(newPassword, user.password);
    if (isSamePassword) {
      return NextResponse.json(
        { error: "New password cannot be the same as old password" },
        { status: 400 }
      );
    }

    // ✅ Check password length (must be at least 8 characters)
    if (newPassword.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters long" },
        { status: 400 }
      );
    }

    // ✅ Hash and update new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { royalId },
      data: { password: hashedPassword },
    });
    console.log("EMAIL FROM BODY:", email);
    console.log("EMAIL FROM DB:", user.email);
    
    // ✅ Send email notification
    await resend.emails.send({
      from: `Royal Portal <${process.env.RESEND_EMAIL}>`,
      to: user.email,
      subject: "Your Royal Password Has Been Changed",
      html: changePasswordTemplate(user.email),
    });

    return NextResponse.json({ message: "Password updated and email sent" });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
