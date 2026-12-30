import type { Metadata, Viewport } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SortThatRent | Rent collection for landlords in Kenya",
  description:
    "Ask for rent, get paid by M-Pesa, and see who has paid in one place. Every payment matched to the right tenant.",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "SortThatRent | Rent, sorted.",
    description:
      "Collect rent by M-Pesa. See who has paid. Every payment matched to the right tenant.",
    type: "website",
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
    <html lang="en">
      <body className="bg-white text-[#0E0F0C] antialiased selection:bg-[#9FE870] selection:text-[#163300]">
        {children}
      </body>
    </html>
  );
}
