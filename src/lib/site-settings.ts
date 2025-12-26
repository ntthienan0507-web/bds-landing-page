import { getSiteSettings, type SiteSettings } from "./sanity";

// Default fallback values
const DEFAULT_SETTINGS: SiteSettings = {
  siteName: "BĐS Đầu Tư",
  hotline: "0909 123 456",
  email: "contact@bds-dautu.vn",
  address: "123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
  zaloLink: "https://zalo.me/0909123456",
  seoTitle: "BĐS Đầu Tư",
  seoDescription: "Chuyên tư vấn mua bán căn hộ, biệt thự cao cấp",
};

/**
 * Fetch site settings with fallback to defaults
 * Uses Next.js cache for performance
 */
export async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const settings = await getSiteSettings();
    return settings || DEFAULT_SETTINGS;
  } catch {
    // Fallback to defaults if Sanity is not configured
    return DEFAULT_SETTINGS;
  }
}

// Re-export type
export type { SiteSettings };
