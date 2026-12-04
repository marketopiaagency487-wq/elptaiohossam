import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/alexandria";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "مشروعات لافيستا — الباتيو فيدا | الباتيو ريفا | لافيستا رأس الحكمة",
  description: "أسعار وأنظمة سداد مشروعات لافيستا: الباتيو فيدا والباتيو ريفا في التجمع السادس، ولافيستا رأس الحكمة في الساحل الشمالي.",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#2c3823", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
        {site.gadsId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gadsId}`} strategy="afterInteractive" />
            <Script id="gtag" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${site.gadsId}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
