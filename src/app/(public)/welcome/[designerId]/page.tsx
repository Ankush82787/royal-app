import StripeVerification from "@/Components/StripeVerification";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

interface RoyalStripVerificationProps {
  params: Promise<{ designerId: string }>;
}

export default async function RoyalStripVerificationPage({
  params,
}: RoyalStripVerificationProps) {
  const { designerId } = await params;

  console.log("****", designerId);

  if (!designerId) {
    redirect("/login");
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/user/accounts?designerId=${designerId}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) redirect("/login");

  const { account } = await res.json();

  if (!account) redirect("/");

  console.log(account, "*****");
  return (
    <main className="min-h-screen bg-primary p-20  flex flex-col items-center justify-center text-white relative">
      <StripeVerification
        email={account?.email}
        name={account?.name}
        royalId={account?.royalId}
      />
    </main>
  );
}
