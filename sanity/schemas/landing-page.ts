import { defineField, defineType } from "sanity";

export const landingPage = defineType({
  name: "landingPage",
  title: "Landing Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Tiêu đề trang",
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
      name: "hero",
      title: "Hero Section",
      type: "object",
      fields: [
        { name: "headline", title: "Headline", type: "string" },
        { name: "subheadline", title: "Sub-headline", type: "text", rows: 2 },
        { name: "backgroundImage", title: "Hình nền", type: "image" },
        { name: "ctaText", title: "Nút CTA", type: "string", initialValue: "Nhận tư vấn" },
      ],
    }),
    defineField({
      name: "stats",
      title: "Thống kê",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "value", title: "Số", type: "string" },
            { name: "label", title: "Nhãn", type: "string" },
          ],
        },
      ],
    }),
    defineField({
      name: "features",
      title: "Tính năng/USP",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "icon", title: "Icon", type: "string", description: "VD: TrendingUp, Shield, Users" },
            { name: "title", title: "Tiêu đề", type: "string" },
            { name: "description", title: "Mô tả", type: "text", rows: 2 },
          ],
        },
      ],
    }),
    defineField({
      name: "featuredProjects",
      title: "Dự án nổi bật",
      type: "array",
      of: [{ type: "reference", to: [{ type: "project" }] }],
    }),
    defineField({
      name: "cta",
      title: "CTA Section",
      type: "object",
      fields: [
        { name: "headline", title: "Headline", type: "string" },
        { name: "description", title: "Mô tả", type: "text", rows: 2 },
        { name: "buttonText", title: "Text nút", type: "string" },
        { name: "buttonLink", title: "Link", type: "string" },
      ],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      fields: [
        { name: "title", title: "Meta Title", type: "string" },
        { name: "description", title: "Meta Description", type: "text", rows: 2 },
        { name: "keywords", title: "Keywords", type: "array", of: [{ type: "string" }] },
      ],
    }),
    defineField({
      name: "isActive",
      title: "Hiển thị",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "title",
      template: "template",
    },
    prepare({ title, template }) {
      return {
        title,
        subtitle: `Template: ${template || "classic"}`,
      };
    },
  },
});
