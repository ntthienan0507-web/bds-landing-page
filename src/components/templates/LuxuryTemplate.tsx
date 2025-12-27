"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Building2,
  Shield,
  Star,
  Diamond,
  Crown,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { SmartLeadForm } from "@/components/forms/smart-lead-form";
import { useSiteSettings } from "@/contexts/site-settings-context";
import type { Project } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity";

interface LuxuryTemplateProps {
  project: Project;
  isAdsPage?: boolean;
}

export function LuxuryTemplate({ project, isAdsPage }: LuxuryTemplateProps) {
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
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-amber-500/20 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-amber-500/20 to-transparent" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background */}
        {images.length > 0 && (
          <div className="absolute inset-0">
            <Image
              src={urlFor(images[0]).width(1920).url()}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]/70" />
          </div>
        )}

        {/* Gold corner decorations */}
        <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-amber-500/50" />
        <div className="absolute top-8 right-8 w-24 h-24 border-r-2 border-t-2 border-amber-500/50" />
        <div className="absolute bottom-8 left-8 w-24 h-24 border-l-2 border-b-2 border-amber-500/50" />
        <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-amber-500/50" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {/* Premium badge */}
              <div className="flex items-center gap-2 mb-6">
                <Diamond className="w-5 h-5 text-amber-400" />
                <span className="text-amber-400 text-sm uppercase tracking-[0.3em] font-light">
                  Luxury Collection
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-light mb-6 tracking-wide">
                <span className="block text-amber-100">{project.title}</span>
              </h1>

              {project.location && (
                <div className="flex items-center gap-3 text-gray-400 mb-8">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  <span className="text-lg font-light tracking-wide">{project.location}</span>
                </div>
              )}

              {project.price && (
                <div className="mb-10">
                  <span className="text-sm uppercase tracking-widest text-gray-500 block mb-2">
                    Giá khởi điểm
                  </span>
                  <span className="text-4xl lg:text-5xl font-light text-amber-400">
                    {project.price}
                  </span>
                </div>
              )}

              {project.description && (
                <p className="text-gray-400 text-lg font-light leading-relaxed mb-12 max-w-2xl">
                  {project.description}
                </p>
              )}

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-6">
                <button
                  onClick={() => setShowForm(true)}
                  className="group relative px-10 py-4 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-500" />
                  <span className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="relative flex items-center gap-3 text-black font-medium uppercase tracking-wider text-sm">
                    <Crown className="w-4 h-4" />
                    Đặt lịch tham quan
                  </span>
                </button>
                <a
                  href={`tel:${hotline?.replace(/\s/g, "")}`}
                  className="group px-10 py-4 border border-amber-500/30 hover:border-amber-500 transition-colors duration-500 flex items-center gap-3"
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span className="uppercase tracking-wider text-sm">Hotline VIP</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="w-px h-16 bg-gradient-to-b from-amber-500 to-transparent animate-pulse" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-amber-500/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Building2, label: "Chủ đầu tư", value: project.investor },
              { icon: Shield, label: "Pháp lý", value: project.legal },
              { icon: Star, label: "Hạng", value: "5 Sao" },
              { icon: Sparkles, label: "Tiêu chuẩn", value: "Quốc tế" },
            ]
              .filter((item) => item.value)
              .map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <item.icon className="w-8 h-8 text-amber-500 mx-auto mb-4" />
                  <div className="text-2xl font-light text-white mb-2">{item.value}</div>
                  <div className="text-sm uppercase tracking-widest text-gray-500">
                    {item.label}
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      {images.length > 0 && (
        <section className="py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Diamond className="w-6 h-6 text-amber-500 mx-auto mb-4" />
              <h2 className="text-3xl lg:text-4xl font-light tracking-wide">
                Không gian <span className="text-amber-400">đẳng cấp</span>
              </h2>
            </motion.div>

            <div className="relative max-w-5xl mx-auto">
              <div className="aspect-[16/10] relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImage}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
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

                {/* Frame overlay */}
                <div className="absolute inset-4 border border-amber-500/30 pointer-events-none" />
              </div>

              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur border border-amber-500/30 flex items-center justify-center hover:bg-amber-500/20 transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur border border-amber-500/30 flex items-center justify-center hover:bg-amber-500/20 transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  {/* Thumbnails */}
                  <div className="flex justify-center gap-3 mt-8">
                    {images.slice(0, 5).map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImage(idx)}
                        className={`w-20 h-14 relative overflow-hidden border-2 transition-all ${
                          idx === currentImage
                            ? "border-amber-500"
                            : "border-transparent opacity-50 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={urlFor(img).width(200).url()}
                          alt=""
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Highlights */}
      {project.highlights && project.highlights.length > 0 && (
        <section className="py-24 bg-gradient-to-b from-transparent via-amber-950/10 to-transparent">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Crown className="w-6 h-6 text-amber-500 mx-auto mb-4" />
              <h2 className="text-3xl lg:text-4xl font-light tracking-wide">
                Đặc quyền <span className="text-amber-400">thượng lưu</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {project.highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4 p-6 bg-gradient-to-r from-amber-500/5 to-transparent border-l-2 border-amber-500"
                >
                  <Star className="w-5 h-5 text-amber-500 flex-shrink-0" />
                  <span className="text-gray-300 font-light">{highlight}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Amenities */}
      {project.amenities && project.amenities.length > 0 && (
        <section className="py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Sparkles className="w-6 h-6 text-amber-500 mx-auto mb-4" />
              <h2 className="text-3xl lg:text-4xl font-light tracking-wide">
                Tiện ích <span className="text-amber-400">5 sao</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {project.amenities.map((amenity, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="p-4 text-center border border-amber-500/20 hover:border-amber-500/50 hover:bg-amber-500/5 transition-all duration-500"
                >
                  <span className="text-gray-300 font-light text-sm">{amenity}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Diamond className="w-8 h-8 text-amber-500 mx-auto mb-6" />
            <h2 className="text-3xl lg:text-5xl font-light mb-6 tracking-wide">
              Sống như <span className="text-amber-400">hoàng gia</span>
            </h2>
            <p className="text-gray-400 font-light max-w-2xl mx-auto mb-10">
              Đặt lịch tham quan ngay hôm nay để trải nghiệm không gian sống đẳng cấp
              và nhận ưu đãi độc quyền dành riêng cho khách hàng VIP.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="group relative px-12 py-5 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-500" />
              <span className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative text-black font-medium uppercase tracking-widest text-sm">
                Trở thành cư dân VIP
              </span>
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
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0a0a0a] border border-amber-500/30 p-8 max-w-md w-full relative"
            >
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-amber-500" />
              <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-amber-500" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-amber-500" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-amber-500" />

              <button
                onClick={() => setShowForm(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center mb-8">
                <Crown className="w-8 h-8 text-amber-500 mx-auto mb-4" />
                <h3 className="text-2xl font-light tracking-wide">Đăng ký VIP</h3>
                <p className="text-gray-500 text-sm mt-2">
                  Nhận ưu đãi độc quyền từ chủ đầu tư
                </p>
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
