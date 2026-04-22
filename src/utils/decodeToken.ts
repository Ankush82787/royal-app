// import jwt from "jsonwebtoken";

// const JWT_SECRET = process.env.JWT_SECRET || "royal_jwt-secret-key"; // use same secret as signing

// export function decodeToken(token: string) {
//   try {
//     const decoded = jwt.verify(token, JWT_SECRET);
//     return decoded;
//   } catch (error) {
//     console.error("Invalid token:", error);
//     throw error
//   }
// }


import { jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET!;

const secret = new TextEncoder().encode(JWT_SECRET);

export async function decodeToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as {
      id: string;
      email: string;
      royalId: string;
      role: "designer" | "merchant";
    };
  } catch (error) {
    
    return null;
  }
}

