"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { leadFormSchema, type LeadFormData } from "@/lib/validations";

interface LeadFormProps {
  projectSlug?: string;
  projectName?: string;
  source?: "SEO" | "ADS";
  className?: string;
  onSuccess?: () => void;
}

export function LeadForm({
  projectSlug = "",
  projectName = "",
  source = "SEO",
  className = "",
  onSuccess,
}: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      project: projectSlug || projectName,
    },
  });

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Get UTM params from URL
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
        // GA4 event
        if (window.gtag) {
          window.gtag("event", "generate_lead", {
            event_category: "Lead",
            event_label: data.project,
            value: 1,
          });
        }
        // Meta Pixel event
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
      <div className={`rounded-lg bg-green-50 p-6 text-center ${className}`}>
        <div className="mb-2 text-2xl">✅</div>
        <h3 className="mb-2 text-lg font-semibold text-green-800">
          Đăng ký thành công!
        </h3>
        <p className="text-sm text-green-700">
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
      <Input
        {...register("name")}
        id="name"
        label="Họ và tên *"
        placeholder="Nhập họ và tên"
        error={errors.name?.message}
      />

      <Input
        {...register("phone")}
        id="phone"
        type="tel"
        label="Số điện thoại *"
        placeholder="0909 123 456"
        error={errors.phone?.message}
      />

      <Input
        {...register("email")}
        id="email"
        type="email"
        label="Email"
        placeholder="email@example.com"
        error={errors.email?.message}
      />

      {!projectSlug && (
        <div className="w-full">
          <label
            htmlFor="project"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Dự án quan tâm *
          </label>
          <select
            {...register("project")}
            id="project"
            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-base transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">Chọn dự án</option>
            <option value="chung-cu-abc">Chung cư ABC</option>
            <option value="the-sun-avenue">The Sun Avenue</option>
            <option value="vinhomes-grand-park">Vinhomes Grand Park</option>
            <option value="other">Dự án khác</option>
          </select>
          {errors.project && (
            <p className="mt-1 text-sm text-red-500">{errors.project.message}</p>
          )}
        </div>
      )}

      {projectSlug && (
        <input type="hidden" {...register("project")} value={projectSlug} />
      )}

      {submitStatus === "error" && (
        <p className="text-sm text-red-500">
          Có lỗi xảy ra. Vui lòng thử lại sau.
        </p>
      )}

      <Button
        type="submit"
        className="w-full"
        size="lg"
        isLoading={isSubmitting}
      >
        {isSubmitting ? "Đang gửi..." : "Nhận tư vấn miễn phí"}
      </Button>

      <p className="text-center text-xs text-muted">
        Bằng cách gửi form, bạn đồng ý với{" "}
        <a href="/chinh-sach-bao-mat" className="underline hover:text-primary">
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
