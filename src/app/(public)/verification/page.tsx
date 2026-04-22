"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "../../../../public/royal-textlogo-white-p-800.png";
import Image from "next/image";
export default function VerifyPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleResendLink = async () => {
    setIsLoading(true);
    try {
      // Simulate resend API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Resending verification link...");
      // Show success message
      alert("Verification link sent! Check your email again.");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      alert("Failed to resend. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-[93%] mx-auto">
      <div className="w-full min-h-screen bg-primary text-secondary flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-primary">
          {/* Logo/Header */}
          <header className="p-6 flex justify-center sm:justify-center">
            <Link href={"#"}>
              <Image src={Logo} alt="Logo" width={100} priority />
            </Link>
          </header>

          {/* Main Card */}
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 shadow-xl">
            {/* Icon Section */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                {/* Email Icon Container */}
                <div className="w-24 h-24 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-2xl flex items-center justify-center border border-white/10">
                  <svg
                    className="w-12 h-12 text-secondary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>

                {/* Floating Checkmark */}
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-secondary rounded-full flex items-center justify-center border-4 border-primary">
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Message Section */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Check your email</h2>

              <div className="space-y-4">
                <p className="text-xl opacity-90 leading-relaxed">
                  We&apos;ve sent a secure verification link to your email address.
                </p>

                {/* <div className="inline-block px-4 py-2 bg-white/10 rounded-lg border border-white/20">
                  <p className="text-lg font-medium opacity-90">
                    • Click the link to verify your account
                  </p>
                </div> */}

                <p className="text-lg opacity-80">
                  Once verified, you will be redirected to your Royal dashboard.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleResendLink}
                disabled={isLoading}
                className="w-full bg-secondary text-primary py-4 rounded-xl font-semibold text-lg hover:bg-secondary/90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Resend Verification Link
                  </>
                )}
              </button>

              <button
                onClick={() => router.back()}
                className="w-full bg-white/5 text-secondary py-3 rounded-xl font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to Login
              </button>
            </div>

            {/* Tips Section */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 mt-0.5 flex-shrink-0 opacity-70"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div className="text-sm opacity-70 space-y-1">
                  <p className="font-medium">Quick tips:</p>
                  <ul className="space-y-1">
                    <li>• Check your inbox and spam/junk folders</li>
                    <li>• The link expires in 24 hours for security</li>
                    <li>• Contact support if you need help</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-8 text-center space-y-4">
            <div className="flex items-center justify-center gap-6 text-sm">
              <Link
                href={"/terms-and-conditions"}
                className="underline hover:text-gray-300"
              >
                Terms & Conditions
              </Link>

              <Link
                href={"/privacy-policy"}
                className="underline hover:text-gray-300"
              >
                Privacy Policy
              </Link>

              <Link href="/howitwork" className="underline hover:text-gray-300">
                How Royal works
              </Link>
            </div>

            {/* Support Email */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-sm opacity-60">
                Email us at{" "}
                <span className="opacity-90">support@royalpay.com</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
