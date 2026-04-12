import type { Metadata } from "next";
import { Syne, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LangProvider } from "@/lib/lang";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"),
  title: "PORTFOLIO - Creative Hub",
  description: "Modern & Cinematic Portfolio by a Creative Director.",
  openGraph: {
    title: "PORTFOLIO - Creative Hub",
    description: "Modern & Cinematic Portfolio by a Creative Director.",
    url: "https://your-domain.com",
    siteName: "Creative Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Portfolio Cover",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PORTFOLIO - Creative Hub",
    description: "Modern & Cinematic Portfolio by a Creative Director.",
    images: ["/og-image.jpg"],
  },
};

import { SmoothScrollWrapper } from "@/components/smooth-scroll-wrapper";
import { CustomCursor } from "@/components/custom-cursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${syne.variable} ${spaceGrotesk.variable} font-sans bg-background text-foreground antialiased selection:bg-accent selection:text-black overflow-x-hidden`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LangProvider>
            <CustomCursor />
            <SmoothScrollWrapper>
              {children}
            </SmoothScrollWrapper>
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
