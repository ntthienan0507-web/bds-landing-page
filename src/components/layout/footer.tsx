"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { useSiteSettings } from "@/contexts/site-settings-context";

export function Footer() {
  const { siteName, hotline, email, address } = useSiteSettings();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">{siteName}</h3>
            <p className="mb-4 text-sm">
              Chuyên tư vấn đầu tư bất động sản. Giúp bạn tìm kiếm cơ hội đầu tư
              sinh lời an toàn.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={`tel:${hotline?.replace(/\s/g, "")}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Phone className="h-4 w-4" />
                {hotline}
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                {email}
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                {address}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Liên kết</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/du-an" className="hover:text-white">
                  Dự án
                </Link>
              </li>
              <li>
                <Link href="/kien-thuc" className="hover:text-white">
                  Kiến thức đầu tư
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="hover:text-white">
                  Liên hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Dự án nổi bật</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/du-an/chung-cu-abc" className="hover:text-white">
                  Chung cư ABC
                </Link>
              </li>
              <li>
                <Link href="/du-an/the-sun-avenue" className="hover:text-white">
                  The Sun Avenue
                </Link>
              </li>
              <li>
                <Link href="/du-an/vinhomes-grand-park" className="hover:text-white">
                  Vinhomes Grand Park
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Pháp lý</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/chinh-sach-bao-mat" className="hover:text-white">
                  Chính sách bảo mật
                </Link>
              </li>
              <li>
                <Link href="/dieu-khoan-su-dung" className="hover:text-white">
                  Điều khoản sử dụng
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm">
          <p>© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
