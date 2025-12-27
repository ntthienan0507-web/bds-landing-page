import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Dự án",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Tên dự án",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "template",
      title: "Template",
      type: "string",
      options: {
        list: [
          { title: "Classic - Xanh dương", value: "classic" },
          { title: "Modern - Tối màu", value: "modern" },
          { title: "Minimal - Trắng sạch", value: "minimal" },
          { title: "Luxury - Sang trọng", value: "luxury" },
          { title: "Ocean - Biển xanh", value: "ocean" },
          { title: "Premium - Tím gradient", value: "premium" },
        ],
      },
      initialValue: "classic",
    }),
    defineField({
      name: "mainImage",
      title: "Hình chính",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "gallery",
      title: "Thư viện hình",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "location",
      title: "Địa chỉ",
      type: "string",
    }),
    defineField({
      name: "price",
      title: "Giá (hiển thị)",
      type: "string",
      description: "VD: 2.5 - 4.5 tỷ",
    }),
    defineField({
      name: "priceFrom",
      title: "Giá từ (số)",
      type: "number",
    }),
    defineField({
      name: "priceTo",
      title: "Giá đến (số)",
      type: "number",
    }),
    defineField({
      name: "investor",
      title: "Chủ đầu tư",
      type: "string",
    }),
    defineField({
      name: "legal",
      title: "Pháp lý",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Mô tả ngắn",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "content",
      title: "Nội dung chi tiết",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "highlights",
      title: "Điểm nổi bật",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "amenities",
      title: "Tiện ích",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "isActive",
      title: "Hiển thị",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "isAdsPage",
      title: "Trang Ads (noindex)",
      type: "boolean",
      initialValue: false,
      description: "Bật nếu đây là landing page cho quảng cáo",
    }),
    defineField({
      name: "gaId",
      title: "Google Analytics ID",
      type: "string",
      description: "VD: G-Q6TMDH5SLX (để trống sẽ dùng mặc định)",
      group: "tracking",
    }),
    defineField({
      name: "fbPixelId",
      title: "Facebook Pixel ID",
      type: "string",
      description: "VD: 123456789 (để trống sẽ dùng mặc định)",
      group: "tracking",
    }),
    defineField({
      name: "gadsConversionId",
      title: "Google Ads Conversion ID",
      type: "string",
      description: "VD: AW-123456789/abcdefg",
      group: "tracking",
    }),
    // Form configuration
    defineField({
      name: "useCustomForm",
      title: "Dùng form tùy chỉnh",
      type: "boolean",
      initialValue: false,
      description: "Bật để sử dụng form fields tùy chỉnh thay vì form mặc định",
      group: "form",
    }),
    defineField({
      name: "customFields",
      title: "Form Fields tùy chỉnh",
      type: "array",
      of: [{ type: "formField" }],
      group: "form",
      hidden: ({ parent }) => !parent?.useCustomForm,
      description: "Kéo thả để sắp xếp thứ tự các fields",
    }),
    defineField({
      name: "formTitle",
      title: "Tiêu đề form",
      type: "string",
      group: "form",
      initialValue: "Đăng ký nhận thông tin",
    }),
    defineField({
      name: "formDescription",
      title: "Mô tả form",
      type: "string",
      group: "form",
    }),
    defineField({
      name: "submitButtonText",
      title: "Text nút gửi",
      type: "string",
      group: "form",
      initialValue: "Nhận tư vấn miễn phí",
    }),
  ],
  groups: [
    { name: "tracking", title: "Tracking & Analytics" },
    { name: "form", title: "Cấu hình Form" },
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
      template: "template",
    },
    prepare({ title, media, template }) {
      return {
        title,
        subtitle: `Template: ${template || "classic"}`,
        media,
      };
    },
  },
});
