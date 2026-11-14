import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/components/session/AuthProvider";
import { ToastProvider } from "@/components/toasts/ToastProvider";
import { SITE_URL } from "@/constants/env";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Basquet", template: "%s · Basquet" },
  description: "Baskets of tokenized stocks on Base, from $5. Buy them, share them or send them as gifts.",
  applicationName: "Basquet",
  openGraph: { type: "website", siteName: "Basquet" },
  // A large card on X; the image comes from each page's opengraph-image (or the site-wide one).
  twitter: { card: "summary_large_image", creator: "@deeksharungta" },
  // Opens full screen from the iPhone home screen; a solid black status bar keeps content clear of it.
  appleWebApp: { capable: true, title: "Basquet", statusBarStyle: "black" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0b0c09",
  // Draw edge to edge so the bottom bars can sit just above the home indicator (see the *-safe utilities).
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" className={inter.variable}>
      <body>
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
