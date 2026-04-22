import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import SignUpClient from "@/Components/Auth/SignUpClient";

export default async function SignupPage() {
   const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
  
    // If already logged in, redirect to dashboard
    if (token) {
      redirect("/");
    }
  
    // Otherwise render client login form
    return <SignUpClient />;
}