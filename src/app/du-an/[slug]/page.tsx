import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getProjects, urlFor, type Project } from "@/lib/sanity";
import { getProjectBySlug, getAllProjectSlugs } from "@/lib/projects-data";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { TemplateRenderer } from "@/components/templates";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static paths from both Sanity and static data
export async function generateStaticParams() {
  // Try to get slugs from Sanity
  let sanityParams: { slug: string }[] = [];
  try {
    const projects = await getProjects();
    sanityParams = projects
      .filter((p: Project) => !p.isAdsPage)
      .map((p: Project) => ({ slug: p.slug }));
  } catch {
    console.log("Sanity not configured, using static data");
  }

  // Get static slugs as fallback
  const staticSlugs = getAllProjectSlugs().map((slug) => ({ slug }));

  // Merge and dedupe
  const allSlugs = [...sanityParams, ...staticSlugs];
  const uniqueSlugs = allSlugs.filter(
    (item, index, self) => index === self.findIndex((t) => t.slug === item.slug)
  );

  return uniqueSlugs;
}

// Convert static project to Sanity-like format
function convertStaticToSanity(staticProject: ReturnType<typeof getProjectBySlug>): Project | null {
  if (!staticProject) return null;

  return {
    _id: staticProject.slug,
    title: staticProject.title,
    slug: staticProject.slug,
    template: staticProject.template || "classic",
    location: staticProject.location,
    price: staticProject.price,
    investor: staticProject.investor,
    legal: staticProject.legal,
    description: staticProject.description,
    highlights: staticProject.highlights,
    amenities: staticProject.amenities,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  // Try Sanity first
  let project: Project | null = null;
  try {
    project = await getProject(slug);
  } catch {
    // Fallback to static
  }

  // Fallback to static data
  if (!project) {
    project = convertStaticToSanity(getProjectBySlug(slug));
  }

  if (!project) {
    return { title: "Dự án không tồn tại" };
  }

  const imageUrl = project.mainImage ? urlFor(project.mainImage).width(1200).url() : undefined;

  return {
    title: project.title,
    description: project.description,
    keywords: [
      project.title,
      "mua căn hộ",
      project.location || "",
      "đầu tư bất động sản",
    ],
    openGraph: {
      title: project.title,
      description: project.description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;

  // Try Sanity first
  let project: Project | null = null;
  try {
    project = await getProject(slug);
  } catch {
    // Fallback to static
  }

  // Fallback to static data
  if (!project) {
    project = convertStaticToSanity(getProjectBySlug(slug));
  }

  if (!project) {
    notFound();
  }

  // JSON-LD Schema for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: project.title,
    description: project.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: project.location,
    },
    offers: {
      "@type": "Offer",
      priceRange: project.price,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main>
        <TemplateRenderer template={project.template} project={project} />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}
