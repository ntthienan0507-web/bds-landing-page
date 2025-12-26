"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SiteSettings } from "@/lib/sanity";

// Default values for fallback
const DEFAULT_SETTINGS: SiteSettings = {
  siteName: "BĐS Đầu Tư",
  hotline: "0909 123 456",
  email: "contact@bds-dautu.vn",
  address: "123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
  zaloLink: "https://zalo.me/0909123456",
};

const SiteSettingsContext = createContext<SiteSettings>(DEFAULT_SETTINGS);

export function SiteSettingsProvider({
  children,
  settings,
}: {
  children: ReactNode;
  settings: SiteSettings | null;
}) {
  return (
    <SiteSettingsContext.Provider value={settings || DEFAULT_SETTINGS}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
