import { Geist_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import "./globals.css";
import Footer from "@/components/common/footer";
import Header from "@/components/common/header";
import { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "MoneyFex Fast Money Transfer",
  description:
    "MoneyFex is a money transfer company that specialises in post money transfer management and international payment services.",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        plusJakartaSans.variable,
      )}
    >
      <body>
        {/* <ThemeProvider>{children}</ThemeProvider> */}
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
