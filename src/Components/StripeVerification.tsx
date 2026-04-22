"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Copy, Check, ArrowRight, Shield, CreditCard, Zap } from "lucide-react";
import Image from "next/image";
import Logo from "../../public/royal-textlogo-white-p-800.png";
import { DesignerPaymentAccount } from "@/lib/type";
import CustomToast from "./Common/CustomToast";
import { toast } from "react-toastify";

interface WelcomePageProps {
  email: string; // Added email prop
  name?: string;
  royalId?: string; // Make optional if fetched from API
}

export default function StripeVerification({
  email,
  name,
  royalId: initialRoyalId,
}: WelcomePageProps) {
  const router = useRouter();

  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(true);

  const [royalIdState, setRoyalIdState] = useState<string | null>(
    initialRoyalId || null
  );
  const [account, setAccount] = useState<DesignerPaymentAccount | null>(null);
  const [payoutsEnabled, setPayoutsEnabled] = useState(false);
  const [designerName, setDesignerName] = useState(name || "");

  useEffect(() => {
    const fetchAccountStatus = async () => {
      try {
        // Pass royalId to the API instead of email
        const res = await fetch(
          `/api/user/accounts/status?royalId=${initialRoyalId}`
        );
        const data = await res.json();
        console.log("data", data);
        if (res.ok) {
          setRoyalIdState(data.designer.royalId);
          setPayoutsEnabled(data.designer.payoutsEnabled);
          setDesignerName(data.designer.name || name || "");
          setAccount(data?.designer);
        }
      } catch (err) {
        console.error("Failed to fetch account status", err);
      } finally {
        setLoadingStatus(false);
      }
    };

    if (initialRoyalId) {
      fetchAccountStatus();
    } else {
      setLoadingStatus(false);
    }
  }, [initialRoyalId, name]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  async function createUpdateWorker(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    try {
      const res = account
        ? await fetch("/api/user/accounts", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              accountId: account?.accountId,
              email,
            }),
          })
        : await fetch("/api/user/accounts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              royalId: initialRoyalId,
              email,
              country: "US",
              currency: "usd",
            }),
          });

      if (res.status === 401) {
        toast(<CustomToast message="Sign In First" type="error" />);
        router.push("/login");
        return;
      }

      if (!res.ok) {
        toast(<CustomToast message="Something went wrong" type="error" />);
      }
      const data = await res.json();

      if (data.payouts_enabled) {
        toast(
          <CustomToast
            message="Payouts are enabled for your account!"
            type="success"
          />
        );
        return;
      }

      if (data.onboardingUrl) {
        window.open(data.onboardingUrl, "_blank");
      } else {
        toast(<CustomToast message="Something went wrong" type="error" />);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const handleGoToDashboard = () => {
    router.push("/");
  };

  const royalIdToDisplay = royalIdState || initialRoyalId || "Loading...";

  return (
    <div className="min-h-screen rounded-lg border border-white/30 hover:bg-white/10 transition-colors text-secondary">
      {/* ───────── HEADER ───────── */}
      <header className="p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link href={"/royal-dashboard"}>
            <Image src={Logo} alt="Logo" width={180} priority />
          </Link>

          <button
            onClick={handleGoToDashboard}
            className="px-6 py-2 bg-secondary text-primary rounded-xl font-semibold hover:bg-secondary/90 transition-colors"
          >
            Go to Dashboard
          </button>
        </div>
      </header>

      {/* ───────── MAIN ───────── */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Welcome */}
        <div className="text-center mb-14">
          <div className="w-20 h-20 mx-auto bg-secondary rounded-2xl flex items-center justify-center mb-6">
            <Check className="w-8 h-8 text-primary" />
          </div>

          <h1 className="text-5xl font-bold mb-4">
            Welcome, {designerName || "Designer"}
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Your email is verified. Let&apos;s finish setting up your payout
            account.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* ───────── LEFT ───────── */}
          <div className="lg:col-span-2 space-y-8">
            {/* Account Info */}
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6" />
                Account Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Email */}
                <div>
                  <label className="text-sm opacity-70">Email</label>
                  <div className="mt-2 p-4 bg-white/5 rounded-xl border border-white/10">
                    <p className="font-medium">{email}</p>
                  </div>
                </div>

                {/* Royal ID */}
                <div>
                  <label className="text-sm opacity-70">Royal ID</label>
                  <div className="mt-2 p-4 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
                    <p className="font-mono font-medium">{royalIdToDisplay}</p>
                    {royalIdToDisplay && royalIdToDisplay !== "Loading..." && (
                      <button
                        onClick={() => copyToClipboard(royalIdToDisplay)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        title="Copy to clipboard"
                      >
                        {copied ? (
                          <Check className="w-5 h-5 text-green-400" />
                        ) : (
                          <Copy className="w-5 h-5 opacity-70" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Payout Status */}
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
              <div className="flex items-center justify-between mb-6 ">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <CreditCard className="w-6 h-6" />
                  Payout Account
                </h2>

                <p className="font-mono font-medium">{account?.accountId}</p>
              </div>

              {loadingStatus ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-secondary border-t-transparent rounded-full animate-spin" />
                  <p className="opacity-70">Checking payout status...</p>
                </div>
              ) : payoutsEnabled ? (
                <div className="flex items-start gap-4 p-5 bg-green-500/10 border border-green-500/30 rounded-xl">
                  <Check className="w-6 h-6 text-green-400 mt-0.5" />
                  <div>
                    <p className="text-lg font-semibold text-green-400">
                      Payout Account Connected
                    </p>
                    <p className="text-sm opacity-80 mt-1">
                      Your payout account is active and ready to receive
                      payments.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex items-start gap-4 p-5 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
                    <Shield className="w-6 h-6 text-yellow-400 mt-0.5" />
                    <div>
                      <p className="text-lg font-semibold text-yellow-400">
                        Payout Not Enable
                      </p>
                      <p className="text-sm opacity-80 mt-1">
                        Connect your payout account to start receiving payments
                        from clients.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={createUpdateWorker}
                    disabled={loading}
                    className="w-full py-4 bg-secondary text-primary rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        Redirecting...
                      </>
                    ) : (
                      <>
                        Enable Payout Account
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ───────── RIGHT ───────── */}
          <div className="space-y-8">
            <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Quick Start
              </h3>

              {[
                { text: "Connect payout account", done: payoutsEnabled },
                { text: "Complete profile", done: false },
                { text: "Design The products For merchants", done: false },
                { text: "Earn Royalty on product sales", done: false },
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3 mb-4">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      step.done ? "bg-green-500/20" : "bg-secondary/20"
                    }`}
                  >
                    {step.done ? (
                      <Check className="w-4 h-4 text-green-400" />
                    ) : (
                      <span
                        className={`font-bold ${
                          step.done ? "text-green-400" : "text-secondary"
                        }`}
                      >
                        {i + 1}
                      </span>
                    )}
                  </div>
                  <p
                    className={`opacity-80 ${
                      step.done ? "line-through opacity-50" : ""
                    }`}
                  >
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            {/* <button
              onClick={handleGoToDashboard}
              className="w-full py-3 border border-white/20 rounded-xl hover:bg-white/5 transition-colors"
            >
              Go to Dashboard
            </button> */}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 py-8 mt-12 border-t border-white/10">
        <div className="text-center opacity-60">
          <p>
            Need help?{" "}
            <a
              href="mailto:support@royalpay.com"
              className="text-secondary hover:underline"
            >
              Contact Support
            </a>
          </p>
          <p className="text-sm mt-2">© 2024 Royal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
