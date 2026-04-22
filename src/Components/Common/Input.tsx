// import React from "react";
// import { InputProps } from "@/lib/type";

// function Input({
//   type = "email",
//   value,
//   onChange,
//   isValid = false,
//   onKeyPress,
//   placeholder = "Email",
//   customClass = ""
// }: InputProps) {
//   return (
//     <div className={`flex items-center bg-secondary text-black rounded-3xl px-6 py-3 w-full sm:w-1/2 ${customClass} `}>
//       <div
//         className={`w-4 h-4  rounded-full mr-3 flex-shrink-0 ${
//           isValid ? "bg-primary" : "border-[2px] border-black bg-transparent"
//         }`}
//       ></div>
//       <input
//         type={type}
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         onKeyPress={onKeyPress}
//         className="bg-transparent outline-none w-full lg:text-lg placeholder-black font-bold"
//       />
//     </div>
//   );
// }

// export default Input;

import React, { useState } from "react";
import { InputProps, Input2Props } from "@/lib/type";
import { Eye, EyeOff } from "lucide-react";

export default function Input({
  type = "email",
  value,
  onChange,
  isValid = false,
  onKeyPress,
  placeholder = "Email",
  customClass = "",
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === "password";

  return (
    <div
      className={`flex items-center bg-secondary text-black rounded-3xl px-6 py-3 w-full sm:w-1/2 ${customClass}`}
    >
      <div
        className={`w-4 h-4 rounded-full mr-3 flex-shrink-0 ${
          isValid ? "bg-primary" : "border-[2px] border-black bg-transparent"
        }`}
      ></div>

      <input
        type={isPasswordField && showPassword ? "text" : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyPress={onKeyPress}
        className="bg-transparent outline-none w-full lg:text-lg placeholder-black font-bold"
      />

      {isPasswordField && (
        <span
          onClick={() => setShowPassword((prev) => !prev)}
          className="cursor-pointer text-sm font-semibold ml-3"
        >
          {showPassword ? <EyeOff /> : <Eye />}
        </span>
      )}
    </div>
  );
}

export function Input2({
  type = "email",
  value,
  onChange,
  isValid = false,
  onKeyPress,
  placeholder = "Email",
  customClass = "",
  checked = false,
  id,
  name,
  label,
}: Input2Props) {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === "password";
  const isRadioField = type === "radio";

  // Render radio input differently
  if (isRadioField) {
    return (
      <label
        htmlFor={id}
        className={`
          flex items-center bg-secondary text-black rounded-4xl px-6 py-4
          w-full sm:w-1/2 cursor-pointer ${customClass}
        `}
      >
        {/* Left circle indicator (same as Input) */}
        <div
          className={`
            w-4 h-4 rounded-full mr-3 flex-shrink-0
            ${checked ? "bg-primary" : "border-[2px] border-black bg-transparent"}
          `}
        ></div>
  
        {/* Text (same font style as your Input field text) */}
        <span className="bg-transparent outline-none w-full lg:text-lg placeholder-black font-bold">
          {label}
        </span>
  
        {/* Hidden radio input */}
        <input
          type="radio"
          id={id}
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          className="hidden"
        />
      </label>
    );
  }
  
  

  // Original input types (email, password, text)
  return (
    <div
      className={`flex items-center bg-secondary text-black rounded-3xl px-6 py-3 w-full sm:w-1/2 ${customClass}`}
    >
      <div
        className={`w-4 h-4 rounded-full mr-3 flex-shrink-0 ${
          isValid ? "bg-primary" : "border-[2px] border-black bg-transparent"
        }`}
      ></div>

      <input
        type={isPasswordField && showPassword ? "text" : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyPress={onKeyPress}
        className="bg-transparent outline-none w-full lg:text-lg placeholder-black font-bold"
      />

      {isPasswordField && (
        <span
          onClick={() => setShowPassword((prev) => !prev)}
          className="cursor-pointer text-sm font-semibold ml-3"
        >
          {showPassword ? <EyeOff /> : <Eye />}
        </span>
      )}
    </div>
  );
}
