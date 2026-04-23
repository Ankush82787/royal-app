"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input2 } from "../Components/Common/Input";
import Image from "next/image";
import shopifylogo from "../../public/shopifystripelogos.png";
import { toast } from "react-toastify";
import CustomToast from "@/Components/Common/CustomToast";
import royallogo from "../../public/Royal Logo-creme.png";

import PhoneMockup from "../../public/royal iphone mockup-v4.png";
import Rolebased from "@/Components/Auth/RoleBased";

export default function HomeNewClient() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [role, setRole] = useState<"designer" | "merchant" | "">("");

  const [authType, setAuthType] = useState<"signup" | "login" | "">("");

  const [rbEmail, setRbEmail] = useState("");
  const [rbPassword, setRbPassword] = useState("");
  const [rbPhone, setRbPhone] = useState("");
  // const [rbTerms, setRbTerms] = useState(false);

  const router = useRouter();
  const handleContinue = async () => {
    // if (!isStepValid()) return;
    if (!isStepValid() || isSubmitting) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      return;
    }

    try {
      setIsSubmitting(true);
      // const payload =
      //   authType === "login"
      //     ? {
      //         email: rbEmail,
      //         password: rbPassword,
      //       }
      //     : {
      //         email: rbEmail,
      //         password: rbPassword,
      //         phoneNumber: rbPhone,
      //         role: role as "designer" | "merchant",
      //       };

      const payload =
        authType === "login"
          ? {
              email: rbEmail,
              password: rbPassword,
              role: role as "designer" | "merchant",
            }
          : {
              email: rbEmail,
              password: rbPassword,
              phoneNumber: rbPhone,
              role: role as "designer" | "merchant",
            };
      console.log("payload", payload);
      const endpoint = authType === "login" ? "/api/login" : "/api/signup";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMsg =
          data?.error || data?.message || "Authentication failed";

        toast(<CustomToast message={errorMsg} type="error" />);
        setIsSubmitting(false);
        return;
      }

      if (data.token) {
        localStorage.setItem("auth_token", data.token);

        document.cookie = `auth_token=${data.token}; path=/; max-age=${
          60 * 60 * 24 * 7
        }`;
        // window.location.reload();
      }
      let redirectPath = "";

      if (role === "merchant") {
        redirectPath = "/merchant";
      } else if (role === "designer") {
        redirectPath = authType === "login" ? "/royal-dashboard" : "/dashboard";
      }

      setTimeout(() => {
        window.location.href = redirectPath;
      }, 100);

      //   if (role === "merchant") {
      //     router.push("/merchant");
      //   } else if (role === "designer") {
      //   //   router.push("/dashboard");
      //   // }
      //   router.push(
      //     authType === "login" ? "/royal-dashboard" : "/dashboard"
      //   );
      // }
      toast(
        <CustomToast
          message={
            authType === "login"
              ? "Logged in successfully"
              : "Account created successfully"
          }
          type="success"
        />
      );
    } catch (error) {
      console.error(error);
      toast(<CustomToast message="Something went wrong" type="error" />);
      setIsSubmitting(false);
    }
  };

  // const isStepValid = () => {
  //   if (currentStep === 0) return role !== "";

  //   if (currentStep === 1) return authType !== "";

  //   const emailOK = rbEmail.length > 3;
  //   const passOK = rbPassword.length > 3;

  //   if (authType === "login") return emailOK && passOK;

  //   if (authType === "signup") {
  //     const phoneOK = rbPhone.length === 10;
  //     return emailOK && passOK && phoneOK && rbTerms;
  //   }

  //   return false;
  // };
  const isStepValid = () => {
    if (currentStep === 0) return role !== "";

    if (currentStep === 1) return authType !== "";

    if (currentStep === 2) {
      const emailOK = rbEmail.trim().length > 0;
      const passOK = rbPassword.trim().length > 0;

      if (authType === "login") return emailOK && passOK;

      if (authType === "signup") {
        const phoneOK = rbPhone.trim().length === 10;
        return emailOK && passOK && phoneOK;
      }
    }

    return false;
  };

  const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setRole(e.target.value as "designer" | "merchant");

  const handleAuthChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setAuthType(e.target.value as "signup" | "login");
  console.log({
    step: currentStep,
    authType,
    rbEmail,
    rbPassword,
    rbPhone,
  });

  const steps = [
    {
      id: 1,
      title: "How will you be using Royal?",
      description:
        "Tell us about yourself. You can change your selection later if you need to.",
      content: (
        <div className="flex flex-col sm:flex-row gap-4 mb-6 w-full">
          <Input2
            type="radio"
            id="designer"
            name="role"
            value="designer"
            label="I'm a designer"
            checked={role === "designer"}
            onChange={handleRoleChange}
          />

          <Input2
            type="radio"
            id="merchant"
            name="role"
            value="merchant"
            label="I'm paying designers"
            checked={role === "merchant"}
            onChange={handleRoleChange}
          />
        </div>
      ),
    },

    {
      id: 2,
      title:
        role === "designer"
          ? "Royal is an app designed to help creatives see the upside of their work"
          : "Royal is an app that helps you get top tier work with no up front cost",

      titleMobile:
        role === "designer" ? (
          <>
            Royal <br />
            is an app designed to help creatives see the upside of their work
          </>
        ) : (
          <>
            Royal <br />
            is an app that helps you get top tier work with no up front cost
          </>
        ),
      description:
        role === "designer"
          ? "A platform to collect, track and get paid royalties for the products you concept and design."
          : "A platform to collect, track and pay out royalties to designers for their work.",
      descriptionMobile:
        role === "designer"
          ? "A platform to collect, track and get paid royalties for the products you concept and design."
          : "A platform to collect, track and pay out royalties to designers for their work.",
      content: (
        <div className="flex flex-col rounded-4xl sm:flex-row gap-4 mb-6 w-full ">
          <main className="w-full">
            <div className="flex flex-col sm:flex-row gap-4 mb-0 w-full ">
              <Input2
                type="radio"
                id="signup"
                name="authType"
                value="signup"
                label="Sign Up"
                checked={authType === "signup"}
                onChange={handleAuthChange}
              />

              <Input2
                type="radio"
                id="login"
                name="authType"
                value="login"
                label="Sign In"
                checked={authType === "login"}
                onChange={handleAuthChange}
              />
            </div>
          </main>
        </div>
      ),
    },
    {
      id: 3,
      title:
        role === "designer"
          ? "Royal is an app designed to help creatives see the upside of their work"
          : "Royal is an app that helps you get top tier work with no up front cost",

      titleMobile:
        role === "designer" ? (
          <>
            Royal <br />
            is an app designed to help creatives see the upside of their work
          </>
        ) : (
          <>
            Royal <br />
            is an app that helps you get top tier work with no up front cost
          </>
        ),
      description:
        role === "designer"
          ? "A platform to collect, track and get paid royalties for the products you concept and design."
          : "A platform to collect, track and pay out royalties to designers for their work.",
      descriptionMobile:
        role === "designer"
          ? "A platform to collect, track and get paid royalties for the products you concept and design."
          : "A platform to collect, track and pay out royalties to designers for their work.",
      content: (
        <div className="flex flex-col rounded-4xl w-full ">
          {authType === "signup" && (
            <Rolebased
              mode="signup"
              role={role || undefined}
              email={rbEmail}
              setEmail={setRbEmail}
              password={rbPassword}
              setPassword={setRbPassword}
              phone={rbPhone}
              setPhone={setRbPhone}
              // setAcceptedTerms={setRbTerms}
            />
          )}

          {authType === "login" && (
            <Rolebased
              mode="login"
              email={rbEmail}
              setEmail={setRbEmail}
              password={rbPassword}
              setPassword={setRbPassword}
            />
          )}
        </div>
      ),
    },

    // {
    //   id: 3,
    //   title:
    //     role === "designer"
    //       ? "Royal is an app designed to help creatives see the upside of their work"
    //       : "Royal is an app that helps you get top tier work with no up front cost",
    //   description:
    //     role === "designer"
    //       ? "A platform to collect, track and get paid royalties for the products you concept and design."
    //       : "A platform to collect, track and pay out royalties to designers for their work.",
    //   content: (
    //     <div className="flex flex-col rounded-4xl w-full ">
    //       {authType === "signup" && (
    //         <Rolebased
    //           mode="signup"
    //           role={role || undefined}
    //           email={rbEmail}
    //           setEmail={setRbEmail}
    //           password={rbPassword}
    //           setPassword={setRbPassword}
    //           phone={rbPhone}
    //           setPhone={setRbPhone}
    //           // setAcceptedTerms={setRbTerms}
    //         />
    //       )}

    //       {authType === "login" && (
    //         <Rolebased
    //           mode="login"
    //           email={rbEmail}
    //           setEmail={setRbEmail}
    //           password={rbPassword}
    //           setPassword={setRbPassword}
    //         />
    //       )}
    //     </div>
    //   ),
    // },
  ];

  return (
    <div className="w-full bg-primary text-secondary flex flex-col">
      {/* MOBILE TOP LOGO */}
      <div className="sm:hidden w-full flex justify-end  px-4 pt-6">
        <Image src={royallogo} alt="Logo" width={45} height={45} priority />
      </div>
      <div className="sm:hidden mt-0">
        {[1, 2].includes(currentStep) && (
          <p className="px-6 pt-0 mt-0 text-[48px] font-bold leading-none">
            {steps[currentStep].titleMobile || steps[currentStep].title}
          </p>
        )}
      </div>

      <div className="sm:hidden mt-0">
        {[1, 2].includes(currentStep) && (
          <p className="px-6 pt-0 mt-0 text-lg font-bold">
            {steps[currentStep].descriptionMobile ||
              steps[currentStep].description}
          </p>
        )}
      </div>
      <div
        className={`flex flex-col lg:flex-row items-center justify-between px-4
  ${currentStep === 0 ? "pt-20 sm:py-20" : "py-0"}
  lg:px-1 lg:py-0 flex-grow`}
      >
        {/* <div className="flex flex-col lg:flex-row items-center justify-between px-4 py-20 lg:px-1 lg:py-0 flex-grow"> */}
        {/* LEFT SECTION */}

        <div className="w-full sm:px-10">
          <p
            className={`text-[55px] leading-none sm:text-8xl lg:text-[100px] font-bold mb-3 sm:mb-6
    ${[1, 2].includes(currentStep) ? "hidden sm:block" : ""}
    ${role && currentStep === steps.length - 2 && "lg:pt-10"}
  `}
          >
            {steps[currentStep].title}
          </p>
          <p
            className={`${
              [1, 2].includes(currentStep) ? "hidden" : ""
            } sm:block text-[20px] leading-none sm:text-lg lg:text-[42px] lg:leading-[42px] font-normal lg:font-semibold mb-8 max-w-4xl leading-[40px]`}
          >
            {steps[currentStep].description}
          </p>
          {/* <p className="hidden sm:block text-[28px] leading-none sm:text-lg lg:text-[42px] lg:leading-[42px] font-semibold mb-8 max-w-4xl leading-[40px]">
            {steps[currentStep].description}
          </p> */}

          <div className="mt-10">{steps[currentStep].content}</div>

          <div className="flex items-center justify-between -mt-4 w-full ">
            <button
              onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
              disabled={currentStep === 0}
              className={`text-sm lg:text-xl  transition-opacity ${
                currentStep === 0 ? "opacity-40 cursor-not-allowed" : ""
              }`}
            >
              Back
            </button>

            <div
              className=" w-full flex justify-center items-center gap-3 
                sm: lg:justify-center "
            >
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`lg:h-3 lg:w-3 h-2 w-2 rounded-full transition-all duration-300 ${
                    currentStep === i ? "bg-white scale-110" : "bg-white/40"
                  }`}
                ></div>
              ))}
            </div>

            {/* NEXT */}
            {/* <button
                onClick={() => {
                  if (currentStep < steps.length - 1) {
                    setCurrentStep(currentStep + 1);
                  } else {
                    router.push("/dashboard");
                  }
                }}
                disabled={!isStepValid()}
                className={`text-lg transition-opacity ${
                  !isStepValid() ? "opacity-40 cursor-not-allowed" : ""
                }`}
              >
                {currentStep === steps.length - 1 ? "Continue" : "Next"}
              </button> */}

            <button
              onClick={handleContinue}
              disabled={!isStepValid() || isSubmitting}
              className={`text-sm lg:text-xl  transition-opacity flex items-center gap-2 ${
                !isStepValid() || isSubmitting
                  ? "opacity-40 cursor-not-allowed"
                  : ""
              }`}
            >
              {isSubmitting
                ? "Continue"
                : currentStep === steps.length - 1
                ? "Continue"
                : "Next"}
            </button>
          </div>
          <Image
            src={shopifylogo}
            alt="shopifylogo"
            width={300}
            className="rounded-xl mt-10 hidden sm:block"
            priority
          />
          {role && (
            <div className="text-xl lg:text-[38px] space-y-2 mt-6">
              {authType === "login" && currentStep === steps.length - 1 ? (
                <Link
                  href={`/forgot-password?role=${role}`}
                  // className="text-lg text-blue-400 underline cursor-pointer mb-6 hover:text-blue-300"
                  className="text-lg hover:underline text-center lg:mt-10 mt-0 block lg:text-4xl lg:text-left"
                >
                  Forgot password?
                </Link>
              ) : (
                (currentStep === 0 || authType === "signup") && (
                  <Link
                    // href={"/login"}
                    href="#"
                    onClick={() => {
                      setAuthType("login");
                      setCurrentStep(2);
                    }}
                    className="text-lg text-center hover:underline lg:mt-10 mt-0  block lg:text-4xl lg:text-left"
                  >
                    Already have a Royal account? Sign in
                  </Link>
                )
              )}

              <Link
                href={`/howitwork?role=${role}`}
                className="text-lg text-center lg:mt-0 -mt-3 hover:underline block lg:text-4xl lg:text-left "
              >
                How does Royal work?
              </Link>
            </div>
          )}
        </div>

        {/* RIGHT IMAGE */}
        <div className="hidden lg:block">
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
    height={1200}
    priority
    className="
      rounded-xl
      h-auto
      object-contain
      xl:w-[850px]
      2xl:w-[950px]
      min-[1700px]:w-[1100px]
    "
  />
</div>
         */}
      </div>
    </div>
  );
}
