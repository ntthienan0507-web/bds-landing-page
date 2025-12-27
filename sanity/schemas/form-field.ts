import { defineField, defineType } from "sanity";

export const formField = defineType({
  name: "formField",
  title: "Form Field",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Tên field (key)",
      type: "string",
      description: "VD: fullName, phone, email, budget, zone",
      validation: (Rule) =>
        Rule.required().regex(/^[a-zA-Z][a-zA-Z0-9]*$/, {
          name: "camelCase",
          invert: false,
        }),
    }),
    defineField({
      name: "label",
      title: "Nhãn hiển thị",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "type",
      title: "Loại field",
      type: "string",
      options: {
        list: [
          { title: "Text", value: "text" },
          { title: "Email", value: "email" },
          { title: "Phone", value: "tel" },
          { title: "Số", value: "number" },
          { title: "Textarea", value: "textarea" },
          { title: "Select (dropdown)", value: "select" },
          { title: "Radio buttons", value: "radio" },
          { title: "Checkbox", value: "checkbox" },
        ],
      },
      initialValue: "text",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "placeholder",
      title: "Placeholder",
      type: "string",
    }),
    defineField({
      name: "required",
      title: "Bắt buộc",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "options",
      title: "Các lựa chọn",
      type: "array",
      of: [{ type: "string" }],
      description: "Dùng cho Select, Radio, Checkbox",
      hidden: ({ parent }) =>
        !["select", "radio", "checkbox"].includes(parent?.type),
    }),
    defineField({
      name: "width",
      title: "Độ rộng",
      type: "string",
      options: {
        list: [
          { title: "Full width", value: "full" },
          { title: "Half width", value: "half" },
        ],
      },
      initialValue: "full",
    }),
  ],
  preview: {
    select: {
      label: "label",
      type: "type",
      required: "required",
    },
    prepare({ label, type, required }) {
      return {
        title: `${label}${required ? " *" : ""}`,
        subtitle: type,
      };
    },
  },
});
