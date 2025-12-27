import { createClient, type SanityClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SanityImageSource = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ImageUrlBuilderType = ReturnType<typeof imageUrlBuilder>;

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2024-01-01";

// Check if Sanity is configured
export const isSanityConfigured = Boolean(projectId);

// Only create client if projectId is provided
let client: SanityClient | null = null;
let builder: ImageUrlBuilderType | null = null;

if (isSanityConfigured) {
  client = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: process.env.NODE_ENV === "production",
  });
  builder = imageUrlBuilder(client);
}

export { client };

export function urlFor(source: SanityImageSource) {
  if (!builder) {
    // Return a mock builder that returns placeholder URL
    return {
      width: () => ({
        url: () => "/images/placeholder.jpg",
      }),
      url: () => "/images/placeholder.jpg",
    };
  }
  return builder.image(source);
}

// Query helpers - throw error if Sanity is not configured
function ensureSanityConfigured() {
  if (!client) {
    throw new Error("Sanity is not configured. Please set NEXT_PUBLIC_SANITY_PROJECT_ID.");
  }
}

export async function getProjects(): Promise<Project[]> {
  ensureSanityConfigured();
  return client!.fetch(`
    *[_type == "project" && isActive == true] | order(_createdAt desc) {
      _id,
      title,
      "slug": slug.current,
      template,
      mainImage,
      gallery,
      location,
      price,
      priceFrom,
      priceTo,
      investor,
      legal,
      description,
      highlights,
      amenities,
      isAdsPage
    }
  `);
}

export async function getProject(slug: string): Promise<Project | null> {
  ensureSanityConfigured();
  return client!.fetch(
    `
    *[_type == "project" && slug.current == $slug && isActive == true][0] {
      _id,
      title,
      "slug": slug.current,
      template,
      mainImage,
      gallery,
      location,
      price,
      priceFrom,
      priceTo,
      investor,
      legal,
      description,
      content,
      highlights,
      amenities,
      isAdsPage,
      gaId,
      fbPixelId,
      gadsConversionId,
      useCustomForm,
      customFields,
      formTitle,
      formDescription,
      submitButtonText
    }
  `,
    { slug }
  );
}

export async function getLandingPage(slug: string): Promise<LandingPage | null> {
  ensureSanityConfigured();
  return client!.fetch(
    `
    *[_type == "landingPage" && slug.current == $slug && isActive == true][0] {
      _id,
      title,
      "slug": slug.current,
      template,
      hero,
      stats,
      features,
      featuredProjects[]-> {
        _id,
        title,
        "slug": slug.current,
        mainImage,
        location,
        price,
        description
      },
      cta,
      seo
    }
  `,
    { slug }
  );
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  ensureSanityConfigured();
  return client!.fetch(`
    *[_type == "siteSettings"][0] {
      siteName,
      logo,
      hotline,
      zaloLink,
      email,
      address,
      seoTitle,
      seoDescription,
      socialLinks
    }
  `);
}

// Types
export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "number" | "textarea" | "select" | "radio" | "checkbox";
  placeholder?: string;
  required?: boolean;
  options?: string[];
  width?: "full" | "half";
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  template: "classic" | "modern" | "minimal" | "luxury" | "ocean" | "premium";
  mainImage?: SanityImageSource;
  gallery?: SanityImageSource[];
  location?: string;
  price?: string;
  priceFrom?: number;
  priceTo?: number;
  investor?: string;
  legal?: string;
  description?: string;
  content?: unknown[];
  highlights?: string[];
  amenities?: string[];
  isAdsPage?: boolean;
  // Tracking
  gaId?: string;
  fbPixelId?: string;
  gadsConversionId?: string;
  // Form configuration
  useCustomForm?: boolean;
  customFields?: FormField[];
  formTitle?: string;
  formDescription?: string;
  submitButtonText?: string;
}

export interface LandingPage {
  _id: string;
  title: string;
  slug: string;
  template: "classic" | "modern" | "minimal";
  hero?: {
    headline?: string;
    subheadline?: string;
    backgroundImage?: SanityImageSource;
    ctaText?: string;
  };
  stats?: Array<{ value: string; label: string }>;
  features?: Array<{ icon: string; title: string; description: string }>;
  featuredProjects?: Project[];
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
}

export interface SiteSettings {
  siteName?: string;
  logo?: SanityImageSource;
  hotline?: string;
  zaloLink?: string;
  email?: string;
  address?: string;
  seoTitle?: string;
  seoDescription?: string;
  socialLinks?: {
    facebook?: string;
    youtube?: string;
    tiktok?: string;
  };
}
