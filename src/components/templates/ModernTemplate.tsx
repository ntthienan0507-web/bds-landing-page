"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Building2,
  Shield,
  CheckCircle,
  ArrowRight,
  Play,
  X,
} from "lucide-react";
import { SmartLeadForm } from "@/components/forms/smart-lead-form";
import { useSiteSettings } from "@/contexts/site-settings-context";
import type { Project } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity";

interface ModernTemplateProps {
  project: Project;
  isAdsPage?: boolean;
}

export function ModernTemplate({ project, isAdsPage }: ModernTemplateProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const { hotline } = useSiteSettings();

  const images = project.gallery?.length
    ? project.gallery
    : project.mainImage
      ? [project.mainImage]
      : [];

  // Auto slide images
  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section - Full screen with parallax */}
      <section className="relative min-h-screen flex items-center">
        {/* Background image with overlay */}
        <AnimatePresence mode="wait">
          {images.length > 0 && (
            <motion.div
              key={activeImage}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <Image
                src={urlFor(images[activeImage]).width(1920).url()}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-gray-950/50" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 text-black px-4 py-1 rounded text-sm font-bold mb-6 uppercase tracking-wider">
                Premium Project
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                {project.title}
              </h1>
              {project.location && (
                <div className="flex items-center gap-2 text-gray-300 mb-6">
                  <MapPin className="w-5 h-5 text-amber-500" />
                  <span className="text-lg">{project.location}</span>
                </div>
              )}
              {project.price && (
                <div className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-8">
                  {project.price}
                </div>
              )}
              {project.description && (
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                  {project.description}
                </p>
              )}

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setShowForm(true)}
                  className="group bg-gradient-to-r from-amber-500 to-orange-500 text-black px-8 py-4 rounded font-bold text-lg hover:from-amber-400 hover:to-orange-400 transition flex items-center gap-2"
                >
                  Nhận báo giá
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href={`tel:${hotline?.replace(/\s/g, "")}`}
                  className="border border-white/20 text-white px-8 py-4 rounded font-bold text-lg hover:bg-white/10 transition flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  {hotline}
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Image indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-8 right-8 flex gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`w-12 h-1 rounded-full transition-all ${idx === activeImage
                  ? "bg-amber-500 w-16"
                  : "bg-white/30 hover:bg-white/50"
                  }`}
              />
            ))}
          </div>
        )}
      </section>

      {/* Info Cards */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Building2, label: "Chủ đầu tư", value: project.investor },
              { icon: Shield, label: "Pháp lý", value: project.legal },
              { icon: MapPin, label: "Vị trí", value: project.location },
              {
                icon: Play,
                label: "Giá bán",
                value: project.price,
                highlight: true,
              },
            ]
              .filter((item) => item.value)
              .map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`p-6 rounded-2xl ${item.highlight
                    ? "bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30"
                    : "bg-gray-800/50 border border-gray-700/50"
                    }`}
                >
                  <item.icon
                    className={`w-8 h-8 mb-4 ${item.highlight ? "text-amber-500" : "text-gray-400"}`}
                  />
                  <div className="text-sm text-gray-400 mb-1">{item.label}</div>
                  <div
                    className={`font-bold text-lg ${item.highlight ? "text-amber-400" : "text-white"}`}
                  >
                    {item.value}
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      {images.length > 1 && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-12"
            >
              Khám phá <span className="text-amber-500">dự án</span>
            </motion.h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.slice(0, 6).map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative overflow-hidden rounded-xl group cursor-pointer ${idx === 0 ? "col-span-2 row-span-2" : ""
                    }`}
                  onClick={() => setActiveImage(idx)}
                >
                  <div
                    className={`relative ${idx === 0 ? "aspect-square" : "aspect-video"}`}
                  >
                    <Image
                      src={urlFor(img).width(800).url()}
                      alt={`${project.title} - ${idx + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Highlights */}
      {project.highlights && project.highlights.length > 0 && (
        <section className="py-20 bg-gray-900">
          <div className="container mx-auto px-4">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-4"
            >
              Điểm <span className="text-amber-500">nổi bật</span>
            </motion.h2>
            <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
              Những lý do khiến {project.title} trở thành lựa chọn đầu tư hoàn
              hảo
            </p>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {project.highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-4 p-6 bg-gray-800/30 rounded-xl border border-gray-700/30 hover:border-amber-500/30 transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-black" />
                  </div>
                  <span className="text-gray-200 text-lg">{highlight}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Amenities */}
      {project.amenities && project.amenities.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-12"
            >
              Tiện ích <span className="text-amber-500">đẳng cấp</span>
            </motion.h2>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {project.amenities.map((amenity, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 rounded-full border border-gray-700/50 hover:border-amber-500/50 transition-colors"
                >
                  {amenity}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-orange-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-black mb-4">
              Sở hữu ngay hôm nay
            </h2>
            <p className="text-black/70 text-lg mb-8 max-w-2xl mx-auto">
              Cơ hội đầu tư vàng không thể bỏ lỡ. Liên hệ ngay để được tư vấn
              chi tiết.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-gray-950 text-white px-10 py-5 rounded font-bold text-lg hover:bg-gray-900 transition inline-flex items-center gap-2"
            >
              Nhận tư vấn miễn phí
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900 rounded-2xl p-8 max-w-md w-full border border-gray-700"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Đăng ký tư vấn</h3>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <SmartLeadForm
                projectName={project.title}
                source={isAdsPage ? "ADS" : "SEO"}
                variant="dark"
                useCustomForm={project.useCustomForm}
                customFields={project.customFields}
                submitButtonText={project.submitButtonText}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
