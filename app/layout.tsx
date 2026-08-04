import type { Metadata } from "next";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";

export const metadata: Metadata = {
  title: "Dekunle Homes & Properties | Engineering-Led Real Estate Development",
  description:
    "Dekunle Homes and Properties is an engineering-driven construction, real estate development, property management and investment firm building lasting value.",
  metadataBase: new URL("https://www.dekunlehomes.com"),
  openGraph: {
    title: "Dekunle Homes & Properties",
    description: "Engineering Better Communities. Building Lasting Value.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <MobileCta />
      </body>
    </html>
  );
}
