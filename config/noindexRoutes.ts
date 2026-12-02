import type { Metadata } from "next";

export const NOINDEX_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

export const NOINDEX_PATHS_LIST = [
  "/career",
  "/faq",
  "/industries-we-serve",
  "/refer-client",
  "/printing-package/services",
  "/printing-package/services/business-card-printing",
  "/printing-package/services/letterhead-envelope-printing",
  "/printing-package/services/custom-invoice-books-receipt-books",
  "/printing-package/services/notepads-with-branding",
  "/printing-package/services/flyers-brochures",
  "/printing-package/services/postcards",
  "/printing-package/services/door-hangers",
  "/printing-package/services/sales-sheets",
  "/printing-package/services/custom-labels-stickers",
  "/printing-package/services/packaging-inserts-thank-you-cards",
  "/printing-package/services/hang-tags",
  "/printing-package/services/branded-shopping-bags",
  "/printing-package/services/event-banners",
  "/printing-package/services/step-repeat-backdrops",
  "/printing-package/services/table-covers-tents",
  "/printing-package/services/custom-tickets-badges-wristbands",
  "/printing-package/services/yard-signs",
  "/printing-package/services/storefront-window-decals",
  "/printing-package/services/a-frame-sidewalk-signs",
  "/printing-package/services/open-house-signs",
  "/printing-package/services/for-sale-signs",
  "/printing-package/services/property-info-flyers",
  "/printing-package/services/custom-key-hand-off-boxes",
  "/printing-package/services/appointment-cards",
  "/printing-package/services/prescription-pads",
  "/printing-package/services/consent-forms-intake-forms",
  "/printing-package/services/client-welcome-folders",
  "/printing-package/services/invitation-cards",
  "/printing-package/services/save-the-date-cards",
  "/printing-package/services/menus-programs-table-numbers",
  "/printing-package/services/custom-thank-you-cards",
  "/printing-package/services/personalized-journals-planners",
  "/printing-package/services/custom-calendars",
  "/printing-package/services/greeting-cards",
] as const;

export const NOINDEX_PATHS: ReadonlySet<string> = new Set(NOINDEX_PATHS_LIST);

export function normalizePathname(urlOrPath?: string | null): string {
  if (!urlOrPath) return "/";
  const trimmed = urlOrPath.trim();
  if (!trimmed) return "/";

  let pathname = trimmed;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      pathname = new URL(trimmed).pathname;
    } catch {
      return trimmed;
    }
  }

  if (!pathname.startsWith("/")) {
    pathname = `/${pathname}`;
  }
  if (pathname !== "/" && pathname.endsWith("/")) {
    pathname = pathname.slice(0, -1);
  }
  return pathname;
}

export function isNoIndexPath(urlOrPath?: string | null): boolean {
  return NOINDEX_PATHS.has(normalizePathname(urlOrPath));
}
