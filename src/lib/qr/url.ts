/**
 * Resolves the permanent production URL for QR codes.
 * Never uses localhost or temporary preview URLs when NEXT_PUBLIC_SITE_URL is configured.
 */
export function getPermanentBaseUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl && envUrl.length > 0) {
    return envUrl.replace(/\/+$/, "");
  }
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return "https://rubelsandangels.com";
}

export function buildWelcomeQrUrl(branchSlug?: string | null): string {
  const base = getPermanentBaseUrl();
  if (branchSlug && branchSlug.trim().length > 0) {
    return `${base}/welcome?branch=${encodeURIComponent(branchSlug.trim())}`;
  }
  return `${base}/welcome`;
}

export function resolveQrDestinationUrl(destinationPathOrUrl: string): string {
  if (/^https?:\/\//i.test(destinationPathOrUrl)) {
    return destinationPathOrUrl;
  }
  const base = getPermanentBaseUrl();
  const path = destinationPathOrUrl.startsWith("/")
    ? destinationPathOrUrl
    : `/${destinationPathOrUrl}`;
  return `${base}${path}`;
}

