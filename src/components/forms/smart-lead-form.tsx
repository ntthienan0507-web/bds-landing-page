"use client";

import { LeadForm } from "./lead-form";
import { DynamicLeadForm } from "./dynamic-lead-form";
import type { FormField } from "@/lib/sanity";

interface SmartLeadFormProps {
  projectName: string;
  source?: "SEO" | "ADS";
  variant?: "default" | "dark" | "minimal";
  onSuccess?: () => void;
  // Dynamic form config
  useCustomForm?: boolean;
  customFields?: FormField[];
  submitButtonText?: string;
}

/**
 * Smart wrapper that renders either the standard LeadForm or DynamicLeadForm
 * based on whether custom fields are configured for the project.
 */
export function SmartLeadForm({
  projectName,
  source = "SEO",
  variant = "default",
  onSuccess,
  useCustomForm,
  customFields,
  submitButtonText,
}: SmartLeadFormProps) {
  // Use dynamic form if enabled and has custom fields
  if (useCustomForm && customFields && customFields.length > 0) {
    return (
      <DynamicLeadForm
        fields={customFields}
        projectName={projectName}
        source={source}
        submitButtonText={submitButtonText}
        variant={variant}
        onSuccess={onSuccess}
      />
    );
  }

  // Fall back to standard form
  return (
    <LeadForm
      projectName={projectName}
      source={source}
      variant={variant}
      onSuccess={onSuccess}
    />
  );
}
