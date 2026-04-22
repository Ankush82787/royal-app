import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ResetPasswordClient from "@/Components/Auth/ResetPassword";

export default async function LoginPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  // If already logged in, redirect to dashboard
  if (token) {
    redirect("/");
  }

  // Otherwise render client login form
  return <ResetPasswordClient />;
}
