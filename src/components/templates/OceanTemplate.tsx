"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Building2,
  Shield,
  Waves,
  TreePine,
  Ship,
  Palmtree,
  Sun,
  Wind,
  ChevronLeft,
  ChevronRight,
  X,
  Calendar,
} from "lucide-react";
import { SmartLeadForm } from "@/components/forms/smart-lead-form";
import { useSiteSettings } from "@/contexts/site-settings-context";
import type { Project } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity";

interface OceanTemplateProps {
  project: Project;
  isAdsPage?: boolean;
}

export function OceanTemplate({ project, isAdsPage }: OceanTemplateProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const { hotline } = useSiteSettings();

  const images = project.gallery?.length
    ? project.gallery
    : project.mainImage
      ? [project.mainImage]
      : [];

  // Auto slide
  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-900 text-white overflow-hidden">
      {/* Animated waves background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute bottom-0 left-0 w-full h-64 opacity-10"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <motion.path
            fill="currentColor"
            className="text-cyan-500"
            animate={{
              d: [
                "M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,160L48,181.3C96,203,192,245,288,250.7C384,256,480,224,576,213.3C672,203,768,213,864,229.3C960,245,1056,267,1152,261.3C1248,256,1344,224,1392,208L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background image */}
        {images.length > 0 && (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0"
            >
              <Image
                src={urlFor(images[currentImage]).width(1920).url()}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-emerald-950/90 to-slate-900/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              {/* Badge */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 backdrop-blur px-4 py-2 rounded-full border border-cyan-500/30">
                  <Waves className="w-4 h-4 text-cyan-400" />
                  <span className="text-cyan-300 text-sm font-medium">
                    Khu đô thị lấn biển đầu tiên Việt Nam
                  </span>
                </div>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold mb-4">
                <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-teal-300 bg-clip-text text-transparent">
                  {project.title}
                </span>
              </h1>

              <p className="text-xl text-emerald-200/80 mb-2 font-light">
                Green Paradise - Thiên đường xanh bên biển
              </p>

              {project.location && (
                <div className="flex items-center gap-2 text-gray-300 mb-6">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  <span>{project.location}</span>
                </div>
              )}

              {project.price && (
                <div className="mb-8">
                  <span className="text-sm uppercase tracking-widest text-gray-400 block mb-1">
                    Giá dự kiến
                  </span>
                  <span className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                    {project.price}
                  </span>
                </div>
              )}

              {project.description && (
                <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl">
                  {project.description}
                </p>
              )}

              {/* CTA */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setShowForm(true)}
                  className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative flex items-center gap-2 text-white font-semibold">
                    <Calendar className="w-5 h-5" />
                    Đăng ký nhận thông tin
                  </span>
                </button>
                <a
                  href={`tel:${hotline?.replace(/\s/g, "")}`}
                  className="px-8 py-4 border border-cyan-500/50 rounded-full hover:bg-cyan-500/10 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-5 h-5 text-cyan-400" />
                  <span>Hotline: {hotline}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <Waves className="w-8 h-8 text-cyan-400" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Waves, value: "2.870 ha", label: "Tổng diện tích" },
              { icon: Ship, value: "13 km", label: "Bờ biển riêng" },
              { icon: TreePine, value: "230.000", label: "Dân số quy hoạch" },
              { icon: Sun, value: "10 triệu", label: "Lượt khách/năm" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-6 bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 rounded-2xl border border-cyan-500/20 backdrop-blur"
              >
                <stat.icon className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Phân khu Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Palmtree className="w-8 h-8 text-emerald-400 mx-auto mb-4" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                4 Phân khu đẳng cấp
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: "The Haven Bay",
                area: "771 ha",
                desc: "Vịnh Tiên - Thiên đường vui chơi giải trí & nghỉ dưỡng",
                color: "from-cyan-500 to-blue-500",
              },
              {
                name: "The Green Bay",
                area: "587 ha",
                desc: "Vịnh Ngọc - Thành phố sức khỏe & sinh thái xanh",
                color: "from-emerald-500 to-green-500",
              },
              {
                name: "The Paradise",
                area: "303 ha",
                desc: "Mũi Danh Vọng - Thành phố Cảng & Tài chính",
                color: "from-teal-500 to-cyan-500",
              },
              {
                name: "The Grand Island",
                area: "450 ha",
                desc: "Đảo Mặt Trời - Hòn đảo Lễ hội Biển Nhiệt đới",
                color: "from-amber-500 to-orange-500",
              },
            ].map((zone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-all overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${zone.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="relative">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white">{zone.name}</h3>
                    <span className={`px-3 py-1 bg-gradient-to-r ${zone.color} rounded-full text-xs font-semibold text-white`}>
                      {zone.area}
                    </span>
                  </div>
                  <p className="text-gray-400">{zone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      {project.highlights && project.highlights.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-transparent via-emerald-950/30 to-transparent">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Wind className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
              <h2 className="text-3xl lg:text-4xl font-bold">
                <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  Điểm nổi bật
                </span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {project.highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-3 p-4 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-xl border-l-2 border-cyan-500"
                >
                  <TreePine className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{highlight}</span>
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
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Ship className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
              <h2 className="text-3xl lg:text-4xl font-bold">
                <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  Hệ sinh thái tiện ích
                </span>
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
                  className="px-5 py-2.5 bg-gradient-to-r from-slate-800 to-slate-800/50 rounded-full border border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all cursor-default"
                >
                  <span className="text-gray-300 text-sm">{amenity}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Timeline / Progress */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Calendar className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Tiến độ dự án
              </span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {[
              { date: "01/2025", event: "Phê duyệt quy hoạch 1/500", done: true },
              { date: "04/2025", event: "Khởi công xây dựng", done: true },
              { date: "2026-2028", event: "Hoàn thành cầu Cần Giờ", done: false },
              { date: "2027", event: "Bàn giao giai đoạn 1", done: false },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-6 mb-6"
              >
                <div className={`w-4 h-4 rounded-full ${item.done ? "bg-emerald-500" : "bg-gray-600"} ring-4 ${item.done ? "ring-emerald-500/30" : "ring-gray-600/30"}`} />
                <div className="flex-1 flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                  <span className="text-gray-300">{item.event}</span>
                  <span className={`text-sm font-medium ${item.done ? "text-emerald-400" : "text-gray-500"}`}>
                    {item.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 via-emerald-600/20 to-teal-600/20" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Waves className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-teal-300 bg-clip-text text-transparent">
                Sở hữu thiên đường biển
              </span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
              Đăng ký ngay để nhận thông tin ưu tiên và bảng giá từ chủ đầu tư Vinhomes
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="group relative px-12 py-5 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full overflow-hidden text-lg font-semibold"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative">Nhận thông tin ưu tiên</span>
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
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-slate-900 to-emerald-950 border border-cyan-500/30 rounded-2xl p-8 max-w-md w-full relative"
            >
              <button
                onClick={() => setShowForm(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center mb-8">
                <Waves className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  Đăng ký nhận thông tin
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  Nhận bảng giá & ưu đãi từ Vinhomes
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
