

"use client";

import { deleteCookie } from "cookies-next";
import { useRouter } from "next/navigation";

export const useAuth = () => {
  const router = useRouter();

//   const logout = () => {
//     deleteCookie("auth_token");
//     // If you also store token in localStorage
//     localStorage.removeItem("auth_token");
//     router.push("/"); // redirect after logout
//   };

//   return { logout };
// };

  const logout = () => {
    try {
      
      deleteCookie("auth_token");
      
      localStorage.removeItem("auth_token");
      
      localStorage.removeItem("user");
      localStorage.removeItem("user_data");
      sessionStorage.clear();
      
      router.push("/");
      
      router.refresh();
      
    } catch (error) {
      console.error("Logout error:", error);
      router.push("/");
    }
  };

  return { logout };
};