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

// Default metadata values - will be overridden by generateMetadata when Sanity is available
const DEFAULT_SITE_NAME = "BĐS Đầu Tư";
const DEFAULT_DESCRIPTION = "Tìm kiếm căn hộ, chung cư, đất nền với giá tốt nhất. Tư vấn đầu tư bất động sản chuyên nghiệp.";

export async function generateMetadata(): Promise<Metadata> {
  let siteName = DEFAULT_SITE_NAME;
  let description = DEFAULT_DESCRIPTION;

  try {
    const settings = await getSiteSettings();
    if (settings?.siteName) siteName = settings.siteName;
    if (settings?.seoDescription) description = settings.seoDescription;
  } catch {
    // Sanity not configured, use defaults
  }

  return {
    title: {
      default: `${siteName} - Đầu Tư Sinh Lời An Toàn`,
      template: `%s | ${siteName}`,
    },
    description,
    keywords: [
      "bất động sản",
      "chung cư",
      "căn hộ",
      "đầu tư",
      "mua bán nhà đất",
    ],
    authors: [{ name: siteName }],
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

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
