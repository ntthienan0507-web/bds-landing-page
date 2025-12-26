"use client";

import { useEffect, useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, Clock, Gift, CheckCircle } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { getProjectBySlug } from "@/lib/projects-data";
import { notFound } from "next/navigation";

const HOTLINE = "0909123456";
const ZALO_LINK = "https://zalo.me/0909123456";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function AdsLandingPage({ params }: PageProps) {
  const { slug } = use(params);
  const project = getProjectBySlug(slug);

  const [showFormPopup, setShowFormPopup] = useState(false);
  const [countdown, setCountdown] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  // Countdown timer for urgency
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 }; // Reset
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Show popup after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFormPopup(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!project) {
    notFound();
  }

  return (
    <>
      {/* No index for ads pages */}
      <head>
        <meta name="robots" content="noindex, nofollow" />
      </head>

      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
        {/* Top Bar - Urgency */}
        <div className="bg-red-600 py-2 text-center text-sm font-medium text-white">
          <div className="flex items-center justify-center gap-2">
            <Clock className="h-4 w-4" />
            <span>Ưu đãi còn:</span>
            <span className="font-mono font-bold">
              {String(countdown.hours).padStart(2, "0")}:
              {String(countdown.minutes).padStart(2, "0")}:
              {String(countdown.seconds).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative overflow-hidden py-12 lg:py-20">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-blue-500 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-orange-500 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              {/* Content */}
              <div className="text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="mb-4 inline-block rounded-full bg-orange-500 px-4 py-1 text-sm font-semibold text-white">
                    HOT! Ưu đãi đặc biệt
                  </span>

                  <h1 className="mb-4 text-3xl font-bold text-white lg:text-4xl xl:text-5xl">
                    {project.title}
                  </h1>

                  <p className="mb-6 text-xl text-gray-300">
                    Giá chỉ từ{" "}
                    <span className="text-2xl font-bold text-yellow-400">
                      {project.price}
                    </span>
                  </p>

                  {/* Benefits */}
                  <div className="mb-8 space-y-3">
                    {project.highlights.slice(0, 4).map((highlight, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + 0.3 }}
                        className="flex items-center gap-3 text-left"
                      >
                        <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-400" />
                        <span className="text-gray-200">{highlight}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Gift box */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mb-8 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <Gift className="h-8 w-8 text-yellow-400" />
                      <div className="text-left">
                        <p className="font-semibold text-yellow-400">
                          QUÀ TẶNG ĐẶC BIỆT
                        </p>
                        <p className="text-sm text-gray-300">
                          Chiết khấu 5% + Tặng gói nội thất 100 triệu
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Mobile CTA buttons */}
                  <div className="flex flex-col gap-3 lg:hidden">
                    <a
                      href={`tel:${HOTLINE}`}
                      className="flex items-center justify-center gap-2 rounded-lg bg-green-500 py-4 text-lg font-bold text-white"
                    >
                      <Phone className="h-5 w-5" />
                      Gọi ngay: 0909 123 456
                    </a>
                    <a
                      href={ZALO_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg bg-blue-500 py-4 text-lg font-bold text-white"
                    >
                      <MessageCircle className="h-5 w-5" />
                      Chat Zalo
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-2xl bg-white p-6 shadow-2xl lg:p-8"
              >
                <div className="mb-4 text-center">
                  <h2 className="text-xl font-bold text-gray-900">
                    Đăng ký nhận ưu đãi
                  </h2>
                  <p className="text-sm text-gray-500">
                    Để lại SĐT để nhận bảng giá & ưu đãi mới nhất
                  </p>
                </div>

                <LeadForm
                  projectSlug={project.slug}
                  projectName={project.title}
                  source="ADS"
                />

                <p className="mt-4 text-center text-xs text-gray-400">
                  Cam kết bảo mật thông tin 100%
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Sticky CTA Bar (Desktop) */}
        <div className="fixed bottom-0 left-0 right-0 z-50 hidden border-t border-gray-700 bg-gray-900/95 py-4 backdrop-blur lg:block">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-8">
            <div className="text-white">
              <p className="text-sm text-gray-400">Dự án</p>
              <p className="text-lg font-bold">{project.title}</p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={`tel:${HOTLINE}`}
                className="flex items-center gap-2 rounded-lg bg-green-500 px-6 py-3 font-bold text-white transition-colors hover:bg-green-600"
              >
                <Phone className="h-5 w-5" />
                0909 123 456
              </a>
              <a
                href={ZALO_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 font-bold text-white transition-colors hover:bg-blue-600"
              >
                <MessageCircle className="h-5 w-5" />
                Zalo
              </a>
            </div>
          </div>
        </div>

        {/* Form Popup (after 5 seconds) */}
        <AnimatePresence>
          {showFormPopup && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 lg:hidden"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative w-full max-w-md rounded-2xl bg-white p-6"
              >
                <button
                  onClick={() => setShowFormPopup(false)}
                  className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
                  aria-label="Close"
                >
                  ✕
                </button>

                <div className="mb-4 text-center">
                  <Gift className="mx-auto mb-2 h-12 w-12 text-orange-500" />
                  <h2 className="text-xl font-bold">Nhận ưu đãi ngay!</h2>
                  <p className="text-sm text-gray-500">
                    Đăng ký ngay để nhận chiết khấu 5%
                  </p>
                </div>

                <LeadForm
                  projectSlug={project.slug}
                  projectName={project.title}
                  source="ADS"
                  onSuccess={() => setShowFormPopup(false)}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
