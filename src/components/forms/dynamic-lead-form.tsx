"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { FormField } from "@/lib/sanity";

interface DynamicLeadFormProps {
  fields: FormField[];
  projectName: string;
  source?: "SEO" | "ADS";
  submitButtonText?: string;
  variant?: "default" | "dark" | "minimal";
  onSuccess?: () => void;
}

export function DynamicLeadForm({
  fields,
  projectName,
  source = "SEO",
  submitButtonText = "Nhận tư vấn miễn phí",
  variant = "default",
  onSuccess,
}: DynamicLeadFormProps) {
  const isDark = variant === "dark";
  const isMinimal = variant === "minimal";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [formData, setFormData] = useState<Record<string, string | boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (name: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    fields.forEach((field) => {
      const value = formData[field.name];

      if (field.required && !value) {
        newErrors[field.name] = `${field.label} là bắt buộc`;
        return;
      }

      if (value && field.type === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value as string)) {
          newErrors[field.name] = "Email không hợp lệ";
        }
      }

      if (value && field.type === "tel") {
        const phoneRegex = /^[0-9]{9,11}$/;
        const cleanPhone = (value as string).replace(/\s/g, "");
        if (!phoneRegex.test(cleanPhone)) {
          newErrors[field.name] = "Số điện thoại không hợp lệ";
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const urlParams = new URLSearchParams(window.location.search);

      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Standard fields (extract if present)
          name: formData.name || formData.fullName || "",
          phone: formData.phone || formData.tel || "",
          email: formData.email || "",
          project: projectName,
          source,
          // All custom fields
          customData: formData,
          utmSource: urlParams.get("utm_source") || undefined,
          utmMedium: urlParams.get("utm_medium") || undefined,
          utmCampaign: urlParams.get("utm_campaign") || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit");
      }

      setSubmitStatus("success");
      setFormData({});
      onSuccess?.();

      // Track conversion
      if (typeof window !== "undefined") {
        if (window.gtag) {
          window.gtag("event", "generate_lead", {
            event_category: "Lead",
            event_label: projectName,
            value: 1,
          });
        }
        if (window.fbq) {
          window.fbq("track", "Lead", { content_name: projectName });
        }
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === "success") {
    const successBg = isDark
      ? "bg-green-900/30 border border-green-500/30"
      : isMinimal
        ? "bg-gray-800 border border-gray-700"
        : "bg-green-50";
    const successTitle = isDark || isMinimal ? "text-green-400" : "text-green-800";
    const successText = isDark || isMinimal ? "text-gray-300" : "text-green-700";

    return (
      <div className={`rounded-lg p-6 text-center ${successBg}`}>
        <div className="mb-2 text-2xl">✅</div>
        <h3 className={`mb-2 text-lg font-semibold ${successTitle}`}>
          Đăng ký thành công!
        </h3>
        <p className={`text-sm ${successText}`}>
          Chuyên viên tư vấn sẽ liên hệ với bạn trong thời gian sớm nhất.
        </p>
      </div>
    );
  }

  const inputVariant = isDark ? "dark" : isMinimal ? "minimal" : "default";

  // Group fields by width for grid layout
  const renderField = (field: FormField) => {
    const baseClasses = field.width === "half" ? "w-full" : "w-full";
    const value = formData[field.name] || "";
    const error = errors[field.name];

    switch (field.type) {
      case "textarea":
        return (
          <div key={field.name} className={baseClasses}>
            <label className={`block text-sm font-medium mb-1.5 ${isDark || isMinimal ? "text-gray-300" : "text-gray-700"}`}>
              {field.label}{field.required && " *"}
            </label>
            <textarea
              value={value as string}
              onChange={(e) => handleChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              rows={3}
              className={`w-full px-4 py-2.5 rounded-lg border outline-none transition-colors ${
                isDark
                  ? "bg-gray-800 border-gray-600 text-white focus:border-amber-500"
                  : isMinimal
                    ? "bg-gray-800 border-gray-700 text-white focus:border-gray-500"
                    : "bg-white border-gray-300 text-gray-900 focus:border-primary"
              } ${error ? "border-red-500" : ""}`}
            />
            {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
          </div>
        );

      case "select":
        return (
          <div key={field.name} className={baseClasses}>
            <label className={`block text-sm font-medium mb-1.5 ${isDark || isMinimal ? "text-gray-300" : "text-gray-700"}`}>
              {field.label}{field.required && " *"}
            </label>
            <select
              value={value as string}
              onChange={(e) => handleChange(field.name, e.target.value)}
              className={`w-full px-4 py-2.5 rounded-lg border outline-none transition-colors ${
                isDark
                  ? "bg-gray-800 border-gray-600 text-white focus:border-amber-500"
                  : isMinimal
                    ? "bg-gray-800 border-gray-700 text-white focus:border-gray-500"
                    : "bg-white border-gray-300 text-gray-900 focus:border-primary"
              } ${error ? "border-red-500" : ""}`}
            >
              <option value="">{field.placeholder || `-- Chọn ${field.label} --`}</option>
              {field.options?.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
          </div>
        );

      case "radio":
        return (
          <div key={field.name} className={baseClasses}>
            <label className={`block text-sm font-medium mb-2 ${isDark || isMinimal ? "text-gray-300" : "text-gray-700"}`}>
              {field.label}{field.required && " *"}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {field.options?.map((opt) => (
                <label
                  key={opt}
                  className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                    value === opt
                      ? isDark
                        ? "border-amber-500 bg-amber-500/10"
                        : "border-primary bg-primary/10"
                      : isDark || isMinimal
                        ? "border-gray-600 hover:border-gray-500"
                        : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <input
                    type="radio"
                    name={field.name}
                    value={opt}
                    checked={value === opt}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className="w-4 h-4"
                  />
                  <span className={`text-sm ${isDark || isMinimal ? "text-gray-200" : "text-gray-700"}`}>{opt}</span>
                </label>
              ))}
            </div>
            {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
          </div>
        );

      case "checkbox":
        return (
          <div key={field.name} className={baseClasses}>
            <label className={`block text-sm font-medium mb-2 ${isDark || isMinimal ? "text-gray-300" : "text-gray-700"}`}>
              {field.label}{field.required && " *"}
            </label>
            <div className="space-y-2">
              {field.options?.map((opt) => (
                <label
                  key={opt}
                  className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${
                    isDark || isMinimal
                      ? "border-gray-600 hover:border-gray-500"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <input
                    type="checkbox"
                    value={opt}
                    onChange={(e) => {
                      const current = (formData[field.name] as string) || "";
                      const values = current ? current.split(",") : [];
                      if (e.target.checked) {
                        values.push(opt);
                      } else {
                        const idx = values.indexOf(opt);
                        if (idx > -1) values.splice(idx, 1);
                      }
                      handleChange(field.name, values.join(","));
                    }}
                    className="w-4 h-4"
                  />
                  <span className={`text-sm ${isDark || isMinimal ? "text-gray-200" : "text-gray-700"}`}>{opt}</span>
                </label>
              ))}
            </div>
            {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
          </div>
        );

      default:
        return (
          <div key={field.name} className={baseClasses}>
            <Input
              id={field.name}
              type={field.type === "tel" ? "tel" : field.type === "number" ? "number" : field.type}
              label={`${field.label}${field.required ? " *" : ""}`}
              placeholder={field.placeholder}
              value={value as string}
              onChange={(e) => handleChange(field.name, e.target.value)}
              error={error}
              variant={inputVariant}
            />
          </div>
        );
    }
  };

  // Group consecutive half-width fields together
  const groupedFields: (FormField | FormField[])[] = [];
  let halfGroup: FormField[] = [];

  fields.forEach((field, idx) => {
    if (field.width === "half") {
      halfGroup.push(field);
      if (halfGroup.length === 2 || idx === fields.length - 1) {
        groupedFields.push([...halfGroup]);
        halfGroup = [];
      }
    } else {
      if (halfGroup.length > 0) {
        groupedFields.push([...halfGroup]);
        halfGroup = [];
      }
      groupedFields.push(field);
    }
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {groupedFields.map((item, idx) => {
        if (Array.isArray(item)) {
          return (
            <div key={idx} className="grid grid-cols-2 gap-4">
              {item.map(renderField)}
            </div>
          );
        }
        return renderField(item);
      })}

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
        {isSubmitting ? "Đang gửi..." : submitButtonText}
      </Button>

      <p className={`text-center text-xs ${isDark || isMinimal ? "text-gray-400" : "text-muted"}`}>
        Bằng cách gửi form, bạn đồng ý với{" "}
        <a href="/chinh-sach-bao-mat" className="underline hover:text-primary">
          chính sách bảo mật
        </a>{" "}
        của chúng tôi.
      </p>
    </form>
  );
}

// Type declarations
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}
