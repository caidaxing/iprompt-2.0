export const siteName = "iPrompt Studio";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.invalid").replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return new URL(path, `${siteUrl}/`).toString();
}
