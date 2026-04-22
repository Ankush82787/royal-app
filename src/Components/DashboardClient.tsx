"use client";

import { setUser } from "@/redux/slice/userSlice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { User } from "@/lib/type";
import Link from "next/link";
import ConfirmBox from "./Popup/ConfirmBox";
import Image from "next/image";
import royallogo from "../../public/Royal Logo-creme.png";

import { Copy } from "lucide-react";

function DashboardClient({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    // Save user data into Redux
    dispatch(setUser(user));
  }, [dispatch, user]);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };
  return (
    <div className="bg-primary ">
      {/* Main Content */}
      <div className="flex-1 flex justify-end mt-8 items-end px-6 sm:hidden">
        <Image src={royallogo} alt="Logo" width={45} height={45} priority />
      </div>
      <div className="-mt-10 pt-0 sm:hidden">
        <p className="px-6 text-5xl text-secondary font-bold  mt-0 pt-0">
          You’re
          <br />
          signed
          <br />
          up for Royal!
        </p>
      </div>
      <div className="lg:max-w-6xl lg:mx-10 px-4 sm:px-6 lg:px-1 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="hidden sm:block text-5xl -ml-6 sm:ml-0 whitespace-nowrap sm:text-[100px] font-bold text-secondary mb-10 sm:mb-10 sm:leading-[99px]">
            You’re signed <br /> up for Royal!{" "}
          </h1>
          <p className="text-secondary text-xl sm:text-md lg:text-[42px]  lg:leading-[42px] leading-tight mb-4 sm:mb-12">
            Here is your Royal ID number. This unique code can be added to any
            product page with the Royal Shopify plugin. Once added, product
            information will automatically begin syncing to your Royal App
            account.
          </p>
        </div>

        {/* Royal User ID Card */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-0 mb-8 sm:mb-12">
          {/* Royal ID Box */}
          <div
            className="bg-secondary bg-opacity-90 backdrop-blur-sm rounded-4xl sm:rounded-3xl px-7 py-5 shadow-lg max-w-[95vw] sm:max-w-none  
                flex items-center justify-center"
          >
            <p className="text-[20px] sm:text-base text-gray-800 font-semibold whitespace-nowrap">
            {/* <p
              className="text-gray-800 font-semibold whitespace-nowrap */}
              {/* "
            > */}
              {user?.royalId ? `Royal User ID ` : "Loading..."}
              <span className="font-bold sm:font-semibold">
                {user?.royalId}
              </span>
            </p>
          </div>

          {/* Copy Button */}
          {user?.royalId && (
            <div className="flex items-center gap-2 justify-center sm:justify-start sm:ml-2">
              {/* Fixed-width wrapper to prevent movement */}
              <div className="flex justify-center sm:justify-start">
                {/* COPY BUTTON */}
                <button
                  onClick={() => copyToClipboard(user.royalId)}
                  className={`px-3 py-2 rounded-lg transition-opacity duration-200
          ${copied ? "opacity-0 pointer-events-none" : "opacity-100"}
          flex items-center gap-2`}
                  aria-label="Copy Royal ID"
                >
                  {/* Mobile text */}

                  {/* Desktop icon */}
                  <Copy className="hidden sm:inline w-6 h-6 text-gray-400 hover:text-white" />
                  <span className="text-sm text-secondary font-medium hover:text-white">
                    Copy to clipboard
                  </span>
                </button>

                {/* COPIED TEXT (absolute overlay) */}
                <span
                  className={`absolute text-sm font-medium text-secondary transition-opacity duration-200
          ${copied ? "opacity-100" : "opacity-0"}`}
                >
                  Copied!
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mb-8 sm:mb-12">
          {/* Mobile only */}
          <p className="sm:hidden text-secondary text-xl leading-tight mb-4">
            Check back once you&apos;ve uploaded the code to Shopify to start
            tracking your royalties.
            <br />
            <br />
            You can always find your User ID on the home page under the{" "}
            <span className="font-bold">&quot;My Account&quot;</span> section.
          </p>

          {/* Desktop / Tablet */}
          <p className="hidden sm:block text-secondary sm:text-xl lg:text-[42px] lg:leading-[42px] leading-tight mb-4">
            Check back once you&apos;ve uploaded the code to Shopify to start
            tracking your royalties.You can always find your User ID on the home
            page under the &quot;My Account&quot; section
          </p>
        </div>
        <ConfirmBox isOpen={open} onClose={() => setOpen(false)} />
        {/* Footer Link */}
        <div className="lg:flex lg:gap-5">
          <Link
            href="howitwork"
            className="block text-secondary text-xl lg:text-[32px] text-center sm:text-left hover:underline transition"
          >
            How does Royal work?
          </Link>
          <Link
            href="/royal-dashboard"
            className="block text-secondary text-xl lg:text-[32px] text-center sm:text-left hover:underline transition"
          >
            Start using Royal
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DashboardClient;
