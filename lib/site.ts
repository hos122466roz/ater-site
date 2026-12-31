export function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "https://ater.shop";
  return raw.replace(/\/$/, "");
}

export function absoluteUrl(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl()}${normalized}`;
}
