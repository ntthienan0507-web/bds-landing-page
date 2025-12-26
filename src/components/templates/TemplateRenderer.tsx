import { ClassicTemplate } from "./ClassicTemplate";
import { ModernTemplate } from "./ModernTemplate";
import { MinimalTemplate } from "./MinimalTemplate";
import { LuxuryTemplate } from "./LuxuryTemplate";
import { OceanTemplate } from "./OceanTemplate";
import { PremiumTemplate } from "./PremiumTemplate";
import type { Project } from "@/lib/sanity";
import type { ComponentType } from "react";

// Template registry - add new templates here
const TEMPLATES: Record<
  string,
  ComponentType<{ project: Project; isAdsPage?: boolean }>
> = {
  classic: ClassicTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  luxury: LuxuryTemplate,
  ocean: OceanTemplate,
  premium: PremiumTemplate,
};

const DEFAULT_TEMPLATE = "classic";

interface TemplateRendererProps {
  template?: string;
  project: Project;
  isAdsPage?: boolean;
}

export function TemplateRenderer({
  template,
  project,
  isAdsPage = false,
}: TemplateRendererProps) {
  const TemplateComponent = TEMPLATES[template || DEFAULT_TEMPLATE] || TEMPLATES[DEFAULT_TEMPLATE];

  return <TemplateComponent project={project} isAdsPage={isAdsPage} />;
}

// Export template keys for type safety
export type TemplateKey = keyof typeof TEMPLATES;
export const TEMPLATE_KEYS = Object.keys(TEMPLATES) as TemplateKey[];
