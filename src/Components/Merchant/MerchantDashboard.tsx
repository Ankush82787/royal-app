"use client";

import { setUser } from "@/redux/slice/userSlice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { User } from "@/lib/type";
import Link from "next/link";
import Image from "next/image";
import { setCookie } from "cookies-next";

import PhoneMockup from "../../../public/royal iphone mockup-shopify app store.png";
// import logo from "../../../public/latest-logo.png";
import logo from "../../../public/Royal_App_Icon.png";
import shopifylogo from "../../../public/shopify-logos.png";
import royallogo from "../../../public/Royal Logo-creme.png";

import ConfirmBoxAll from "../Popup/ConfirmBoxAll";
import Button from "../Common/Button";

function MerchantDashboard({ user }: { user: User }) {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(setUser(user));
  }, [dispatch, user]);

  const handleSwitchToDesigner = () => {
    setOpen(true);
  };

  /* ✅ CONFIRM ACTION */
  const confirmSwitch = async () => {
    setLoading(true);

    try {
      const res = await fetch("/api/switch-role", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role: "designer" }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Switch role failed:", data.message);
        setLoading(false);
        setOpen(false);
        return;
      }

      // ✅ Update JWT cookie
      setCookie("auth_token", data.token, {
        path: "/",
        sameSite: "lax",
      });

      window.location.href = "/";
    } catch (err) {
      console.error("Switch role error:", err);
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  return (
    <>
      <ConfirmBoxAll
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={confirmSwitch}
        title="Switch to Designer Account?"
        description="You’ll be logged in as a designer..."
      />
      <div className="w-full min-h-screen bg-primary text-secondary flex flex-col">
        {/* <div className="flex-1 flex justify-end mt-8 items-end px-6 sm:hidden">
          <Image src={royallogo} alt="Logo" width={60} height={60} priority />
        </div> */}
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
        <main className="w-full flex flex-col lg:flex-row items-center justify-between px-6 lg:px-0 py-10 lg:py-0 flex-grow">
          {/* LEFT CONTENT */}
          <div className="w-full text-left lg:pt-[73px]">
            {/* Header */}
            <div className="mb-5">
              <p className="hidden sm:flex text-5xl lg:text-[100px] font-bold mb-6">
                You’re signed up for Royal!
              </p>
              <p className="text-2xl  lg:text-[42px] leading-tight">
                Follow the link below to download and install the Royal Shopify
                App to your store.
              </p>
            </div>
            <div className="mt-6 w-full max-w-[640px] bg-secondary rounded-4xl p-6">
              {/*DESKTOP VIEW  */}
              <div className="hidden sm:flex gap-6 items-start">
                {/* Left */}
                <div className="flex flex-col gap-4 items-center">
                  <div className="flex items-center gap-2 -mt-2 w-full justify-center">
                    <Image
                      src={shopifylogo}
                      alt="Shopify"
                      width={190}
                      height={90}
                      className="w-[190px] h-auto"
                    />
                  </div>

                  <div className="flex justify-center w-full -mt-2">
                    <Image
                      src={logo}
                      alt="Royal App"
                      width={110}
                      height={110}
                      className="rounded-2xl w-[110px] h-[110px]"
                    />
                  </div>
                </div>

                {/* Right */}
                <div className="flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h3 className="text-md font-bold text-black">
                      Get the Royal Shopify App
                    </h3>

                    <p className="text-md font-bold text-black mt-4">
                      Pricing
                      <span className="font-semibold"> Free to install.</span>
                    </p>

                    <p className="text-md font-bold text-black">
                      Highlights
                      <span className="font-semibold">
                        {" "}
                        Used directly in Shopify admin
                      </span>
                    </p>

                    <p className="text-md font-bold text-black">
                      Developer
                      <span className="font-semibold">
                        {" "}
                        Terminal Merchandise LLC
                      </span>
                    </p>
                  </div>

                  <div className="mt-4 flex">
                    <Link
                      href="https://apps.shopify.com/royal-royalty-manager"
                      target="_blank"
                    >
                      <Button
                        title="Install the App"
                        size="vsm"
                        variant="tertiary"
                        className="h-9 px-28 whitespace-nowrap [&>span]:hidden"
                      />
                    </Link>
                  </div>
                </div>
              </div>

              {/* MOBILE VIEW*/}
              <div className="sm:hidden">
                <div className="flex items-start justify-between gap-2">
                  <Image
                    src={logo}
                    alt="Royal App"
                    width={116}
                    height={116}
                    className="rounded-2xl mt-2"
                  />

                  {/* Shopify Logo */}
                  <div className="flex flex-col items-end">
                    <Image
                      src={shopifylogo}
                      alt="Shopify"
                      width={380}
                      height={160}
                      className="rounded-2xl ml-2"
                    />

                    <div className="text-xs ml-2">
                      <h3 className=" font-bold text-black">
                        Get the Royal Shopify App
                      </h3>

                      <p className="text-[11px] font-bold text-black mt-2">
                        Pricing
                        <span className="font-semibold"> Free to install.</span>
                      </p>

                      <p className="text-[11px] font-bold text-black">
                        Highlights
                        <span className="font-semibold">
                          {" "}
                          Used directly in Shopify admin
                        </span>
                      </p>

                      <p className="text-[11px] font-bold text-black">
                        Developer
                        <span className="font-semibold">
                          {" "}
                          Terminal Merchandise LLC
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-4 flex justify-center">
                  <Link
                    href="https://apps.shopify.com/royal-royalty-manager"
                    target="_blank"
                  >
                    <Button
                      title="Install the App"
                      size="vsm"
                      variant="tertiary"
                      className="h-9 px-20 [&>span]:hidden"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="mt-8 text-base lg:text-2xl">
              <p>
                You can find step by step installation instructions on the
                Shopify App page. 
                {/* <span className="sm:mt-0 block mt-2"> */}
                  Use the Shopify Web App to add designers and keep track of
                  royalties and payments all in one place.
                {/* </span> */}
              </p>
            </div>

            {/* Footer Actions */}
            {/* <div className="lg:flex  flex-1  gap-6 mt-6"> */}
            <div className="flex flex-col-reverse items-center  mt-6 lg:flex-row lg:items-start lg:gap-5">
              <Link
                href="/howitwork"
                className="text-xl lg:text-[32px] hover:underline"
              >
                How does Royal work?
              </Link>
              <button
                onClick={handleSwitchToDesigner}
                className="text-xl lg:text-[32px] hover:underline"
              >
                Switch to designer account
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="hidden lg:block ">
            <Image
              src={PhoneMockup}
              alt="Phone Mockup"
              width={710}
              className="rounded-xl"
              priority
            />
          </div>
     {/* <div className="hidden lg:block">
  <Image
    src={PhoneMockup}
    alt="Phone Mockup"
    width={710}
    // height={1200}
    priority
    className="rounded-xl "
  />
</div>  */}
{/* <div className="hidden lg:block">
  <Image
    src={PhoneMockup}
    alt="Phone Mockup"
    width={1200}
    height={1200}
    priority
    className="rounded-xl w-[850px] xl:w-[950px] 2xl:w-[1100px] h-auto object-contain"
  />
</div> */}
        </main>
      </div>
    </>
  );
}

export default MerchantDashboard;
