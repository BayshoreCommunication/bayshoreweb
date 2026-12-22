import Head from "@/components/Head";
import SmoothScrolling from "@/components/motion/SmoothScrolling";
import Facebook from "@/components/universal/MessengerChatBot";
import ScrollToTop from "@/components/universal/ScrollToTop";
import {
  Instrument_Sans,
  Inter,
  Mulish,
  Playfair_Display,
} from "next/font/google";
import Script from "next/script";
import { ReactNode } from "react";
import "./globals.css";

const mulish = Mulish({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mulish",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: false,
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
  preload: false,
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument",
  preload: false,
});

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html
      lang="en"
      className={`${mulish.variable} ${inter.variable} ${playfairDisplay.variable} ${instrumentSans.variable}`}
    >
      <Head />
      <body>
        {/* Google Tag Manager - noscript fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NN7P643"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Google Tag Manager - main script */}
        <Script
          id="google-tag-manager"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-KQG7GW2V');
            `,
          }}
        />

        <SmoothScrolling>{children}</SmoothScrolling>
        <ScrollToTop />
        <Facebook />
      </body>
    </html>
  );
};

export default RootLayout;
