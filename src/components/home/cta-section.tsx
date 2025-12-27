"use client";

import { useSiteSettings } from "@/contexts/site-settings-context";

export function CTASection() {
  const { hotline } = useSiteSettings();

  return (
    <section className="bg-secondary py-16 text-white lg:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="mb-4 text-2xl font-bold lg:text-3xl">
          Sẵn sàng đầu tư thông minh?
        </h2>
        <p className="mb-8 text-lg text-orange-100">
          Liên hệ ngay để được tư vấn miễn phí bởi chuyên gia của chúng tôi
        </p>
        <a
          href={`tel:${hotline?.replace(/\s/g, "")}`}
          className="inline-block rounded-lg bg-white px-8 py-4 font-semibold text-secondary transition-colors hover:bg-gray-100"
        >
          Gọi ngay: {hotline}
        </a>
      </div>
    </section>
  );
}
