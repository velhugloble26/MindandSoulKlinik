import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import FloatingContactActions from "@/components/FloatingContactActions";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import InitialLogoLoader from "@/components/InitialLogoLoader";
import MobileBottomNav from "@/components/MobileBottomNav";
import YouTubeShortsPlayer from "@/components/YouTubeShortsPlayer";

const GTM_ID = "GTM-WNBJDQ9L";

const ebGaramond = localFont({
  src: [
    {
      path: "./fonts/eb-garamond-latin.woff2",
      weight: "400 800",
      style: "normal",
    },
    {
      path: "./fonts/eb-garamond-latin-italic.woff2",
      weight: "400 800",
      style: "italic",
    },
  ],
  variable: "--loaded-eb-garamond",
  display: "swap",
});

const montserrat = localFont({
  src: [
    {
      path: "./fonts/montserrat-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-latin-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--loaded-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mind And Soul Klinic – Because everyone deserves to be understood",
    template: "%s | Mind And Soul Klinic",
  },
  description:
    "Mind And Soul Klinic offers individual therapy, couples therapy, and corporate wellbeing services in New Delhi, India. Begin your journey toward emotional clarity and self-understanding with therapist Kiran  Khullar.",
  metadataBase: new URL("https://www.mindandsoulklinic.com"),
  icons: {
    icon: [{ url: "/fevicons.webp", type: "image/webp" }],
    shortcut: [{ url: "/fevicons.webp", type: "image/webp" }],
  },
  openGraph: {
    siteName: "Mind And Soul Klinic",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${montserrat.variable} scroll-smooth`}
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18572822696"
          strategy="beforeInteractive"
        />
        <Script id="google-ads-gtag" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18572822696');
          `}
        </Script>
        {/* Material Symbols icon font */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased overflow-x-hidden"
        style={{
          fontFamily: "var(--font-body-md)",
          backgroundColor: "var(--color-background)",
          color: "var(--color-on-background)",
        }}
      >
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            title="Google Tag Manager"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `}
        </Script>
        <InitialLogoLoader />
        <SmoothScrollProvider>
          {children}
          <EnquiryModal />
          <Footer />
          <FloatingContactActions />
          <YouTubeShortsPlayer />
          <MobileBottomNav />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
