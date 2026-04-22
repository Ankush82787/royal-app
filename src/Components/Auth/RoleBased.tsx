"use client";

// import Link from "next/link";
import Input from "../Common/Input";
// import RoundButton from "../Common/RoundButton";
// import { parsePhoneNumberFromString } from "libphonenumber-js";

type RolebasedProps = {
  mode: "signup" | "login";
  role?: "designer" | "merchant"
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  phone?: string;
  setPhone?: (v: string) => void;
  acceptedTerms?: boolean;
  setAcceptedTerms?: (v: boolean) => void;
};

export default function Rolebased({
  mode,
  // role,
  email,
  setEmail,
  password,
  setPassword,
  phone,
  setPhone,
  // acceptedTerms,
  // setAcceptedTerms,
}: RolebasedProps) {
  const isSignup = mode === "signup";

  // VALIDATION
  // const validateEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  // const validatePhone = (p: string) =>
  //   parsePhoneNumberFromString(p, "US")?.isPossible() || false;
  // const validatePassword = (p: string) =>
  //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(p);

  // const isEmailValid = validateEmail(email);
  // const isPasswordValid = validatePassword(password);
  // const isPhoneValid = phone ? validatePhone(phone) : false;

  // const isFormValid =
  //   mode === "login"
  //     ? isEmailValid && isPasswordValid
  //     : isEmailValid && isPasswordValid && isPhoneValid;

  // const handleAction = () => {
  //   if (mode === "signup") {
  //     console.log("SIGNUP:", {
  //       role,
  //       email,
  //       phone,
  //       password,
  //     });
  //   } else {
  //     console.log("login:", {
  //       email,
  //       password,
  //     });
  //   }
  // };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6 w-full">
      {/* Email */}
      {/* <Input
        type="email"
        placeholder="Email"
        value={email}
        isValid={!!email}
        onChange={(e) => setEmail(e.target.value)}
      /> */}
      <Input
        type="email"
        placeholder="Email"
        value={email}
        isValid={!!email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Phone Number → ONLY SIGNUP */}
      {/* {isSignup && setPhone && (
        <Input
          type="tel"
          placeholder="Phone Number"
          value={
            phone
              ? parsePhoneNumberFromString(phone, "US")?.formatNational() ??
                phone
              : ""
          }
          isValid={!!phone}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "");
            if (digits.length <= 10) setPhone(digits);
          }}
        />
      )} */}
      {/* {isSignup && setPhone && (
        <Input
          type="tel"
          placeholder="Phone Number"
          value={phone || ""}
          isValid={phone?.length === 10}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "");
            if (digits.length <= 10) setPhone(digits);
          }}
        />
      )} */}
      {isSignup && setPhone && (
        <Input
          type="tel"
          placeholder="Phone Number"
          value={phone || ""}
          isValid={phone?.length === 10}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "");
            if (digits.length <= 10) setPhone(digits);
          }}
        />
      )}

      {/* Password */}
      <Input
        type="password"
        placeholder="Password"
        value={password}
        isValid={!!password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* {isFormValid && <RoundButton onClick={handleAction} />} */}
    </div>
  );
}
