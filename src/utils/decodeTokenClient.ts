import { jwtVerify } from "jose";

const JWT_SECRET = process.env.NEXT_PUBLIC_JWT_SECRET!;

const secret = new TextEncoder().encode(JWT_SECRET);

export async function decodeTokenClient(token: string) {
  try {
    console.log("Decoding process.env.NEXT_JWT_SECRET:", JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    return payload as {
      id: string;
      email: string;
      royalId: string;
      role: "designer" | "merchant";
    };
  } catch (error) {
    console.error("Token verification failed:", error);
    return null;
  }
}