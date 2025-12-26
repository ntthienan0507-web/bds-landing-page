import { z } from "zod";

export const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, "Tên phải có ít nhất 2 ký tự")
    .max(100, "Tên không được quá 100 ký tự"),
  phone: z
    .string()
    .min(10, "Số điện thoại phải có ít nhất 10 số")
    .max(15, "Số điện thoại không hợp lệ")
    .regex(/^[0-9+\s-]+$/, "Số điện thoại không hợp lệ"),
  email: z
    .string()
    .email("Email không hợp lệ")
    .optional()
    .or(z.literal("")),
  project: z.string().min(1, "Vui lòng chọn dự án quan tâm"),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;

// Extended form with additional fields for detailed leads
export const extendedLeadFormSchema = leadFormSchema.extend({
  zone: z.string().optional().or(z.literal("")),
  budget: z.string().optional().or(z.literal("")),
  propertyType: z.string().optional().or(z.literal("")),
  needsLoan: z.boolean().optional(),
  purchaseTimeline: z.string().optional().or(z.literal("")),
});

export type ExtendedLeadFormData = z.infer<typeof extendedLeadFormSchema>;
