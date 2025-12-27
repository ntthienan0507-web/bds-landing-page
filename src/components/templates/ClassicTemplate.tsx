"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Building2,
  Shield,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { SmartLeadForm } from "@/components/forms/smart-lead-form";
import { useSiteSettings } from "@/contexts/site-settings-context";
import type { Project } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity";

interface ClassicTemplateProps {
  project: Project;
  isAdsPage?: boolean;
}

export function ClassicTemplate({ project, isAdsPage }: ClassicTemplateProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { hotline } = useSiteSettings();

  const images = project.gallery?.length
    ? project.gallery
    : project.mainImage
      ? [project.mainImage]
      : [];

  const nextImage = () =>
    setCurrentImage((prev) => (prev + 1) % images.length);
  const prevImage = () =>
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Blue gradient */}
      <section className="relative min-h-[70vh] bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white"
            >
              <span className="inline-block bg-yellow-500 text-black px-4 py-1 rounded-full text-sm font-semibold mb-4">
                Dự án hot
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                {project.title}
              </h1>
              {project.location && (
                <div className="flex items-center gap-2 text-blue-100 mb-4">
                  <MapPin className="w-5 h-5" />
                  <span>{project.location}</span>
                </div>
              )}
              {project.price && (
                <div className="text-3xl font-bold text-yellow-400 mb-6">
                  {project.price}
                </div>
              )}
              {project.description && (
                <p className="text-blue-100 text-lg mb-8 max-w-xl">
                  {project.description}
                </p>
              )}

              {/* Quick info */}
              <div className="grid grid-cols-2 gap-4">
                {project.investor && (
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-lg p-3">
                    <Building2 className="w-6 h-6 text-yellow-400" />
                    <div>
                      <div className="text-sm text-blue-200">Chủ đầu tư</div>
                      <div className="font-semibold">{project.investor}</div>
                    </div>
                  </div>
                )}
                {project.legal && (
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-lg p-3">
                    <Shield className="w-6 h-6 text-green-400" />
                    <div>
                      <div className="text-sm text-blue-200">Pháp lý</div>
                      <div className="font-semibold">{project.legal}</div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Lead Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                Đăng ký nhận thông tin
              </h3>
              <p className="text-gray-600 text-sm text-center mb-6">
                Nhận bảng giá và chính sách ưu đãi mới nhất
              </p>
              <SmartLeadForm
                projectName={project.title}
                source={isAdsPage ? "ADS" : "SEO"}
                useCustomForm={project.useCustomForm}
                customFields={project.customFields}
                submitButtonText={project.submitButtonText}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      {images.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Hình ảnh dự án
            </h2>
            <div className="relative max-w-4xl mx-auto">
              <div
                className="aspect-video relative rounded-2xl overflow-hidden shadow-lg cursor-pointer"
                onClick={() => setLightboxOpen(true)}
              >
                <Image
                  src={urlFor(images[currentImage]).width(1200).url()}
                  alt={`${project.title} - Hình ${currentImage + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                  <div className="flex justify-center gap-2 mt-4">
                    {images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImage(idx)}
                        className={`w-3 h-3 rounded-full transition ${
                          idx === currentImage ? "bg-blue-600" : "bg-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Highlights Section */}
      {project.highlights && project.highlights.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Điểm nổi bật
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {project.highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-3 bg-blue-50 rounded-xl p-4"
                >
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-800">{highlight}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Amenities Section */}
      {project.amenities && project.amenities.length > 0 && (
        <section className="py-16 bg-blue-900 text-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Tiện ích nội khu
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {project.amenities.map((amenity, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white/10 backdrop-blur rounded-xl p-4 text-center"
                >
                  <span className="text-white">{amenity}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-400 to-yellow-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Đừng bỏ lỡ cơ hội đầu tư!
          </h2>
          <p className="text-gray-800 mb-8 max-w-2xl mx-auto">
            Liên hệ ngay để nhận tư vấn miễn phí và bảng giá chi tiết từ đội ngũ
            chuyên viên
          </p>
          <a
            href={`tel:${hotline?.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition shadow-lg"
          >
            <Phone className="w-5 h-5" />
            Gọi ngay: {hotline}
          </a>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && images.length > 0 && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-4 right-4 text-white p-2"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative w-full max-w-5xl px-4">
            <Image
              src={urlFor(images[currentImage]).width(1600).url()}
              alt={`${project.title} - Hình ${currentImage + 1}`}
              width={1600}
              height={900}
              className="object-contain max-h-[80vh] mx-auto"
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-3 rounded-full"
                >
                  <ChevronLeft className="w-8 h-8 text-white" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-3 rounded-full"
                >
                  <ChevronRight className="w-8 h-8 text-white" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
