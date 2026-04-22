// import { protectAPI } from "@/lib/api-check";
// import prisma from "@/prisma/prisma";
// import { validateEmail } from "@/utils/emailValidator";
// import bcrypt from "bcryptjs";
// import { NextResponse } from "next/server";
// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY!);

// export async function POST(req: Request) {
//   const { errorResponse } = await protectAPI();
//  const { email, phoneNumber, password, role } = await req.json();
//     const emailResult = validateEmail(email, true);
//     if (!emailResult.valid) {
//       return NextResponse.json(
//         { error: emailResult.error },
//         { status: 400 }
//       );
//     }

//     const normalizedEmail = emailResult.normalizedEmail!;
//   if (errorResponse) return errorResponse;
//   try {
//     const { royalId, password, newEmail } = await req.json();
//     if (!royalId) {
//       return NextResponse.json(
//         { error: "royalId is required" },
//         { status: 400 }
//       );
//     }
//     if (!password) {
//       return NextResponse.json(
//         { error: "password is required" },
//         { status: 400 }
//       );
//     }
//     if (!newEmail) {
//       return NextResponse.json(
//         { error: "email are required" },
//         { status: 400 }
//       );
//     }
//     // ✅ Fetch user by royalId
//     const user = await prisma.user.findUnique({ where: { royalId } });
//     if (!user)
//       return NextResponse.json({ error: "User not found" }, { status: 404 });

//     // ✅ Verify password
//     const isValid = await bcrypt.compare(password, user.password);
//     if (!isValid)
//       return NextResponse.json(
//         { error: "Password is incorrect" },
//         { status: 401 }
//       );

//     // ✅ Check if new email is already taken
//     const existing = await prisma.user.findFirst({
//       where: {
//         email: newEmail,
//         role: user.role,
//       },
//     });
//     if (existing)
//       return NextResponse.json(
//         { error: "Email already in use" },
//         { status: 400 }
//       );

//     // ✅ Update email using royalId
//     const updatedUser = await prisma.user.update({
//       where: { royalId },
//       data: { email: newEmail },
//     });

//     // ✅ Notify old email
//     await resend.emails.send({
//       from: "support@royalapp.com",
//       to: user.email,
//       subject: "Your Royal Email Has Been Changed",
//       html: `<h1>Email Changed</h1><p>Your Royal email has been updated to ${newEmail}.</p>`,
//     });

//     return NextResponse.json({
//       message: "Email updated and notification sent",
//       newEmail: updatedUser.email,
//     });
//   } catch (err) {
//     console.error(err);
//     return NextResponse.json(
//       { error: "Something went wrong" },
//       { status: 500 }
//     );
//   }
// }
import { protectAPI } from "@/lib/api-check";
import prisma from "@/prisma/prisma";
import { emailChangeTemplate } from "@/utils/emailChangeTemplate";
import { validateEmail } from "@/utils/emailValidator";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  try {
    /* 1️⃣ Auth check */
    const { errorResponse } = await protectAPI();
    if (errorResponse) return errorResponse;

    /* 2️⃣ Read body ONCE */
    const { royalId, password, newEmail } = await req.json();

    /* 3️⃣ Validate inputs */
    if (!royalId || !password || !newEmail) {
      return NextResponse.json(
        { error: "royalId, password and newEmail are required" },
        { status: 400 }
      );
    }

    /* 4️⃣ Validate new email */
    const emailResult = validateEmail(newEmail, true);
    if (!emailResult.valid) {
      return NextResponse.json({ error: emailResult.error }, { status: 400 });
    }

    const normalizedEmail = emailResult.normalizedEmail!;

    /* 5️⃣ Fetch user */
    const user = await prisma.user.findUnique({
      where: { royalId },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    /* 6️⃣ Verify password */
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: "Password is incorrect" },
        { status: 401 }
      );
    }

    /* 7️⃣ Check email uniqueness (same role) */
    const emailExists = await prisma.user.findFirst({
      where: {
        email: normalizedEmail,
        role: user.role,
      },
    });

    if (emailExists) {
      return NextResponse.json(
        { error: "Email already in use" },
        { status: 400 }
      );
    }

    /* 8️⃣ Update email */
    const updatedUser = await prisma.user.update({
      where: { royalId },
      data: { email: normalizedEmail },
    });

    const app_url =
      process.env.NEXT_PUBLIC_API_URL || "https://www.royalapp.io";

    /* 9️⃣ Notify old email */
    await resend.emails.send({
      from: `Royal Portal <${process.env.RESEND_EMAIL}>`,
      to: user.email,
      subject: "Your Royal Email Has Been Changed",
      html: emailChangeTemplate(user.email, normalizedEmail, app_url),
    });

    /* 🔟 Success */
    return NextResponse.json({
      message: "Email updated successfully",
      newEmail: updatedUser.email,
    });
  } catch (error) {
    console.error("[UPDATE_EMAIL_ERROR]", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
