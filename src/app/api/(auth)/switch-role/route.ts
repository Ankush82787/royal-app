// import { NextResponse } from "next/server";
// import jwt from "jsonwebtoken";
// import prisma from "@/prisma/prisma";
// import { protectAPI } from "@/lib/api-check";
// import { cookies } from "next/headers";
// import { generateRoyalId } from "@/utils/helper";

// const JWT_SECRET = process.env.JWT_SECRET || "royal_jwt-secret-key";
// function makeDesignerPhone(royalId: string): string {
//   const digits = royalId.replace(/\D/g, "");

//   const last5 = digits.slice(-5).padStart(5, "0");

//   return `00000${last5}`;
// }

// /* 🔐 Define JWT payload shape */
// interface JwtPayload {
//   id: string;
//   email: string;
//   role: "merchant" | "designer";
//   royalId: string;
// }

// export async function POST(req: Request) {
//   try {
//     /* 1️⃣ Read & validate auth header */
//     const { errorResponse } = await protectAPI();
//     if (errorResponse) return errorResponse;

//     const cookiesStore = await cookies();
//     console.log(cookiesStore, "cokkkiees");
//     const token = cookiesStore.get("auth_token")?.value || "";

//     /* 2️⃣ Verify JWT */
//     const decoded = jwt.verify(token, JWT_SECRET) as unknown as JwtPayload;
//     console.log("", decoded);

//     /* 3️⃣ Parse & validate role */
//     const { email, role } = await req.json();

//     // Only switching to designer is allowed
//     if (decoded?.role !== "merchant") {
//       return NextResponse.json(
//         { message: "Invalid role switch" },
//         { status: 400 }
//       );
//     }

//     // const user = await prisma.user.findFirst({
//     //   where: { royalId: decoded.royalId, role: "designer" },
//     // });
//     const user = await prisma.user.findUnique({
//       where: { id: decoded.id },
//     });

//     if (!user) {
//       return NextResponse.json(
//         { message: "Merchant not found" },
//         { status: 404 }
//       );
//     }

//     console.log("user..............................................", user);
// //
//     if (user) {
//       /* 7️⃣ Issue new JWT */
//       const newToken = jwt.sign(
//         {
//           id: user.id,
//           role: user.role,
//           email: user.email,
//           royalId: user.royalId,
//         } satisfies JwtPayload,
//         JWT_SECRET,
//         { expiresIn: "7d" }
//       );
//       if (!user) {
//         return NextResponse.json(
//           { message: "Merchant not found" },
//           { status: 404 }
//         );
//       }

//       return NextResponse.json({ token: newToken });
//     } else {
//       // create

//       const user = await prisma.user.findFirst({
//         where: { id: decoded.id, role: "merchant" },
//       });
//       const royalId = generateRoyalId();
//       const designerPhone = makeDesignerPhone(user?.royalId ?? "");

//       console.log("[SIGNUP] Generated ID:", royalId);
//       const _user = await prisma.user.create({
//         data: {
//           email: user?.email || '',
//           phoneNumber: `${designerPhone}`,
//           password: user?.password || "",
//           royalId,
//           role: "designer",
//         },
//       });

//       /* 7️⃣ Issue new JWT */
//       const newToken = jwt.sign(
//         {
//           id: _user.id,
//           role: _user.role,
//           email: _user.email,
//           royalId: _user.royalId,
//         } satisfies JwtPayload,
//         JWT_SECRET,
//         { expiresIn: "7d" }
//       );

//       return NextResponse.json({ token: newToken });
//     }
//   } catch (error) {
//     console.error("[SWITCH_ROLE_ERROR]", error);
//     return NextResponse.json(
//       { message: "Invalid or expired token" },
//       { status: 401 }
//     );
//   }
// }
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "@/prisma/prisma";
import { protectAPI } from "@/lib/api-check";
import { cookies } from "next/headers";
import { generateRoyalId } from "@/utils/helper";

const JWT_SECRET = process.env.JWT_SECRET || "royal_jwt-secret-key";

interface JwtPayload {
  id: string;
  email: string;
  role: "merchant" | "designer";
  royalId: string;
}

export async function POST() {
  try {
    const { errorResponse } = await protectAPI();
    if (errorResponse) return errorResponse;

    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    if (decoded.role !== "merchant") {
      return NextResponse.json(
        { message: "Already in designer role" },
        { status: 400 }
      );
    }

    const merchant = await prisma.user.findUnique({
      where: { id: decoded.id },
    });

    if (!merchant) {
      return NextResponse.json(
        { message: "Merchant not found" },
        { status: 404 }
      );
    }

    /*  Ensure linkUserId */
    const linkUserId = merchant.linkUserId ?? merchant.id;

    if (!merchant.linkUserId) {
      await prisma.user.update({
        where: { id: merchant.id },
        data: { linkUserId: merchant.id },
      });
    }

    /*  Check designer */
    // const designer = await prisma.user.findFirst({
    //   where: { linkUserId, role: "designer" },
    // });
    let designer = await prisma.user.findFirst({
      where: {
        role: "designer",
        OR: [{ linkUserId }, { email: merchant.email }],
      },
    });

    if (designer && !designer.linkUserId) {
      designer = await prisma.user.update({
        where: { id: designer.id },
        data: { linkUserId },
      });
    }

    if (designer) {
      const designerToken = jwt.sign(
        {
          id: designer.id,
          email: designer.email,
          role: designer.role,
          royalId: designer.royalId,
        },
        JWT_SECRET,
        { expiresIn: "7d" }
      );
      return NextResponse.json({ token: designerToken });
    }

    const royalId = generateRoyalId();
    const newDesigner = await prisma.user.create({
      data: {
        linkUserId,
        email: merchant.email,
        password: merchant.password,
        phoneNumber: "0000000000",
        royalId: royalId,
        role: "designer",
      },
    });

    const designerToken = jwt.sign(
      {
        id: newDesigner.id,
        email: newDesigner.email,
        role: newDesigner.role,
        royalId: newDesigner.royalId,
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return NextResponse.json({ token: designerToken });
  } catch (err) {
    console.error("[SWITCH_ROLE_ERROR]", err);
    return NextResponse.json(
      { message: "Invalid or expired token" },
      { status: 401 }
    );
  }
}
