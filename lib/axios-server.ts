// lib/axios-server.ts

import axios from "axios";
import { cookies } from "next/headers";
import { Api } from "@/config/api";

function isAccessTokenExpired(token: string, skewSeconds = 30) {
  try {
    const payloadPart = token.split(".")[1];
    if (!payloadPart) return true;

    const payload = JSON.parse(
      Buffer.from(payloadPart, "base64url").toString("utf8"),
    ) as { exp?: number };

    if (!payload.exp) return false;

    return payload.exp * 1000 <= Date.now() + skewSeconds * 1000;
  } catch {
    return true;
  }
}

async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}${Api.auth.refresh}`,
      { refreshToken },
      { headers: { "Content-Type": "application/json" } },
    );

    return (response.data?.data?.token as string | undefined) || null;
  } catch {
    return null;
  }
}

export const axiosServer = async () => {
  const cookieStore = await cookies();

  let token = cookieStore.get("token")?.value;
  const refreshToken = cookieStore.get("refreshToken")?.value;

  if ((!token || isAccessTokenExpired(token)) && refreshToken) {
    token = (await refreshAccessToken(refreshToken)) || token;
  }

  return axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
      "Content-Type": "application/json",

      ...(token && !isAccessTokenExpired(token)
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {}),
    },
  });
};
