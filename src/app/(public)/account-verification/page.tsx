"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input2 } from "@/Components/Common/Input";
import Image from "next/image";
import PhoneMockup from "../../../../public/royal iphone mockup-cash out success page.png";
import RoundButton from "@/Components/Common/RoundButton";
import { DesignerPaymentAccount } from "@/lib/type";
import CustomToast from "@/Components/Common/CustomToast";
import { toast } from "react-toastify";
import royallogo from "../../../../public/Royal Logo-creme.png";

export default function ConnectStripePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [designerId, setDesignerId] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [account, setAccount] = useState<DesignerPaymentAccount | null>(null);

  useEffect(() => {
    const emailParam = searchParams.get("email");
    const royalIdParam = searchParams.get("royalId");

    if (emailParam) setEmail(emailParam);
    if (royalIdParam) setDesignerId(royalIdParam);
  }, [searchParams]);

  useEffect(() => {
    const fetchAccountStatus = async () => {
      if (!designerId) {
        setLoadingStatus(false);
        return;
      }

      try {
        const res = await fetch(
          `/api/user/accounts/status?royalId=${designerId}`
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        if (data?.designer?.payoutsEnabled) {
          toast(<CustomToast message="Stripe account already connected" />);
          router.push("/dashboard");
          return;
        }

        setAccount(data?.designer || null);
      } catch (err) {
        console.error("Failed to fetch account status", err);
        toast(
          <CustomToast message="Failed to load account status" type="error" />
        );
      } finally {
        setLoadingStatus(false);
      }
    };

    fetchAccountStatus();
  }, [designerId, router]);

  async function createUpdateWorker(e: React.FormEvent) {
    e.preventDefault();

    if (loading || !email || !designerId) {
      toast(
        <CustomToast
          message="Please provide required information"
          type="error"
        />
      );
      return;
    }

    setLoading(true);

    try {
      const endpoint = "/api/user/accounts";
      const method = account?.accountId ? "PUT" : "POST";
      const body = account?.accountId
        ? JSON.stringify({
            accountId: account.accountId,
            email,
          })
        : JSON.stringify({
            royalId: designerId,
            email,
            country: "US",
            currency: "usd",
          });

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body,
      });

      if (res.status === 401) {
        toast(<CustomToast message="Please sign in first" type="error" />);
        router.push("/login");
        return;
      }

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Something went wrong");
      }

      const data = await res.json();

      if (data.payouts_enabled) {
        toast(
          <CustomToast
            message="Payouts are enabled for your account!"
            type="success"
          />
        );
        router.push("/dashboard");
        return;
      }

      if (data.onboardingUrl) {
        // Open Stripe onboarding in a new tab
        window.open(data.onboardingUrl, "_blank");

        // Optional: Show message about completing onboarding
        toast(
          <CustomToast
            message="Stripe onboarding opened in new tab. Complete the process to activate payments."
            type="info"
          />
        );
      } else {
        throw new Error("No onboarding URL received");
      }
    } catch (error) {
      console.error("Error connecting Stripe:", error);
      toast(
        <CustomToast
          message={
            error instanceof Error ? error.message : "Failed to connect Stripe"
          }
          type="error"
        />
      );
    } finally {
      setLoading(false);
    }
  }

  if (loadingStatus) {
    return (
      <div className="max-w-[93%] mx-auto">
        <div className="w-full min-h-screen bg-primary text-secondary flex items-center justify-center">
          <p className="text-2xl">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[93%] mx-auto">
      <div className="w-full min-h-screen bg-primary text-secondary flex flex-col">
        <div className="flex-1 flex justify-end mt-8 items-end px-6 sm:hidden">
          <Image src={royallogo} alt="Logo" width={60} height={60} priority />
        </div>
        {/* <div className="flex flex-col lg:flex-row items-center justify-between px-4 py-20 lg:px-10 lg:py-16 flex-grow"> */}
        <main className="w-full flex flex-col lg:flex-row items-center justify-between px-6 lg:px-24 py-12 flex-grow">
          {/* LEFT SECTION */}
          <div className="w-full">
            {/* TITLE */}
            <p className="text-[55px] leading-none sm:text-8xl lg:text-[114px] font-bold mb-6">
              Connect your Royal account to Stripe
            </p>

            <p className="text-[28px] leading-none sm:text-lg lg:text-[55px] lg:leading-[55px] font-semibold mb-8 max-w-4xl leading-[40px]">
              Royal tracks and collects your royalties in-app and uses Stripe to
              pay you directly to your bank account.
            </p>

            {/* STRIPE CARD */}
            <div className="flex flex-col gap-8 mt-8 ml-0 lg:ml-12 w-full max-w-xl">
              <div className="bg-secondary rounded-4xl p-6 flex flex-col gap-6">
                {/* HEADER */}
                <div className="text-center">
                  <p className="text-3xl font-bold text-black">stripe</p>

                  <p className="text-lg font-bold text-black opacity-70 mt-1">
                    Connect to Stripe below
                  </p>
                </div>

                {/* FORM */}
                <form
                  onSubmit={createUpdateWorker}
                  className="flex flex-col sm:flex-row gap-4 w-full"
                >
                  {/* INPUTS */}
                  <div className="flex flex-col sm:flex-row gap-4 w-full">
                    <Input2
                      type="email"
                      placeholder="Email"
                      value={email}
                      customClass="border border-black text-black [&_.indicator]:border-black"
                      disabled={true}
                      onChange={()=>{}}
                    />

                    <Input2
                      type="text"
                      placeholder="Designer ID"
                      value={designerId}
                      customClass="border border-black text-black [&_.indicator]:border-black"
                      disabled={true}
                        onChange={()=>{}}
                    />
                  </div>

                  {/* BUTTON */}
                  <RoundButton
                    type="submit"
                    className="self-center"
                    loading={loading}
                  />
                </form>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="hidden lg:block">
            <Image
              src={PhoneMockup}
              alt="Royal App Preview"
              width={750}
              className="rounded-xl"
              priority
            />
          </div>
          {/* </div> */}
        </main>
      </div>
    </div>
  );
}
