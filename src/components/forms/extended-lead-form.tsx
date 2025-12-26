"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { extendedLeadFormSchema, type ExtendedLeadFormData } from "@/lib/validations";

interface ExtendedLeadFormProps {
  projectSlug?: string;
  projectName?: string;
  source?: "SEO" | "ADS";
  className?: string;
  onSuccess?: () => void;
  // Config for available options
  zones?: string[];
  budgetOptions?: string[];
  propertyTypes?: string[];
  timelineOptions?: string[];
}

export function ExtendedLeadForm({
  projectSlug = "",
  projectName = "",
  source = "SEO",
  className = "",
  onSuccess,
  zones = ["Haven Bay", "Green Bay", "Paradise", "Grand Island"],
  budgetOptions = ["Dưới 10 tỷ", "10 - 20 tỷ", "20 - 35 tỷ", "Trên 35 tỷ"],
  propertyTypes = ["Căn hộ cao tầng", "Nhà phố", "Biệt thự", "Shophouse"],
  timelineOptions = ["Mua ngay", "1-3 tháng", "3-6 tháng", "6-12 tháng", "Trên 1 năm"],
}: ExtendedLeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ExtendedLeadFormData>({
    resolver: zodResolver(extendedLeadFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      project: projectSlug || projectName,
    },
  });

  const onSubmit = async (data: ExtendedLeadFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const urlParams = new URLSearchParams(window.location.search);

      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          source,
          utmSource: urlParams.get("utm_source") || undefined,
          utmMedium: urlParams.get("utm_medium") || undefined,
          utmCampaign: urlParams.get("utm_campaign") || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit");
      }

      setSubmitStatus("success");
      reset();
      onSuccess?.();

      // Track conversion event
      if (typeof window !== "undefined") {
        if (window.gtag) {
          window.gtag("event", "generate_lead", {
            event_category: "Lead",
            event_label: data.project,
            value: 1,
          });
        }
        if (window.fbq) {
          window.fbq("track", "Lead", {
            content_name: data.project,
          });
        }
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === "success") {
    return (
      <div className={`rounded-xl p-8 text-center bg-gradient-to-br from-cyan-900/50 to-emerald-900/50 border border-cyan-500/30 ${className}`}>
        <div className="mb-3 text-4xl">🎉</div>
        <h3 className="mb-2 text-xl font-bold text-cyan-400">
          Đăng ký thành công!
        </h3>
        <p className="text-gray-300">
          Chuyên viên tư vấn sẽ liên hệ với bạn trong thời gian sớm nhất.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`space-y-4 ${className}`}
    >
      {/* Basic info */}
      <div className="grid gap-4 md:grid-cols-2">
        <Input
          {...register("name")}
          id="name"
          label="Họ và tên *"
          placeholder="Nhập họ và tên"
          error={errors.name?.message}
          variant="dark"
        />

        <Input
          {...register("phone")}
          id="phone"
          type="tel"
          label="Số điện thoại *"
          placeholder="0909 123 456"
          error={errors.phone?.message}
          variant="dark"
        />
      </div>

      <Input
        {...register("email")}
        id="email"
        type="email"
        label="Email"
        placeholder="email@example.com"
        error={errors.email?.message}
        variant="dark"
      />

      {/* Hidden project field */}
      <input type="hidden" {...register("project")} />

      {/* Zone selection */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Phân khu quan tâm
        </label>
        <div className="grid grid-cols-2 gap-2">
          {zones.map((zone) => (
            <label
              key={zone}
              className="flex items-center gap-2 p-3 rounded-lg border border-gray-600 hover:border-cyan-500 cursor-pointer transition-colors has-[:checked]:border-cyan-500 has-[:checked]:bg-cyan-900/30"
            >
              <input
                type="radio"
                {...register("zone")}
                value={zone}
                className="w-4 h-4 text-cyan-500 bg-gray-700 border-gray-600 focus:ring-cyan-500"
              />
              <span className="text-sm text-gray-200">{zone}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Budget selection */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Tài chính sẵn có
        </label>
        <select
          {...register("budget")}
          className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
        >
          <option value="">-- Chọn mức tài chính --</option>
          {budgetOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Property type */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Loại hình quan tâm
        </label>
        <div className="grid grid-cols-2 gap-2">
          {propertyTypes.map((type) => (
            <label
              key={type}
              className="flex items-center gap-2 p-3 rounded-lg border border-gray-600 hover:border-cyan-500 cursor-pointer transition-colors has-[:checked]:border-cyan-500 has-[:checked]:bg-cyan-900/30"
            >
              <input
                type="radio"
                {...register("propertyType")}
                value={type}
                className="w-4 h-4 text-cyan-500 bg-gray-700 border-gray-600 focus:ring-cyan-500"
              />
              <span className="text-sm text-gray-200">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Loan question */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Phương thức thanh toán
        </label>
        <select
          {...register("needsLoan", { setValueAs: (v) => v === "" ? undefined : v === "true" })}
          className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
        >
          <option value="">-- Chọn phương thức --</option>
          <option value="false">Thanh toán trực tiếp</option>
          <option value="true">Cần hỗ trợ vay ngân hàng</option>
        </select>
      </div>

      {/* Purchase timeline */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Thời gian dự kiến mua
        </label>
        <select
          {...register("purchaseTimeline")}
          className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
        >
          <option value="">-- Chọn thời gian --</option>
          {timelineOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {submitStatus === "error" && (
        <p className="text-sm text-red-400">
          Có lỗi xảy ra. Vui lòng thử lại sau.
        </p>
      )}

      <Button
        type="submit"
        className="w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-bold py-4 text-lg"
        size="lg"
        isLoading={isSubmitting}
      >
        {isSubmitting ? "Đang gửi..." : "Nhận tư vấn & báo giá chi tiết"}
      </Button>

      <p className="text-center text-xs text-gray-400">
        Bằng cách gửi form, bạn đồng ý với{" "}
        <a href="/chinh-sach-bao-mat" className="underline hover:text-cyan-400">
          chính sách bảo mật
        </a>{" "}
        của chúng tôi.
      </p>
    </form>
  );
}

// Type declarations for analytics
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}
