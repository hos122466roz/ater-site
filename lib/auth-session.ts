import axios from "axios";
import Cookies from "js-cookie";
import { Api } from "@/config/api";
import { useAuthStore } from "@/store/useAuthStore";

const COOKIE_DAYS = 30;

const cookieOptions = {
  expires: COOKIE_DAYS,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
};

type SessionUser = {
  id?: number | string;
  phone?: string;
  role?: number;
  [key: string]: unknown;
};

type SessionPayload = {
  token: string;
  refreshToken?: string;
  user?: SessionUser | null;
};

let refreshPromise: Promise<string | null> | null = null;

export function getAccessToken() {
  return Cookies.get("token") || null;
}

export function getRefreshToken() {
  return Cookies.get("refreshToken") || null;
}

export function isAccessTokenExpired(token: string, skewSeconds = 30) {
  try {
    const payloadPart = token.split(".")[1];
    if (!payloadPart) return true;

    const normalized = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(
      normalized.length + ((4 - (normalized.length % 4)) % 4),
      "=",
    );
    const payload = JSON.parse(atob(padded)) as { exp?: number };

    if (!payload.exp) return false;

    return payload.exp * 1000 <= Date.now() + skewSeconds * 1000;
  } catch {
    return true;
  }
}

export function saveSession({ token, refreshToken, user }: SessionPayload) {
  Cookies.set("token", token, cookieOptions);

  if (refreshToken) {
    Cookies.set("refreshToken", refreshToken, cookieOptions);
  }

  if (user) {
    Cookies.set("role", String(user.role ?? ""), cookieOptions);
    Cookies.set("user", JSON.stringify(user), cookieOptions);
    useAuthStore.getState().login(user as never, token);
    return;
  }

  const currentUser = useAuthStore.getState().user;
  if (currentUser) {
    useAuthStore.getState().login(currentUser, token);
  }
}

export function clearSession() {
  Cookies.remove("token");
  Cookies.remove("refreshToken");
  Cookies.remove("role");
  Cookies.remove("user");
  useAuthStore.getState().logout();
}

async function requestRefresh() {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    clearSession();
    return null;
  }

  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}${Api.auth.refresh}`,
      { refreshToken },
      { headers: { "Content-Type": "application/json" } },
    );

    const data = response.data?.data;

    if (!data?.token) {
      clearSession();
      return null;
    }

    saveSession({
      token: data.token,
      refreshToken: data.refreshToken,
      user: data.user,
    });

    return data.token as string;
  } catch {
    clearSession();
    return null;
  }
}

export function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = requestRefresh().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}

export async function ensureFreshAccessToken() {
  const token = getAccessToken();

  if (token && !isAccessTokenExpired(token)) {
    return token;
  }

  if (getRefreshToken()) {
    return refreshSession();
  }

  if (token) {
    clearSession();
  }

  return null;
}
