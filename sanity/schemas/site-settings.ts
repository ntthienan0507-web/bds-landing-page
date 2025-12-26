import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Cài đặt Website",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Tên website",
      type: "string",
      initialValue: "BĐS Đầu Tư",
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
    }),
    defineField({
      name: "hotline",
      title: "Hotline",
      type: "string",
      initialValue: "0909 123 456",
    }),
    defineField({
      name: "zaloLink",
      title: "Link Zalo",
      type: "url",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
    }),
    defineField({
      name: "address",
      title: "Địa chỉ",
      type: "string",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "socialLinks",
      title: "Mạng xã hội",
      type: "object",
      fields: [
        { name: "facebook", title: "Facebook", type: "url" },
        { name: "youtube", title: "YouTube", type: "url" },
        { name: "tiktok", title: "TikTok", type: "url" },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Cài đặt Website" };
    },
  },
});
