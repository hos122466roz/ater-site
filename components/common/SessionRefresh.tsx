"use client";

import { useEffect } from "react";
import {
  ensureFreshAccessToken,
  getAccessToken,
  getRefreshToken,
} from "@/lib/auth-session";

export default function SessionRefresh() {
  useEffect(() => {
    if (!getAccessToken() && !getRefreshToken()) return;

    void ensureFreshAccessToken();
  }, []);

  return null;
}
