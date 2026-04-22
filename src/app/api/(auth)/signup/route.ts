import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import prisma from "@/prisma/prisma";
import jwt from "jsonwebtoken";
import { Resend } from "resend";
import { generateRoyalId, generateMerchantId } from "@/utils/helper";
import { getWelcomeEmailTemplate } from "@/utils/welcomeEmailTemplate";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { validatePassword } from "@/utils/passwordValidator";
import { Prisma } from "@prisma/client";
import { validateEmail } from "@/utils/emailValidator";

const JWT_SECRET = process.env.JWT_SECRET || "royal_jwt-secret-key";
const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  try {
    console.log("[SIGNUP] ➤ Incoming signup request");

    // const { email, phoneNumber, password } = await req.json();
    const { email, phoneNumber, password, role } = await req.json();
    const emailResult = validateEmail(email, true); 

    if (!emailResult.valid) {
      return NextResponse.json({ error: emailResult.error }, { status: 400 });
    }

    const normalizedEmail = emailResult.normalizedEmail!;
    const passwordError = validatePassword(password);
    if (passwordError) {
      return NextResponse.json({ error: passwordError }, { status: 400 });
    }
    const parsed = parsePhoneNumberFromString(phoneNumber, "US");

    if (!parsed || !parsed.isValid()) {
      return NextResponse.json(
        { error: "Invalid US phone number" },
        { status: 400 }
      );
    }

    // const e164Phone = parsed.number; // +11234567890
    const nationalPhone = parsed.formatNational();
    console.log("[SIGNUP] Received data:", { email, phoneNumber });
    const e164Phone = parsed.number;
    console.log("[SIGNUP] e164Phone data:", e164Phone);

    // check if user exists
    const existingUser = await prisma.user.findFirst({
      where: {
        // OR: [{ email }, { phoneNumber }],
        OR: [{ email: normalizedEmail, role }, { phoneNumber: nationalPhone }],
      },
    });
    console.log("[SIGNUP] Existing user check:", !!existingUser);

    if (existingUser) {
      if (existingUser.email === normalizedEmail) {
        console.log("[SIGNUP] Email already exists:", email);
        return NextResponse.json(
          { error: "User with this email already exists" },
          { status: 400 }
        );
      }

      if (existingUser.phoneNumber === phoneNumber) {
        console.log("[SIGNUP] Phone number already exists:", phoneNumber);
        return NextResponse.json(
          { error: "User with this phone number already exists" },
          { status: 400 }
        );
      }
    }

    // hash password
    console.log("[SIGNUP] Hashing password...");
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("[SIGNUP] Password hashed successfully");

    // generate unique Royal ID

    // determine role
    const userRole: "designer" | "merchant" =
      role === "merchant" ? "merchant" : "designer";

    // generate ID based on role
    let royalId =
      userRole === "merchant" ? generateMerchantId() : generateRoyalId();

    console.log("[SIGNUP] Generated ID:", royalId);

    // ensure uniqueness in DB
    // while (await prisma.user.findUnique({ where: { royalId } })) {
    //   console.log("[SIGNUP] Duplicate Royal ID found, regenerating...");
    //   royalId = generateRoyalId();
    // }
    while (await prisma.user.findUnique({ where: { royalId } })) {
      console.log("[SIGNUP] Duplicate ID found, regenerating...");
      royalId =
        userRole === "merchant" ? generateMerchantId() : generateRoyalId();
    }

    // create user
    console.log("[SIGNUP] Creating user in database...");
    // const user = await prisma.user.create({
    //   data: {
    //     email,
    //     // phoneNumber,
    //     phoneNumber: nationalPhone,

    //     password: hashedPassword,
    //     royalId,
    //     role: userRole,
    //   },
    // });
    // const userRole = role === "merchant" ? "MERCHANT" : "DESIGNER";
    // determine role

    // generate ID based on role

    // ensure uniqueness
    while (await prisma.user.findUnique({ where: { royalId } })) {
      royalId =
        userRole === "merchant" ? generateMerchantId() : generateRoyalId();
    }

    // create user
    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        phoneNumber: e164Phone,
        password: hashedPassword,
        royalId,
        role: userRole,
      },
    });

    console.log("[SIGNUP] User created successfully:", {
      royalId: user.royalId,
      email: user.email,
    });

    const app_url =
      process.env.NEXT_PUBLIC_API_URL || "https://www.royalapp.io";

    // send welcome email using Resend
    try {
      const response = await resend.emails.send({
        from: `Royal Portal <${process.env.RESEND_EMAIL}>`,
        to: email,
        subject: "Welcome to Royal Portal 👑",
        html: getWelcomeEmailTemplate(
          email,
          royalId,
          new Date().getFullYear(),
          app_url,
          role
        ),
  
      });
      console.log(
        "[SIGNUP] Resend response:",
        JSON.stringify(response, null, 2)
      );

      if (response.error) {
        console.error("[SIGNUP] ❌ Resend error:", response.error);
      } else {
        console.log("[SIGNUP] ✅ Welcome email sent successfully");
      }
    } catch (emailError: unknown) {
      console.error(
        "[SIGNUP] ❌ Email sending failed:",
        emailError instanceof Error ? emailError.message : emailError
      );
    }

    // generate JWT token
    console.log("[SIGNUP] JWT token generated successfully");

    // const token = jwt.sign(
    //   {
    //     id: user.id,
    //     email: user.email,
    //     royalId: user?.royalId,
    //     role: user.role,
    //   },
    //   JWT_SECRET,
    //   {
    //     expiresIn: "1d",
    //   }
    // );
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

    console.log("[SIGNUP] Signup completed successfully ✅");
    return NextResponse.json({
      token,
      user: {
        id: user.royalId,
        email: user.email,
        royalId: user?.royalId,
        role: user.role,
      },
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Something went wrong";
    console.error("[SIGNUP] ❌ Error occurred:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
