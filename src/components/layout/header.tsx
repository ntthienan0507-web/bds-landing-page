"use client";

import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useSiteSettings } from "@/contexts/site-settings-context";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { siteName, hotline } = useSiteSettings();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-xl font-bold text-primary">{siteName}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-foreground hover:text-primary"
            >
              Trang chủ
            </Link>
            <Link
              href="/du-an"
              className="text-sm font-medium text-foreground hover:text-primary"
            >
              Dự án
            </Link>
            <Link
              href="/kien-thuc"
              className="text-sm font-medium text-foreground hover:text-primary"
            >
              Kiến thức
            </Link>
            <Link
              href="/lien-he"
              className="text-sm font-medium text-foreground hover:text-primary"
            >
              Liên hệ
            </Link>
          </nav>

          {/* Hotline + CTA */}
          <div className="hidden md:flex md:items-center md:gap-4">
            <a
              href={`tel:${hotline?.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-sm font-medium text-primary"
            >
              <Phone className="h-4 w-4" />
              {hotline}
            </a>
            <Button size="sm">Nhận tư vấn</Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="border-t py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-sm font-medium text-foreground hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Trang chủ
              </Link>
              <Link
                href="/du-an"
                className="text-sm font-medium text-foreground hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Dự án
              </Link>
              <Link
                href="/kien-thuc"
                className="text-sm font-medium text-foreground hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Kiến thức
              </Link>
              <Link
                href="/lien-he"
                className="text-sm font-medium text-foreground hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Liên hệ
              </Link>
              <a
                href={`tel:${hotline?.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm font-medium text-primary"
              >
                <Phone className="h-4 w-4" />
                {hotline}
              </a>
              <Button className="w-full">Nhận tư vấn</Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
