import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import PageAnimator from "@/components/PageAnimator";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "رواق بيزنس",
  description:
    "رواق بيزنس هو كيان يجمع أصحاب الأفكار والمشروعات ومقدمي الخدمات والخبرات في مكان واحد، بدايةً من سوهاج ووصولًا إلى مختلف أنحاء مصر.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "رواق بيزنس",
    description:
      "رواق بيزنس هو كيان يجمع أصحاب الأفكار والمشروعات ومقدمي الخدمات والخبرات في مكان واحد، بدايةً من سوهاج ووصولًا إلى مختلف أنحاء مصر.",
    type: "website",
    locale: "ar_EG",
    siteName: "رواق بيزنس",
    images: [
      {
        url: "/logo.jpg",
        alt: "رواق بيزنس",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "رواق بيزنس",
    description:
      "رواق بيزنس هو كيان يجمع أصحاب الأفكار والمشروعات ومقدمي الخدمات والخبرات في مكان واحد، بدايةً من سوهاج ووصولًا إلى مختلف أنحاء مصر.",
    images: ["/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Reem+Kufi:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Header />
        <PageAnimator>
          <main id="m">{children}</main>
        </PageAnimator>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
