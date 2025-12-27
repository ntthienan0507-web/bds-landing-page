"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Building2,
  Shield,
  Gem,
  Award,
  Zap,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
} from "lucide-react";
import { SmartLeadForm } from "@/components/forms/smart-lead-form";
import { useSiteSettings } from "@/contexts/site-settings-context";
import type { Project } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity";

interface PremiumTemplateProps {
  project: Project;
  isAdsPage?: boolean;
}

export function PremiumTemplate({ project, isAdsPage }: PremiumTemplateProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const { hotline } = useSiteSettings();

  const images = project.gallery?.length
    ? project.gallery
    : project.mainImage
      ? [project.mainImage]
      : [];

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden">
      {/* Hero Section - Split Layout */}
      <section className="min-h-screen grid lg:grid-cols-2">
        {/* Left - Content */}
        <div className="flex flex-col justify-center px-8 lg:px-16 py-20 bg-gradient-to-br from-slate-50 to-white relative">
          {/* Decorative circles */}
          <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-20 left-10 w-48 h-48 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full blur-3xl opacity-60" />

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full text-white text-sm font-medium mb-8">
              <Gem className="w-4 h-4" />
              Premium Selection
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
                {project.title}
              </span>
            </h1>

            {project.location && (
              <div className="flex items-center gap-2 text-gray-600 mb-6">
                <MapPin className="w-5 h-5 text-violet-500" />
                <span className="text-lg">{project.location}</span>
              </div>
            )}

            {project.description && (
              <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-lg">
                {project.description}
              </p>
            )}

            {project.price && (
              <div className="mb-10 p-6 bg-white rounded-2xl shadow-xl shadow-violet-100 inline-block">
                <span className="text-sm text-gray-500 block mb-1">Mức giá</span>
                <span className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                  {project.price}
                </span>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setShowForm(true)}
                className="group px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-xl font-semibold flex items-center gap-3 transition-all shadow-lg shadow-violet-200 hover:shadow-violet-300"
              >
                Nhận báo giá chi tiết
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href={`tel:${hotline?.replace(/\s/g, "")}`}
                className="px-8 py-4 border-2 border-violet-200 hover:border-violet-400 rounded-xl font-semibold flex items-center gap-3 transition-colors"
              >
                <Phone className="w-5 h-5 text-violet-600" />
                Gọi ngay
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right - Image */}
        <div className="relative min-h-[400px] lg:min-h-full">
          {images.length > 0 ? (
            <>
              <Image
                src={urlFor(images[0]).width(1200).url()}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/20" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-violet-400 to-fuchsia-500" />
          )}

          {/* Floating stats card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-8 left-8 right-8 lg:left-auto lg:right-8 lg:w-80 bg-white/95 backdrop-blur rounded-2xl p-6 shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Building2, label: "Chủ đầu tư", value: project.investor },
                { icon: Shield, label: "Pháp lý", value: project.legal },
              ]
                .filter((item) => item.value)
                .map((item, idx) => (
                  <div key={idx} className="text-center">
                    <item.icon className="w-6 h-6 text-violet-500 mx-auto mb-2" />
                    <div className="font-semibold text-sm truncate">{item.value}</div>
                    <div className="text-xs text-gray-500">{item.label}</div>
                  </div>
                ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights - Card Grid */}
      {project.highlights && project.highlights.length > 0 && (
        <section className="py-24 bg-gradient-to-b from-white to-slate-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 rounded-full text-violet-700 text-sm font-medium mb-4">
                <Award className="w-4 h-4" />
                Điểm nổi bật
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Tại sao chọn{" "}
                <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                  {project.title.split(" ")[0]}
                </span>
                ?
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {project.highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group p-6 bg-white rounded-2xl shadow-lg shadow-violet-50 hover:shadow-xl hover:shadow-violet-100 transition-all border border-violet-50 hover:border-violet-200"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium">{highlight}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {images.length > 1 && (
        <section className="py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl lg:text-4xl font-bold">
                Khám phá{" "}
                <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                  không gian sống
                </span>
              </h2>
            </motion.div>

            <div className="relative max-w-5xl mx-auto">
              <div className="aspect-[16/9] relative rounded-3xl overflow-hidden shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={urlFor(images[currentImage]).width(1400).url()}
                      alt={`${project.title} - ${currentImage + 1}`}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImage(idx)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      idx === currentImage
                        ? "bg-violet-600 w-8"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Amenities - Pill Style */}
      {project.amenities && project.amenities.length > 0 && (
        <section className="py-24 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Zap className="w-8 h-8 text-white/80 mx-auto mb-4" />
              <h2 className="text-3xl lg:text-4xl font-bold text-white">
                Tiện ích đẳng cấp
              </h2>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {project.amenities.map((amenity, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.03 }}
                  className="px-5 py-3 bg-white/10 backdrop-blur rounded-full text-white font-medium hover:bg-white/20 transition-colors cursor-default"
                >
                  {amenity}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 lg:p-16 relative overflow-hidden"
          >
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl" />

            <div className="relative z-10">
              <Gem className="w-12 h-12 text-violet-400 mx-auto mb-6" />
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Sẵn sàng sở hữu ngay?
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8">
                Đăng ký ngay để nhận bảng giá chi tiết, chính sách ưu đãi và lịch tham quan dự án.
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="px-10 py-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white rounded-xl font-semibold text-lg transition-all shadow-lg shadow-violet-500/30"
              >
                Đăng ký tư vấn miễn phí
              </button>
            </div>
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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-2xl"
            >
              <button
                onClick={() => setShowForm(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Gem className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Đăng ký tư vấn</h3>
                <p className="text-gray-500 mt-2">
                  Nhận thông tin chi tiết về {project.title}
                </p>
              </div>

              <SmartLeadForm
                projectName={project.title}
                source={isAdsPage ? "ADS" : "SEO"}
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
