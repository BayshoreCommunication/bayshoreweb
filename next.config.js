/** @type {import('next').NextConfig} */
const NOINDEX_ROUTES = [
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
];

const nextConfig = {
  env: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_BLOG_API_URL: process.env.NEXT_PUBLIC_BLOG_API_URL,
  },

  distDir: process.env.NEXT_DIST_DIR || ".next",
  compress: true,
  poweredByHeader: false,

  // Workaround for V8 invalid size error on Windows/Node 20 with Next 13.x
  // Disable SWC minify to avoid build crash
  swcMinify: false,

  // images: {
  //   domains: ["cdn-icons-png.flaticon.com"],
  // },
  images: {
    unoptimized: true,
    domains: ["cdn-icons-png.flaticon.com", "img.youtube.com", "i.ytimg.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "drive.google.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "backend-bayshore.vercel.app",
        port: "",
      },
      {
        protocol: "https",
        hostname: "bayshore.nyc3.digitaloceanspaces.com",
        // hostname: "**",
      },
    ],
  },

  async headers() {
    const noIndexHeader = [
      {
        key: "X-Robots-Tag",
        value: "noindex, nofollow",
      },
    ];

    const longCacheHeader = [
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      },
    ];

    return [
      {
        source: "/assets/:path*",
        headers: longCacheHeader,
      },
      ...NOINDEX_ROUTES.map((source) => ({
        source,
        headers: noIndexHeader,
      })),
    ];
  },
};

module.exports = nextConfig;
