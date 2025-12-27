"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Building2,
  Shield,
  Check,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import { SmartLeadForm } from "@/components/forms/smart-lead-form";
import { useSiteSettings } from "@/contexts/site-settings-context";
import type { Project } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity";

interface MinimalTemplateProps {
  project: Project;
  isAdsPage?: boolean;
}

export function MinimalTemplate({ project, isAdsPage }: MinimalTemplateProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const { hotline } = useSiteSettings();

  const images = project.gallery?.length
    ? project.gallery
    : project.mainImage
      ? [project.mainImage]
      : [];

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero - Clean & Minimal */}
      <section className="min-h-screen flex flex-col">
        {/* Top bar */}
        <div className="border-b border-gray-100">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <span className="text-sm text-gray-500">Premium Real Estate</span>
            <a
              href={`tel:${hotline?.replace(/\s/g, "")}`}
              className="text-sm font-medium hover:text-gray-600"
            >
              {hotline}
            </a>
          </div>
        </div>

        {/* Main hero content */}
        <div className="flex-1 grid lg:grid-cols-2">
          {/* Left - Content */}
          <div className="flex flex-col justify-center px-8 lg:px-16 py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {project.location && (
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{project.location}</span>
                </div>
              )}
              <h1 className="text-5xl lg:text-6xl font-light mb-6 tracking-tight">
                {project.title}
              </h1>
              {project.price && (
                <div className="text-3xl font-light text-gray-600 mb-8">
                  {project.price}
                </div>
              )}
              {project.description && (
                <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
                  {project.description}
                </p>
              )}

              {/* Quick specs */}
              <div className="flex flex-wrap gap-8 mb-12">
                {project.investor && (
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                      Chủ đầu tư
                    </div>
                    <div className="font-medium">{project.investor}</div>
                  </div>
                )}
                {project.legal && (
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                      Pháp lý
                    </div>
                    <div className="font-medium">{project.legal}</div>
                  </div>
                )}
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="#form"
                  className="group bg-gray-900 text-white px-8 py-4 text-sm uppercase tracking-wider font-medium hover:bg-gray-800 transition flex items-center gap-2"
                >
                  Nhận thông tin
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <a
                  href={`tel:${hotline?.replace(/\s/g, "")}`}
                  className="border border-gray-200 px-8 py-4 text-sm uppercase tracking-wider font-medium hover:bg-gray-50 transition flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Gọi ngay
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative bg-gray-100"
          >
            {images.length > 0 && (
              <Image
                src={urlFor(images[0]).width(1200).url()}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            )}
          </motion.div>
        </div>
      </section>

      {/* Gallery - Horizontal scroll */}
      {images.length > 1 && (
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 mb-8">
            <h2 className="text-sm uppercase tracking-wider text-gray-400">
              Thư viện hình ảnh
            </h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-8 px-4 scrollbar-hide">
            {images.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex-shrink-0 w-[400px] lg:w-[600px]"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src={urlFor(img).width(800).url()}
                    alt={`${project.title} - ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Accordion Sections */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="border-b border-gray-100">
              <button
                onClick={() => toggleSection("highlights")}
                className="w-full py-8 flex justify-between items-center text-left"
              >
                <span className="text-2xl font-light">Điểm nổi bật</span>
                <ChevronDown
                  className={`w-6 h-6 transition-transform ${expandedSection === "highlights" ? "rotate-180" : ""}`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: expandedSection === "highlights" ? "auto" : 0,
                  opacity: expandedSection === "highlights" ? 1 : 0,
                }}
                className="overflow-hidden"
              >
                <div className="pb-8 space-y-4">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-4 py-2">
                      <Check className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{highlight}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {/* Amenities */}
          {project.amenities && project.amenities.length > 0 && (
            <div className="border-b border-gray-100">
              <button
                onClick={() => toggleSection("amenities")}
                className="w-full py-8 flex justify-between items-center text-left"
              >
                <span className="text-2xl font-light">Tiện ích</span>
                <ChevronDown
                  className={`w-6 h-6 transition-transform ${expandedSection === "amenities" ? "rotate-180" : ""}`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: expandedSection === "amenities" ? "auto" : 0,
                  opacity: expandedSection === "amenities" ? 1 : 0,
                }}
                className="overflow-hidden"
              >
                <div className="pb-8 flex flex-wrap gap-3">
                  {project.amenities.map((amenity, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-gray-100 text-gray-700 text-sm"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {/* Info */}
          <div className="border-b border-gray-100">
            <button
              onClick={() => toggleSection("info")}
              className="w-full py-8 flex justify-between items-center text-left"
            >
              <span className="text-2xl font-light">Thông tin dự án</span>
              <ChevronDown
                className={`w-6 h-6 transition-transform ${expandedSection === "info" ? "rotate-180" : ""}`}
              />
            </button>
            <motion.div
              initial={false}
              animate={{
                height: expandedSection === "info" ? "auto" : 0,
                opacity: expandedSection === "info" ? 1 : 0,
              }}
              className="overflow-hidden"
            >
              <div className="pb-8 grid md:grid-cols-2 gap-6">
                {project.investor && (
                  <div className="flex items-start gap-4">
                    <Building2 className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                        Chủ đầu tư
                      </div>
                      <div className="text-gray-700">{project.investor}</div>
                    </div>
                  </div>
                )}
                {project.legal && (
                  <div className="flex items-start gap-4">
                    <Shield className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                        Pháp lý
                      </div>
                      <div className="text-gray-700">{project.legal}</div>
                    </div>
                  </div>
                )}
                {project.location && (
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                        Vị trí
                      </div>
                      <div className="text-gray-700">{project.location}</div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="form" className="py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
            {/* Left - Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl font-light mb-6">
                  Liên hệ
                  <br />
                  <span className="text-gray-400">tư vấn</span>
                </h2>
                <p className="text-gray-400 mb-12 max-w-md">
                  Để lại thông tin để nhận tư vấn chi tiết về dự án và các
                  chính sách ưu đãi hiện hành.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Phone className="w-5 h-5 text-gray-500" />
                    <a
                      href={`tel:${hotline?.replace(/\s/g, "")}`}
                      className="text-white hover:text-gray-300"
                    >
                      {hotline}
                    </a>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-gray-500" />
                    <a
                      href="mailto:info@example.com"
                      className="text-white hover:text-gray-300"
                    >
                      info@example.com
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right - Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <SmartLeadForm
                projectName={project.title}
                source={isAdsPage ? "ADS" : "SEO"}
                variant="minimal"
                useCustomForm={project.useCustomForm}
                customFields={project.customFields}
                submitButtonText={project.submitButtonText}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-100">
        <div className="container mx-auto px-4 text-center text-sm text-gray-400">
          <p>© 2024 {project.title}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
