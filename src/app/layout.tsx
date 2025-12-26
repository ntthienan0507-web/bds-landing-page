import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { GoogleAnalytics } from "@/components/tracking/google-analytics";
import { MetaPixel } from "@/components/tracking/meta-pixel";
import { SiteSettingsProvider } from "@/contexts/site-settings-context";
import { getSiteSettings } from "@/lib/sanity";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Bất Động Sản - Đầu Tư Sinh Lời An Toàn",
    template: "%s | BĐS Đầu Tư",
  },
  description:
    "Tìm kiếm căn hộ, chung cư, đất nền với giá tốt nhất. Tư vấn đầu tư bất động sản chuyên nghiệp.",
  keywords: [
    "bất động sản",
    "chung cư",
    "căn hộ",
    "đầu tư",
    "mua bán nhà đất",
  ],
  authors: [{ name: "BĐS Đầu Tư" }],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "BĐS Đầu Tư",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch site settings from Sanity (with fallback if not configured)
  let settings = null;
  try {
    settings = await getSiteSettings();
  } catch {
    // Sanity not configured, will use defaults
  }

  return (
    <html lang="vi">
      <head>
        <GoogleAnalytics />
        <MetaPixel />
      </head>
      <body className={`${beVietnamPro.variable} font-sans antialiased`}>
        <SiteSettingsProvider settings={settings}>
          {children}
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
