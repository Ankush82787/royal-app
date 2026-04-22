"use client";

import { User } from "@/lib/type";
import { decodeTokenClient } from "@/utils/decodeTokenClient";
import { getCookie } from "cookies-next";
import { useCallback, useEffect, useState } from "react";

export const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const getUser = useCallback(async () => {
    try {
      setLoading(true);
      const token = getCookie("auth_token");
      console.log("token", token);

      if (token && typeof token === "string") {
        const decoded = await decodeTokenClient(token);
        console.log("decoded", decoded);
        setUser(decoded);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Error fetching user:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getUser();
  }, [getUser]);

  return { user, loading, refetchUser: getUser };
};
