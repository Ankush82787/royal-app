"use client";

import { User } from "@/lib/type";
import { decodeToken } from "@/utils/decodeToken";
import { getCookie } from "cookies-next";
import { useEffect, useState } from "react";

export const useUser = () => {
  const getUser = async () => {
    const token = getCookie("auth_token");
    console.log('token',token)
    if (token && typeof token === "string") {
      const decoded = await decodeToken(token);
      console.log('decoded',decoded)

      setUser(decoded);
    }
  };

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getUser();
  }, []);

  return { user };
};
