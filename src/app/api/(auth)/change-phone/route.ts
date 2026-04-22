// import { protectAPI } from "@/lib/api-check";
// import prisma from "@/prisma/prisma";
// import { NextResponse } from "next/server";
// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY!);

// export async function POST(req: Request) {
//       const { errorResponse } = await protectAPI();

//       if (errorResponse) return errorResponse;
//   try {
//     const { email, oldPhoneNumber, newPhoneNumber } = await req.json();

//     console.log(
//       "Email:",
//       email,
//       "Old:",
//       oldPhoneNumber,
//       "New:",
//       newPhoneNumber
//     );

//     // 1️⃣ Validate input
//     if (!email) {
//       return NextResponse.json({ error: "Email  required" }, { status: 400 });
//     }
//     if (!oldPhoneNumber) {
//       return NextResponse.json(
//         { error: "Old phone number required" },
//         { status: 400 }
//       );
//     }
//     if (!newPhoneNumber) {
//       return NextResponse.json(
//         { error: "new phone number required" },
//         { status: 400 }
//       );
//     }

//     // 2️⃣ Validate phone number format
//     // This regex allows +countrycode optional, then exactly 10 digits
//     const phoneRegex = /^(\+\d{1,3}[- ]?)?\d{10}$/;

//     if (!phoneRegex.test(newPhoneNumber)) {
//       return NextResponse.json(
//         { error: "Invalid new phone number format" },
//         { status: 400 }
//       );
//     }

//     if (!phoneRegex.test(oldPhoneNumber)) {
//       return NextResponse.json(
//         { error: "Invalid old phone number format" },
//         { status: 400 }
//       );
//     }

//     // Optional normalization (remove spaces/dashes)
//     const normalizedOld = oldPhoneNumber.replace(/[\s-]/g, "");
//     const normalizedNew = newPhoneNumber.replace(/[\s-]/g, "");

//     // 3️⃣ Check if user exists and old number matches
//     const user = await prisma.user.findUnique({ where: { email } });
//     if (!user) {
//       return NextResponse.json({ error: "User not found" }, { status: 404 });
//     }

//     if (user.phoneNumber.replace(/[\s-]/g, "") !== normalizedOld) {
//       return NextResponse.json(
//         { error: "Old phone number does not match our records" },
//         { status: 401 }
//       );
//     }

//     // 4️⃣ Check if new number already exists
//     const existing = await prisma.user.findUnique({
//       where: { phoneNumber: normalizedNew },
//     });
//     if (existing) {
//       return NextResponse.json(
//         { error: "New phone number already in use" },
//         { status: 400 }
//       );
//     }

//     // 5️⃣ Update the phone number
//     await prisma.user.update({
//       where: { email },
//       data: { phoneNumber: normalizedNew },
//     });

//     // 6️⃣ Notify user by email
//     await resend.emails.send({
//       from: "support@royalapp.com",
//       to: email,
//       subject: "Your Royal Phone Number Has Been Changed",
//       html: `
//         <h1>Phone Number Updated</h1>
//         <p>Your phone number has been changed from <strong>${normalizedOld}</strong> to <strong>${normalizedNew}</strong>.</p>
//         <p>If this wasn't you, please contact support immediately.</p>
//       `,
//     });

//     // 7️⃣ Respond with success
//     return NextResponse.json({
//       message: "Phone number updated successfully",
//     });
//   } catch (err) {
//     console.error("Error updating phone number:", err);
//     return NextResponse.json(
//       { error: "Something went wrong" },
//       { status: 500 }
//     );
//   }
// }

import { protectAPI } from "@/lib/api-check";
import prisma from "@/prisma/prisma";
import { NextResponse } from "next/server";
// import { Resend } from "resend";
import { parsePhoneNumberFromString } from "libphonenumber-js";
// import { passwordUpdateTemplate } from "@/utils/passwordUpdateTemplate";

// const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  try {
    const { errorResponse } = await protectAPI();
    if (errorResponse) return errorResponse;

    const { royalId, oldPhoneNumber, newPhoneNumber } = await req.json();
    console.log("---------------royalId", royalId);
    if (!royalId || !oldPhoneNumber || !newPhoneNumber) {
      return NextResponse.json(
        { error: "Email, old phone number and new phone number are required" },
        { status: 400 }
      );
    }
    const parsedOld = parsePhoneNumberFromString(oldPhoneNumber, "US");
    if (!parsedOld || !parsedOld.isPossible() ) {
      return NextResponse.json(
        { error: "Invalid old phone number" },
        { status: 400 }
      );
    }


    // Parse & validate phone number
    const parsedNew = parsePhoneNumberFromString(newPhoneNumber, "US");
    if (!parsedNew || !parsedNew.isValid()) {
      return NextResponse.json(
        { error: "Invalid US phone number" },
        { status: 400 }
      );
    }

    const oldPhoneE164 = parsedOld.number;

    const newPhoneE164 = parsedNew.number; // +1XXXXXXXXXX

      if (oldPhoneE164 === newPhoneE164) {
      return NextResponse.json(
        { error: "New phone number must be different from old phone number" },
        { status: 400 }
      );
    }
    const user = await prisma.user.findUnique({
      where: { royalId },
    });
    // if (!user || user.phoneNumber !== oldPhoneE164) {
    //   return NextResponse.json(
    //     { error: "Old phone number does not match our records" },
    //     { status: 400 }
    //   );
    // }
     if (!user) {
      return NextResponse.json(
        { error: "Old phone number does not match our records" },
        { status: 400 }
      );
    }

    const rolebases = await prisma.user.findFirst({
      where: {
        phoneNumber: newPhoneE164,
        role: user.role,
        NOT: {
          royalId: royalId 
        }
      },
    });

    if (rolebases) {
      return NextResponse.json(
        { error: `This phone number is already used by another ${user.role}` },
        { status: 400 }
      );
    }
    // Check if phone already exists on another account
    // const exists = await prisma.user.findFirst({
    //   where: { phoneNumber: newPhoneE164 },
    // });

    // if (exists) {
    //   return NextResponse.json(
    //     { error: "This phone number is already registered to another account" },
    //     { status: 400 }
    //   );
    // }

    // Verify user by email + current phone
    // const user = await prisma.user.findFirst({
    //   where: { royalId, phoneNumber: oldPhoneNumber },
    // });

    // if (!user) {
    //   return NextResponse.json(
    //     { error: "Old phone number does not match our records" },
    //     { status: 400 }
    //   );
    // }

    // Update phone number
    await prisma.user.update({
      where: { royalId },
      data: { phoneNumber: newPhoneE164 },
    });

    // const app_url =
    //   process.env.NEXT_PUBLIC_API_URL || "https://www.royalapp.io";

    // Send email alert
    // await resend.emails.send({
    //   from: `Royal Portal <${process.env.RESEND_EMAIL}>`,
    //   to: email,
    //   subject: "Your Phone Number Has Been Updated",
    //   html: passwordUpdateTemplate(email, app_url),
    // });

    return NextResponse.json({
      message: "Phone number updated successfully",
      newPhone: newPhoneE164,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
