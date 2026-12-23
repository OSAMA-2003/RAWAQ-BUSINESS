import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import PageAnimator from "@/components/PageAnimator";

export const metadata: Metadata = {
  title: "رواق بيزنس",
  description:
    "موقع رواق بيزنس بالعربية: البرامج التدريبية، الشركاء وتصنيفاتهم، الخدمات، الأخبار والفعاليات، ونماذج التسجيل والتواصل.",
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
