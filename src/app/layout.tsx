import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ToastProvider } from "@/components/toasts/ToastProvider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Basquet", template: "%s · Basquet" },
  description: "Baskets of tokenized stocks on Base. Buy, share, gift and copy them from $5.",
  applicationName: "Basquet",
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
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
